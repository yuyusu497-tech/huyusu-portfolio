// Illustrative catalog data. Replace specifications and prices with confirmed trade terms.
const catalog = [
  {
    id: "daily-serum",
    category: "serum",
    image: "serum.png",
    unit: "piece",
    tagKey: "tagDaily",
    moq: 120,
    keywords: "serum hydration daily dropper 精华 保湿",
    tiers: [
      { quantity: 120, price: 3.8 },
      { quantity: 500, price: 3.45 },
      { quantity: 1000, price: 3.1 },
    ],
  },
  {
    id: "daily-cream",
    category: "moisturizer",
    image: "cream.png",
    unit: "piece",
    tagKey: "tagDaily",
    moq: 96,
    keywords: "cream moisturizer face daily jar 面霜 保湿",
    tiers: [
      { quantity: 96, price: 4.6 },
      { quantity: 480, price: 4.15 },
      { quantity: 960, price: 3.75 },
    ],
  },
  {
    id: "milk-cleanser",
    category: "cleanser",
    image: "cleanser.png",
    unit: "piece",
    tagKey: "tagFirst",
    moq: 120,
    keywords: "cleanser cleansing milk wash pump 洁面 洗面奶",
    tiers: [
      { quantity: 120, price: 3.2 },
      { quantity: 500, price: 2.9 },
      { quantity: 1000, price: 2.6 },
    ],
  },
  {
    id: "facial-toner",
    category: "toner",
    image: "toner.png",
    unit: "piece",
    tagKey: "tagDaily",
    moq: 120,
    keywords: "toner mist facial pink rose 爽肤水 化妆水",
    tiers: [
      { quantity: 120, price: 2.9 },
      { quantity: 500, price: 2.65 },
      { quantity: 1000, price: 2.35 },
    ],
  },
  {
    id: "starter-set",
    category: "sets",
    image: "collection.png",
    unit: "set",
    tagKey: "tagCurated",
    moq: 24,
    keywords:
      "set bundle gift kit collection cleanser toner serum cream 套装 礼盒",
    tiers: [
      { quantity: 24, price: 18.5 },
      { quantity: 120, price: 16.8 },
      { quantity: 480, price: 15.2 },
    ],
  },
  {
    id: "discovery-set",
    category: "sets",
    image: "hero.png",
    unit: "set",
    tagKey: "tagExplore",
    moq: 48,
    keywords: "set collection discovery display full size 套装 陈列",
    tiers: [
      { quantity: 48, price: 15.9 },
      { quantity: 240, price: 14.5 },
      { quantity: 960, price: 13.2 },
    ],
  },
  ...makeCollectionProducts(),
];
const storageKey = "rituality-wholesale-v1";
const languageKey = "rituality-language";
const maximumQuantity = 999999;
const languageSelect = document.querySelector("#site-language");
let language = "en";
try {
  const preferred = localStorage.getItem(languageKey);
  if (Object.hasOwn(messages, preferred)) language = preferred;
} catch {
  // The selector still works for this visit when storage is unavailable.
}

function t(key, values = {}) {
  return messages[language][key].replace(
    /\{(\w+)\}/g,
    (_, name) => values[name],
  );
}

function countLabel(n, saved = false) {
  const key = saved
    ? n === 1
      ? "oneSaved"
      : "manySaved"
    : n === 1
      ? "oneResult"
      : "manyResults";
  return t(key, { n });
}

function productCopy(item, locale) {
  if (item.copy) return item.copy[locale];
  const copy = messages[locale];
  return {
    name: copy[item.id + ".name"],
    description: copy[item.id + ".description"],
    packaging: copy[item.id + ".packaging"],
    size: copy[item.id + ".size"],
    tag: copy[item.tagKey],
  };
}

const searchIndex = new Map(
  catalog.map((item) => {
    const terms = Object.keys(messages).flatMap((locale) => {
      const copy = productCopy(item, locale);
      return [copy.name, messages[locale][item.category], copy.packaging];
    });
    return [item.id, searchKey([item.keywords, ...terms].join(" "))];
  }),
);
let priceFormat;
let products;
const productById = new Map();
function localizeCatalog() {
  priceFormat = new Intl.NumberFormat(language, {
    style: "currency",
    currency: "USD",
  });
  products = catalog.map((item) => ({
    ...item,
    ...productCopy(item, language),
    categoryLabel: t(item.category),
    unit: t(item.unit),
    units: t(item.unit === "set" ? "setPlural" : "pieces"),
  }));
  products.forEach((product) => productById.set(product.id, product));
}
localizeCatalog();
const money = (value) => priceFormat.format(value);

