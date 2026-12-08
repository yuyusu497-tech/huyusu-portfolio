"""Publish the portfolio from GitHub main after an authenticated push."""
import fcntl
import hmac
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import logging
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import tarfile
import tempfile
import threading
from urllib.request import urlopen

REPOSITORY = "yuyusu497-tech/huyusu-portfolio"
BRANCH = "refs/heads/main"
REMOTE_REF = "refs/remotes/origin/main"
PATH = "/_deploy/github/portfolio"
LISTEN = ("127.0.0.1", 8416)
SITE = Path("/srv/suki-portfolio")
RELEASES = SITE / "releases"
CURRENT = SITE / "current"
LOCK = Path("/run/lock/suki-portfolio-deploy.lock")
MIRROR = Path("/var/lib/suki-portfolio-autodeploy/repository.git")
HEALTH_URL = "https://103.192.178.138/"
MAX_PAYLOAD = 25 * 1024 * 1024
RECONCILE_SECONDS = 900
RETRY_SECONDS = 60
KEEP_RELEASES = 5


class WebhookHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path != PATH:
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        signature = self.headers.get("X-Hub-Signature-256", "")
        if not re.fullmatch(r"sha256=[0-9a-f]{64}", signature):
            self.send_error(HTTPStatus.UNAUTHORIZED)
            return
        try:
            length = int(self.headers["Content-Length"])
        except (TypeError, ValueError):
            self.send_error(HTTPStatus.LENGTH_REQUIRED)
            return
        if length <= 0 or length > MAX_PAYLOAD:
            self.send_error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
            return

        self.connection.settimeout(5)
        body = self.rfile.read(length)
        expected = "sha256=" + hmac.digest(self.server.secret, body, "sha256").hex()
        if not hmac.compare_digest(signature, expected):
            self.send_error(HTTPStatus.UNAUTHORIZED)
            return
        try:
            payload = json.loads(body)
        except (UnicodeError, ValueError):
            self.send_error(HTTPStatus.BAD_REQUEST)
            return
        repository = payload.get("repository") if isinstance(payload, dict) else None
        if not isinstance(repository, dict) or repository.get("full_name") != REPOSITORY:
            self.send_error(HTTPStatus.FORBIDDEN)
            return

        eligible = (
            self.headers.get("X-GitHub-Event") == "push"
            and payload.get("ref") == BRANCH
            and not payload.get("deleted", False)
        )
        if eligible:
            logging.info("Accepted main push %s", payload.get("after"))
            self.server.pending.set()
        self.send_response(HTTPStatus.ACCEPTED if eligible else HTTPStatus.OK)
        self.send_header("Content-Length", "0")
        self.end_headers()


def archive_site(commit, destination):
    with subprocess.Popen(
        ["git", "--git-dir", str(MIRROR), "archive", "--format=tar", commit],
        stdout=subprocess.PIPE,
    ) as git:
        with git.stdout, tarfile.open(fileobj=git.stdout, mode="r|") as archive:
            for member in archive:
                name = PurePosixPath(member.name)
                if name.is_absolute() or not name.parts or ".." in name.parts:
                    raise ValueError(f"Unexpected archive path: {member.name}")
                if name.parts[0] == "deploy" or any(part.startswith(".") for part in name.parts):
                    continue
                if member.isdir():
                    continue
                if not member.isfile():
                    raise ValueError(f"Public files must be regular files: {member.name}")
                output = destination.joinpath(*name.parts)
                output.parent.mkdir(parents=True, exist_ok=True)
                with archive.extractfile(member) as source, output.open("xb") as target:
                    shutil.copyfileobj(source, target)
        if git.wait() != 0:
            raise RuntimeError("git archive failed")


def replace_current(target):
    with tempfile.TemporaryDirectory(prefix=".switch-", dir=SITE) as temporary:
        link = Path(temporary) / "current"
        link.symlink_to(target)
        os.replace(link, CURRENT)


def prune_releases(active, previous):
    versions = [
        item for item in RELEASES.iterdir()
        if re.fullmatch(r"github-[0-9a-f]{12}", item.name)
        and not item.is_symlink() and item.is_dir() and item.stat().st_uid == os.getuid()
    ]
    versions.sort(key=lambda version: version.stat().st_mtime_ns, reverse=True)
    for version in versions[KEEP_RELEASES:]:
        if version not in {active, previous}:
            shutil.rmtree(version)


def deploy_main():
    with LOCK.open("rb") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if not MIRROR.exists():
            subprocess.run(["git", "init", "--quiet", "--bare", str(MIRROR)], check=True)
        git = ["git", "--git-dir", str(MIRROR)]
        subprocess.run(
            git + ["fetch", "--quiet", "--no-tags", "--depth=1",
                   f"https://github.com/{REPOSITORY}.git", f"+{BRANCH}:{REMOTE_REF}"],
            check=True, timeout=300,
        )
        commit = subprocess.check_output(git + ["rev-parse", REMOTE_REF], text=True).strip()
        release = RELEASES / f"github-{commit[:12]}"
        previous_path = CURRENT.resolve(strict=True)
        if previous_path == release:
            return
        if not release.exists():
            with tempfile.TemporaryDirectory(prefix=".stage-", dir=RELEASES) as temporary:
                stage = Path(temporary) / "site"
                stage.mkdir()
                archive_site(commit, stage)
                if not (stage / "index.html").stat().st_size:
                    raise ValueError("The published index.html is empty")
                stage.rename(release)

        home = (release / "index.html").read_bytes()
        previous = os.readlink(CURRENT)
        replace_current(f"releases/{release.name}")
        try:
            with urlopen(HEALTH_URL, timeout=10) as response:
                if response.status != HTTPStatus.OK or response.read(len(home) + 1) != home:
                    raise RuntimeError("The live homepage did not match the release")
        except Exception:
            replace_current(previous)
            raise
        logging.info("Deployed GitHub main %s", commit)
        try:
            prune_releases(release, previous_path)
        except OSError:
            logging.exception("The release is live, but old backups could not be cleaned up")


def worker(pending):
    delay = 0
    while True:
        pending.wait(delay)
        pending.clear()
        try:
            deploy_main()
            delay = RECONCILE_SECONDS
        except Exception:
            logging.exception("Deployment failed; the previous release is still active")
            delay = RETRY_SECONDS


def main():
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    secret = (Path(os.environ["CREDENTIALS_DIRECTORY"]) / "github_hook_secret").read_bytes().strip()
    if not secret:
        raise ValueError("The GitHub webhook secret is empty")
    with HTTPServer(LISTEN, WebhookHandler) as server:
        server.secret = secret
        server.pending = threading.Event()
        threading.Thread(target=worker, args=(server.pending,), daemon=True).start()
        server.serve_forever()


if __name__ == "__main__":
    main()
