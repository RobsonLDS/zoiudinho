function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => acc && acc[key], obj);
}

function detectInitialLanguage() {
    const savedLanguage = localStorage.getItem("siteLanguage");
    if (savedLanguage) {
        return savedLanguage;
    }

    const browserLanguage = (navigator.language || navigator.userLanguage || "").toLowerCase();
    return browserLanguage.startsWith("pt") ? "pt" : "en";
}

function getCurrentLanguage() {
    const languageSwitcher = document.getElementById("languageSwitcher");
    if (languageSwitcher && languageSwitcher.value) {
        return languageSwitcher.value;
    }
    return detectInitialLanguage();
}

function t(key) {
    return getNestedValue(translations[getCurrentLanguage()], key) || "";
}

function applyTranslations(lang) {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const translation = getNestedValue(translations[lang], element.getAttribute("data-i18n"));
        if (translation) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const translation = getNestedValue(translations[lang], element.getAttribute("data-i18n-placeholder"));
        if (translation) {
            element.setAttribute("placeholder", translation);
        }
    });

    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    localStorage.setItem("siteLanguage", lang);
}

function animateLanguageChange(lang) {
    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(element => {
        element.classList.add("i18n-fade");
        element.classList.remove("i18n-fade-in");
        element.classList.add("i18n-fade-out");
    });

    setTimeout(() => {
        applyTranslations(lang);
        renderAllProductViews();

        elements.forEach(element => {
            element.classList.remove("i18n-fade-out");
            element.classList.add("i18n-fade-in");
        });
    }, 220);
}

/* =========================
   PRODUTOS
========================= */

const CATEGORY_ICONS = {
    accessories: "styler",
    props: "swords",
    effects: "auto_awesome",
    systems: "extension"
};

const storeState = {
    filter: "all",
    search: "",
    sort: "default"
};

function hasProducts() {
    return typeof products !== "undefined" && Array.isArray(products);
}

function productUrl(product) {
    return `${JINXXY_STORE_URL}/${product.slug}`;
}

function productImage(product) {
    if (/^(https?:)?\/\//.test(product.image) || product.image.startsWith("img/")) {
        return product.image;
    }
    return JINXXY_CDN + product.image;
}

function formatUsd(value) {
    return `$${value.toFixed(2)}`;
}