function localizePage() {
  document.documentElement.lang = language;
  languageSelect.value = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  for (const attribute of ["placeholder", "aria-label", "alt", "content"]) {
    const marker = "data-i18n-" + attribute;
    document.querySelectorAll("[" + marker + "]").forEach((element) => {
      element.setAttribute(attribute, t(element.getAttribute(marker)));
    });
  }
}

const icon = (name) =>
  `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const grid = document.querySelector("#product-grid");
const productDialog = document.querySelector("#product-dialog");
const inquiryDialog = document.querySelector("#inquiry-dialog");
const searchInput = document.querySelector("#search-input");
const inquiryForm = document.querySelector("#inquiry-form");
const formStatus = document.querySelector("#inquiry-form-status");
const filters = {
  category: "all",
  query: "",
  sort: "featured",
  smallMoq: false,
  savedOnly: false,
};
let activeProduct = null;
let toastTimer;
let storageAvailable = true;

function normalizeQuantity(product, quantity) {
  const value = Number(quantity);
  if (!Number.isFinite(value)) return product.moq;
  return Math.max(product.moq, Math.min(maximumQuantity, Math.floor(value)));
}

function readSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    const favorites = new Set(
      (Array.isArray(saved?.favorites) ? saved.favorites : []).filter((id) =>
        productById.has(id),
      ),
    );
    const inquiry = new Map();
    for (const item of Array.isArray(saved?.inquiry) ? saved.inquiry : []) {
      const product = productById.get(item?.id);
      if (product)
        inquiry.set(product.id, normalizeQuantity(product, item.quantity));
    }
    return { favorites, inquiry };
  } catch {
    return { favorites: new Set(), inquiry: new Map() };
  }
}
const { favorites, inquiry } = readSavedState();

function notify(message) {
  const toast = document.querySelector("#toast");
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3200);
}

function saveState() {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        favorites: [...favorites],
        inquiry: [...inquiry].map(([id, quantity]) => ({ id, quantity })),
      }),
    );
  } catch {
    storageAvailable = false;
  }
  document.querySelector("#saved-count").textContent = favorites.size;
  document.querySelector("#inquiry-count").textContent = inquiry.size;
  formStatus.textContent = "";
}

function unitPrice(product, quantity) {
  return product.tiers.filter((tier) => quantity >= tier.quantity).at(-1).price;
}

function catalogCard(product) {
  const saved = favorites.has(product.id);
  return `<article class="product-card" data-product-id="${product.id}">
    <button class="product-image-button" data-details="${product.id}" aria-label="${t("quickView", { name: product.name })}">
      <img src="./assets/catalog/${product.image}" alt="${t("packAlt", { name: product.name })}" width="720" height="720" loading="lazy" />
    </button>
    <span class="product-tag">${product.tag}</span>
    <button class="save-product" data-save="${product.id}" aria-label="${t("saveItem", { name: product.name })}" aria-pressed="${saved}">${icon("heart")}</button>
    <div class="product-info">
      <p class="product-category">${product.categoryLabel}</p>
      <h3><button class="product-title" data-details="${product.id}">${product.name}</button></h3>
      <p class="product-spec">${product.size} · ${product.packaging.split(" · ")[0]}</p>
      <p class="product-pricing"><strong>${money(product.tiers[0].price)}</strong><span>/ ${product.unit}</span></p>
      <div class="product-terms">
        <span>${t("moqLabel", { amount: product.moq + " " + product.units })}</span>
        <button class="details-button" data-details="${product.id}" aria-label="${t("viewTiers", { name: product.name })}">${t("priceTiers")}</button>
      </div>
      <button class="add-button" data-add="${product.id}" aria-label="${t("addItem", { name: product.name })}">${icon("plus")} ${t("add")}</button>
    </div>
  </article>`;
}

function searchKey(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

const catalogBatchSize = 36;
const moreProductsButton = document.querySelector("#more-products");
let catalogLimit = catalogBatchSize;
function renderCatalog(limit = catalogBatchSize) {
  catalogLimit = limit;
  const words = searchKey(filters.query).split(/\s+/).filter(Boolean);
  const visibleProducts = products.filter((product) => {
    const searchText = searchIndex.get(product.id);
    return (
      (filters.category === "all" || product.category === filters.category) &&
      words.every((word) => searchText.includes(word)) &&
      (!filters.savedOnly || favorites.has(product.id)) &&
      (!filters.smallMoq || product.moq <= 100)
    );
  });
  const sorters = {
    "price-low": (first, second) =>
      first.tiers[0].price - second.tiers[0].price,
    "price-high": (first, second) =>
      second.tiers[0].price - first.tiers[0].price,
    moq: (first, second) => first.moq - second.moq,
  };
  if (sorters[filters.sort]) visibleProducts.sort(sorters[filters.sort]);
  grid.innerHTML = visibleProducts.slice(0, limit).map(catalogCard).join("");
  const remaining = visibleProducts.length - limit;
  moreProductsButton.hidden = remaining <= 0;
  if (remaining > 0)
    moreProductsButton.textContent = t("moreProducts", {
      n: Math.min(catalogBatchSize, remaining),
    });
  document.querySelector("#empty-state").hidden = visibleProducts.length > 0;
  const results = countLabel(visibleProducts.length, filters.savedOnly);
  document.querySelector("#results-count").textContent = filters.query
    ? t("matching", { results, query: filters.query })
    : results;
  document.querySelector("#clear-filters").hidden = !(
    filters.query ||
    filters.category !== "all" ||
    filters.smallMoq ||
    filters.savedOnly
  );
  document
    .querySelector("#saved-button")
    .setAttribute("aria-pressed", filters.savedOnly);
  document.querySelectorAll("[data-filter]").forEach((button) => {
    const selected = button.dataset.filter === filters.category;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", selected);
  });
}

moreProductsButton.addEventListener("click", () => {
  const firstNewIndex = grid.children.length;
  renderCatalog(catalogLimit + catalogBatchSize);
  grid.children[firstNewIndex]?.querySelector(".product-image-button").focus();
});

function resetFilters(category = "all") {
  Object.assign(filters, {
    category,
    query: "",
    sort: "featured",
    smallMoq: false,
    savedOnly: false,
  });
  searchInput.value = "";
  document.querySelector("#small-moq").checked = false;
  document.querySelector("#sort-select").value = "featured";
  renderCatalog();
}

function openDialog(dialog) {
  document.querySelectorAll("dialog[open]").forEach((open) => open.close());
  dialog.showModal();
  document.body.classList.add("dialog-open");
}

function quantityControl(product, quantity, context) {
  return `<div class="quantity-control" data-context="${context}" data-id="${product.id}">
    <button type="button" data-quantity-change="-1" aria-label="${t("decrease", { name: product.name })}" ${quantity <= product.moq ? "disabled" : ""}>${icon("minus")}</button>
    <input type="number" min="${product.moq}" max="${maximumQuantity}" step="1" value="${quantity}" aria-label="${t("itemQuantity", { name: product.name })}" inputmode="numeric" />
    <button type="button" data-quantity-change="1" aria-label="${t("increase", { name: product.name })}" ${quantity >= maximumQuantity ? "disabled" : ""}>${icon("plus")}</button>
  </div>`;
}

function renderProduct(product) {
  activeProduct = product;
  document.querySelector("#product-dialog-content").innerHTML =
    `<div class="product-detail">
    <div class="detail-image"><img src="./assets/catalog/${product.image}" alt="${t("packAlt", { name: product.name })}" width="720" height="720" /></div>
    <div class="detail-content">
      <p class="product-category">${product.categoryLabel} · ${t("concept")}</p>
      <h2 id="product-dialog-title">${product.name}</h2>
      <p class="detail-description">${product.description}</p>
      <div class="detail-specs"><div><span>${t("size")}</span>${product.size}</div><div><span>${t("minimum")}</span>${product.moq} ${product.units}</div></div>
      <h3 class="tier-heading">${t("volume", { unit: product.unit })}</h3>
      <div class="tier-grid">${product.tiers.map((tier) => `<div class="tier"><span>${tier.quantity}+ ${product.units}</span><strong>${money(tier.price)}</strong></div>`).join("")}</div>
      <div class="detail-quantity"><span>${t("quantity")}</span>${quantityControl(product, product.moq, "detail")}</div>
      <button class="button button-dark detail-add" data-add="${product.id}">${icon("plus")} ${t("add")}</button>
      <p class="detail-estimate" id="detail-estimate"></p>
    </div>
  </div>`;
  updateDetailEstimate(product.moq);
  openDialog(productDialog);
}

function updateDetailEstimate(quantity) {
  const price = unitPrice(activeProduct, quantity);
  document.querySelector("#detail-estimate").textContent = t("estimate", {
    total: money(price * quantity),
    price: money(price),
    unit: activeProduct.unit,
  });
}

function addToInquiry(product, quantity) {
  const previous = inquiry.get(product.id) || 0;
  const nextQuantity = normalizeQuantity(product, previous + quantity);
  inquiry.set(product.id, nextQuantity);
  saveState();
  if (productDialog.open) productDialog.close();
  notify(
    [t("added", { name: product.name }), storageAvailable ? "" : t("visitOnly")]
      .filter(Boolean)
      .join(" "),
  );
}

function renderInquiry() {
  const empty = inquiry.size === 0;
  inquiryForm.hidden = empty;
  document.querySelector("#inquiry-summary").hidden = empty;
  if (empty) {
    document.querySelector("#inquiry-items").innerHTML =
      `<div class="empty-inquiry">${icon("bag")}<h3>${t("emptyList")}</h3><p>${t("emptyListHint")}</p><button class="button button-dark" data-browse>${t("browse")}</button></div>`;
    return;
  }
  document.querySelector("#inquiry-items").innerHTML = [...inquiry]
    .map(([id, quantity]) => {
      const product = productById.get(id);
      const price = unitPrice(product, quantity);
      return `<article class="inquiry-item">
      <img src="./assets/catalog/${product.image}" alt="${product.name}" width="74" height="90" />
      <div><h3>${product.name}</h3><p class="item-price">${money(price)} / ${product.unit} · ${money(price * quantity)}</p>
        <div class="inquiry-item-controls">${quantityControl(product, quantity, "inquiry")}<button class="remove-item" data-remove="${id}" aria-label="${t("removeItem", { name: product.name })}">${t("remove")}</button></div>
      </div>
    </article>`;
    })
    .join("");
  renderInquirySummary();
}

function renderInquirySummary() {
  const total = [...inquiry].reduce((sum, [id, quantity]) => {
    return sum + unitPrice(productById.get(id), quantity) * quantity;
  }, 0);
  document.querySelector("#inquiry-summary").innerHTML =
    `<div class="inquiry-total"><span>${t("subtotal")}</span><strong>${money(total)}</strong></div><p class="inquiry-disclaimer">${t("summaryHint", { results: countLabel(inquiry.size) })}</p>`;
}

function commitQuantity(control, value, { normalizeInput = true } = {}) {
  const product = productById.get(control.dataset.id);
  const quantity = normalizeQuantity(product, value);
  if (normalizeInput) control.querySelector("input").value = quantity;
  control.querySelector('[data-quantity-change="-1"]').disabled =
    quantity <= product.moq;
  control.querySelector('[data-quantity-change="1"]').disabled =
    quantity >= maximumQuantity;
  if (control.dataset.context === "detail") {
    updateDetailEstimate(quantity);
  } else {
    inquiry.set(product.id, quantity);
    saveState();
    const price = unitPrice(product, quantity);
    control.closest(".inquiry-item").querySelector(".item-price").textContent =
      `${money(price)} / ${product.unit} · ${money(price * quantity)}`;
    renderInquirySummary();
  }
}

document.addEventListener("click", (event) => {
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    filters.category = filterButton.dataset.filter;
    renderCatalog();
    return;
  }
  const categoryLink = event.target.closest("[data-category]");
  if (categoryLink) {
    resetFilters(categoryLink.dataset.category);
    return;
  }
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    const id = saveButton.dataset.save;
    const saved = favorites.has(id);
    if (saved) favorites.delete(id);
    else favorites.add(id);
    saveState();
    saveButton.setAttribute("aria-pressed", !saved);
    if (filters.savedOnly) renderCatalog();
    notify(
      saved
        ? t("removedSaved")
        : [t("savedNotice"), storageAvailable ? "" : t("visitOnly")]
            .filter(Boolean)
            .join(" "),
    );
    return;
  }
  const detailsButton = event.target.closest("[data-details]");
  if (detailsButton) {
    renderProduct(productById.get(detailsButton.dataset.details));
    return;
  }
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = productById.get(addButton.dataset.add);
    const quantity = productDialog.open
      ? normalizeQuantity(
          product,
          productDialog.querySelector(".quantity-control input").value,
        )
      : product.moq;
    addToInquiry(product, quantity);
    return;
  }
  if (event.target.closest("[data-open-inquiry]")) {
    renderInquiry();
    openDialog(inquiryDialog);
    return;
  }
  const closeButton = event.target.closest("[data-close-dialog]");
  if (closeButton) {
    closeButton.closest("dialog").close();
    return;
  }
  const quantityButton = event.target.closest("[data-quantity-change]");
  if (quantityButton) {
    const control = quantityButton.closest(".quantity-control");
    commitQuantity(
      control,
      Number(control.querySelector("input").value) +
        Number(quantityButton.dataset.quantityChange),
    );
    return;
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    inquiry.delete(removeButton.dataset.remove);
    saveState();
    renderInquiry();
    return;
  }
  if (event.target.closest("[data-browse]")) {
    inquiryDialog.close();
    resetFilters();
    document.querySelector("#catalog").scrollIntoView();
  }
});

document.addEventListener("input", (event) => {
  const control = event.target.closest(".quantity-control");
  if (control && event.target.matches("input")) {
    commitQuantity(control, event.target.value, { normalizeInput: false });
  }
});

document.addEventListener("change", (event) => {
  const control = event.target.closest(".quantity-control");
  if (control && event.target.matches("input"))
    commitQuantity(control, event.target.value);
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  filters.query = searchInput.value.trim().slice(0, 100);
  filters.category = "all";
  filters.savedOnly = false;
  renderCatalog();
  document.querySelector("#catalog").scrollIntoView();
});
searchInput.addEventListener("search", () => {
  if (!searchInput.value) {
    filters.query = "";
    renderCatalog();
  }
});
document.querySelector("#sort-select").addEventListener("change", (event) => {
  filters.sort = event.target.value;
  renderCatalog();
});
document.querySelector("#small-moq").addEventListener("change", (event) => {
  filters.smallMoq = event.target.checked;
  renderCatalog();
});
document.querySelector("#saved-button").addEventListener("click", () => {
  const showSaved = !filters.savedOnly;
  resetFilters();
  filters.savedOnly = showSaved;
  renderCatalog();
  document.querySelector("#catalog").scrollIntoView();
});
document
  .querySelector("#clear-filters")
  .addEventListener("click", () => resetFilters());
document
  .querySelector("#reset-search")
  .addEventListener("click", () => resetFilters());

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("close", () => {
    document.body.classList.toggle(
      "dialog-open",
      Boolean(document.querySelector("dialog[open]")),
    );
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
});

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!inquiry.size || !inquiryForm.reportValidity()) return;
  const details = new FormData(inquiryForm);
  const filePrice = new Intl.NumberFormat(language, {
    style: "currency",
    currency: "USD",
    currencyDisplay: "code",
  });
  const rows = [
    t("fileTitle"),
    t("fileIntro"),
    "",
    `${t("fileName")}: ${details.get("name").trim()}`,
    `${t("fileEmail")}: ${details.get("email").trim()}`,
    `${t("company")}: ${details.get("company").trim() || t("notProvided")}`,
    "",
    t("selected"),
  ];
  let total = 0;
  for (const [id, quantity] of inquiry) {
    const product = productById.get(id);
    const price = unitPrice(product, quantity);
    total += quantity * price;
    rows.push(
      "",
      `${product.name} [${id}]`,
      `${t("size")}: ${product.size}`,
      `${t("quantity")}: ${quantity} ${product.units}`,
      `${t("referencePrice")}: ${filePrice.format(price)}`,
      `${t("referenceSubtotal")}: ${filePrice.format(quantity * price)}`,
    );
  }
  rows.push(
    "",
    `${t("total")}: ${filePrice.format(total)}`,
    t("fileTerms"),
    "",
    t("notes"),
    details.get("notes").trim() || t("notProvided"),
  );
  const file = new Blob([rows.join("\r\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "rituality-wholesale-inquiry.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  formStatus.textContent = t("downloaded");
});

languageSelect.addEventListener("change", () => {
  language = languageSelect.value;
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // Browsing and translation do not require persistent storage.
  }
  clearTimeout(toastTimer);
  document.querySelector("#toast").classList.remove("visible");
  formStatus.textContent = "";
  localizePage();
  localizeCatalog();
  renderCatalog(catalogLimit);
});

localizePage();
saveState();
renderCatalog();
