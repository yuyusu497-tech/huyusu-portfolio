# 作品集自动部署

推送到 `yuyusu497-tech/huyusu-portfolio` 的 `main` 后，GitHub 会通知服务器，服务器从 GitHub 读取当时的 `main` 并发布静态文件。每 15 分钟也会补查一次，覆盖服务器暂时离线时错过的推送。

每个发布目录的名字包含提交编号。服务器先准备新目录，再切换站点入口。首页检查失败会恢复上一版。服务保留最近五个自动发布版本，并保留上一个正在服务的版本。

- 线上地址为 [sukihudesign.com](https://sukihudesign.com/)。
- 在服务器用 `journalctl -u suki-portfolio-autodeploy -n 50` 查看发布结果。
- 用 `readlink /srv/suki-portfolio/current` 查看当前发布版本。
- 这个目录里的部署配置由服务器管理员安装。网站发布会跳过此目录，Webhooks 的签名密钥保存在服务器上。