function formatPrice(product) {
    if (product.priceMax === 0) {
        return t("store.free");
    }
    if (product.priceMin !== product.priceMax) {
        return `${t("store.from")} ${formatUsd(product.priceMin)}`;
    }
    return formatUsd(product.priceMin);
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function productCardHtml(product) {
    const lang = getCurrentLanguage();
    const isFree = product.priceMax === 0;
    const description = (product.desc && (product.desc[lang] || product.desc.en)) || "";
    const categoryLabel = t(`store.filters.${product.category}`);
    const tags = (product.tags || [])
        .map(tag => `<span class="product-tag">${escapeHtml(tag)}</span>`)
        .join("");

    return `
        <div class="col-sm-6 col-lg-4 col-xl-3 product-col">
            <a class="product-card card-hover-black" href="${productUrl(product)}" target="_blank" rel="noopener">
                <div class="product-thumb">
                    <img src="${productImage(product)}" alt="${escapeHtml(product.name)}" loading="lazy"
                         onerror="this.onerror=null;this.src='img/zoiudinho.png';this.classList.add('is-fallback');">
                    <span class="product-price ${isFree ? "is-free" : ""}">${formatPrice(product)}</span>
                </div>
                <div class="product-body">
                    <span class="product-category">
                        <span class="material-symbols-outlined" aria-hidden="true">${CATEGORY_ICONS[product.category] || "category"}</span>
                        ${escapeHtml(categoryLabel)}
                    </span>
                    <h3 class="product-title">${escapeHtml(product.name)}</h3>
                    <p class="product-desc">${escapeHtml(description)}</p>
                    <div class="product-tags">${tags}</div>
                    <span class="product-cta">
                        ${escapeHtml(t("store.view"))}
                        <span class="material-symbols-outlined" aria-hidden="true">open_in_new</span>
                    </span>
                </div>
            </a>
        </div>
    `;
}

function renderFeatured() {
    const container = document.getElementById("featured-container");
    if (!container || !hasProducts()) {
        return;
    }

    container.innerHTML = products
        .filter(product => product.featured)
        .slice(0, 4)
        .map(productCardHtml)
        .join("");
}

function getFilteredProducts() {
    const term = storeState.search.toLowerCase().trim();
    const lang = getCurrentLanguage();

    let list = products.filter(product => {
        if (storeState.filter === "free" && product.priceMax !== 0) {
            return false;
        }
        if (storeState.filter !== "all" && storeState.filter !== "free" && product.category !== storeState.filter) {
            return false;
        }
        if (!term) {
            return true;
        }

        const haystack = [
            product.name,
            (product.desc && product.desc[lang]) || "",
            (product.tags || []).join(" "),
            t(`store.filters.${product.category}`)
        ].join(" ").toLowerCase();

        return haystack.includes(term);
    });

    if (storeState.sort === "priceAsc") {
        list = [...list].sort((a, b) => a.priceMin - b.priceMin);
    } else if (storeState.sort === "priceDesc") {
        list = [...list].sort((a, b) => b.priceMax - a.priceMax);
    } else if (storeState.sort === "name") {
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
}

function renderStore() {
    const container = document.getElementById("store-container");
    if (!container || !hasProducts()) {
        return;
    }

    const list = getFilteredProducts();
    container.innerHTML = list.map(productCardHtml).join("");

    const empty = document.getElementById("store-empty");
    if (empty) {
        empty.classList.toggle("d-none", list.length > 0);
    }

    const counter = document.getElementById("store-count");
    if (counter) {
        counter.textContent = `${t("store.showing")} ${list.length} ${t("store.of")} ${products.length} ${t("store.productsWord")}`;
    }

    document.querySelectorAll(".filter-chip").forEach(chip => {
        const active = chip.dataset.filter === storeState.filter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
}

function renderStats() {
    if (!hasProducts()) {
        return;
    }

    const paid = products.filter(product => product.priceMin > 0).map(product => product.priceMin);
    const values = {
        products: products.length,
        free: products.filter(product => product.priceMax === 0).length,
        categories: new Set(products.map(product => product.category)).size,
        price: paid.length ? formatUsd(Math.min(...paid)) : "-"
    };

    document.querySelectorAll("[data-stat]").forEach(element => {
        element.textContent = values[element.dataset.stat];
    });

    document.querySelectorAll("[data-category-count]").forEach(element => {
        element.textContent = products.filter(product => product.category === element.dataset.categoryCount).length;
    });
}

function renderAllProductViews() {
    renderFeatured();
    renderStore();
    renderStats();
}

function initStoreControls() {
    if (!document.getElementById("store-container")) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const initialFilter = params.get("cat");
    const validFilters = ["all", "accessories", "props", "effects", "systems", "free"];
    if (initialFilter && validFilters.includes(initialFilter)) {
        storeState.filter = initialFilter;
    }

    document.querySelectorAll(".filter-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            storeState.filter = chip.dataset.filter;
            renderStore();
        });
    });

    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            storeState.search = searchInput.value;
            renderStore();
        });
    }

    const sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
        sortSelect.addEventListener("change", () => {
            storeState.sort = sortSelect.value;
            renderStore();
        });
    }
}

/* =========================
   INICIALIZAÇÃO
========================= */

document.addEventListener("DOMContentLoaded", function () {
    const languageSwitcher = document.getElementById("languageSwitcher");
    const backToTopButton = document.getElementById("backToTop");

    const initialLanguage = detectInitialLanguage();
    languageSwitcher.value = initialLanguage;
    applyTranslations(initialLanguage);

    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.classList.add("i18n-fade", "i18n-fade-in");
    });

    initStoreControls();
    renderAllProductViews();

    languageSwitcher.addEventListener("change", function () {
        animateLanguageChange(this.value);
    });

    function toggleBackToTop() {
        backToTopButton.classList.toggle("show", window.scrollY > 120);
    }

    window.addEventListener("scroll", toggleBackToTop);
    backToTopButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    toggleBackToTop();
});
