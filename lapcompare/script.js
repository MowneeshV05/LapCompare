"use strict";
// Needs data.js loaded first (defines `laptops`).

/* ---------- Helpers & constants ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const FAV_KEY = "lapcompare:favorites";
const MAX_COMPARE = 3;
const SLOTS = ["compareOne", "compareTwo", "compareThree"];
const TYPE_ICONS = { Student: "🎓", Gaming: "🎮", Business: "💼", Creator: "🎨", Ultrabook: "✈️" };

const slug = l => `${l.brand} ${l.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const IMG_EXTS = ["jpg", "png", "webp"];
const missingImages = new Set(); // laptops with no photo, so we stop retrying them

const inr = n => "₹" + n.toLocaleString("en-IN");
const clamp01 = n => Math.max(0, Math.min(1, n));
const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const byId = new Map(laptops.map(l => [l.id, l]));

/* ---------- State ---------- */
const state = { favorites: loadFavorites(), finder: null };

function loadFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem(FAV_KEY));
        return Array.isArray(saved) ? saved.filter(id => byId.has(id)) : [];
    } catch { return []; }
}
function saveFavorites() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(state.favorites)); } catch { /* storage unavailable */ }
}

/* ---------- Scoring (an estimate, not a benchmark) ---------- */
const CPU_TIERS = [
    [/i9|Ultra 9|Ryzen 9|M\d Pro/, 5],
    [/i7|Ultra 7|Ryzen 7|M[34]|Snapdragon/, 4],
    [/i5|Ultra 5|Ryzen 5|M2/, 3]
];
const RTX_POWER = { 3050: .55, 4050: .65, 4060: .75, 4070: .9, 4080: 1 };

function cpuPower(cpu) {
    const tier = CPU_TIERS.find(([re]) => re.test(cpu));
    return (tier ? tier[1] : 2) / 5;
}
function gpuPower(gpu) {
    const rtx = gpu.match(/RTX (\d{4})/);
    if (rtx) return RTX_POWER[rtx[1]] ?? .6;
    const cores = gpu.match(/(\d+)-core/);
    return cores ? clamp01(cores[1] / 20) * .5 : .15;
}
// Weights: CPU 25, GPU 25, RAM 20, storage 10, battery 10, weight 10
const getScore = l => Math.round(
    cpuPower(l.cpu) * 25 + gpuPower(l.gpu) * 25 +
    clamp01(l.ram / 32) * 20 + clamp01(l.storage / 2048) * 10 +
    clamp01(l.battery / 20) * 10 + clamp01((3 - l.weight) / 2) * 10
);
const scores = new Map(laptops.map(l => [l.id, getScore(l)]));
const score = l => scores.get(l.id);

/* ---------- Rendering: cards ---------- */
const compareIds = () => SLOTS.map(id => Number($("#" + id).value)).filter(Boolean);

function visualHTML(l) {
    const icon = `<span aria-hidden="true">${TYPE_ICONS[l.type] ?? "💻"}</span>`;
    if (missingImages.has(l.id)) return icon;
    return `<img src="images/laptops/${slug(l)}.${IMG_EXTS[0]}" data-id="${l.id}" data-try="0"
                 alt="${esc(l.brand + " " + l.name)}" loading="lazy">`;
}

// Try .jpg, then .png, then .webp; after that fall back to the category icon
document.addEventListener("error", e => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.try) return;
    const next = Number(img.dataset.try) + 1;
    const l = byId.get(Number(img.dataset.id));
    if (next < IMG_EXTS.length) {
        img.dataset.try = next;
        img.src = `images/laptops/${slug(l)}.${IMG_EXTS[next]}`;
    } else {
        missingImages.add(l.id);
        img.replaceWith(Object.assign(document.createElement("span"), { textContent: TYPE_ICONS[l.type] ?? "💻" }));
    }
}, true);

function cardHTML(l) {
    const isFav = state.favorites.includes(l.id);
    const isComparing = compareIds().includes(l.id);
    const s = score(l);
    const specs = [
        ["Processor", l.cpu], ["RAM", `${l.ram} GB`], ["Storage", `${l.storage} GB SSD`],
        ["Graphics", l.gpu], ["Battery", `${l.battery} hrs*`], ["Display", l.display]
    ];

    return `
    <article class="product-card">
        <div class="product-visual" data-type="${l.type}">${visualHTML(l)}</div>
        <div class="product-info">
            <div class="product-brand">${esc(l.brand)}</div>
            <h3>${esc(l.name)}</h3>
            <div class="product-category">${esc(l.type)} laptop</div>
            <div class="spec-list">
                ${specs.map(([k, v]) => `<div class="spec-item">${k}<strong>${esc(v)}</strong></div>`).join("")}
            </div>
            <div class="score-track" role="img" aria-label="Estimated score ${s} out of 100">
                <div class="score-fill" style="width:${s}%"></div>
            </div>
            <div class="spec-item">Estimated score: <strong>${s}/100</strong></div>
            <div class="price">${inr(l.price)}</div>
            <div class="card-actions">
                <button type="button" data-action="compare" data-id="${l.id}" aria-pressed="${isComparing}">
                    ${isComparing ? "Added ✓" : "Compare +"}
                </button>
                <button type="button" class="heart" data-action="favorite" data-id="${l.id}"
                        aria-pressed="${isFav}" aria-label="${isFav ? "Remove" : "Save"} ${esc(l.name)} ${isFav ? "from" : "to"} favorites">
                    ${isFav ? "♥" : "♡"}
                </button>
            </div>
        </div>
    </article>`;
}

function renderCards(target, list, emptyText = "") {
    target.innerHTML = list.length
        ? list.map(cardHTML).join("")
        : (emptyText ? `<div class="empty-message">${emptyText}</div>` : "");
}

/* ---------- Explore: filter + sort ---------- */
function getFiltered() {
    const q = $("#searchInput").value.trim().toLowerCase();
    const brand = $("#brandFilter").value;
    const type = $("#typeFilter").value;
    const budget = Number($("#budgetFilter").value);
    const sort = $("#sortFilter").value;

    const list = laptops.filter(l =>
        `${l.brand} ${l.name}`.toLowerCase().includes(q) &&
        (brand === "All" || l.brand === brand) &&
        (type === "All" || l.type === type) &&
        l.price <= budget
    );

    const sorters = {
        low: (a, b) => a.price - b.price,
        high: (a, b) => b.price - a.price,
        performance: (a, b) => score(b) - score(a)
    };
    if (sorters[sort]) list.sort(sorters[sort]);
    return list;
}

function renderExplore() {
    const list = getFiltered();
    $("#budgetValue").textContent = inr(Number($("#budgetFilter").value));
    $("#resultCount").textContent = `${list.length} of ${laptops.length} laptops`;
    renderCards($("#laptopGrid"), list, "No laptops match these filters. Try a higher budget or reset the filters.");
}

function renderFavorites() {
    renderCards($("#favoriteGrid"), state.favorites.map(id => byId.get(id)),
        "No favorites yet. Tap ♡ on any laptop to save it here.");
}

/* ---------- Compare ---------- */
const COMPARE_ROWS = [
    { label: "Brand", get: l => l.brand },
    { label: "Processor", get: l => l.cpu },
    { label: "RAM", get: l => l.ram, fmt: v => `${v} GB`, best: "max" },
    { label: "Storage", get: l => l.storage, fmt: v => `${v} GB`, best: "max" },
    { label: "Graphics", get: l => l.gpu },
    { label: "Display", get: l => l.display },
    { label: "Battery (est.)", get: l => l.battery, fmt: v => `${v} hours`, best: "max" },
    { label: "Weight", get: l => l.weight, fmt: v => `${v} kg`, best: "min" },
    { label: "Category", get: l => l.type },
    { label: "Price", get: l => l.price, fmt: inr, best: "min" },
    { label: "Estimated score", get: score, fmt: v => `${v}/100`, best: "max" }
];

function renderCompare() {
    const selected = compareIds().map(id => byId.get(id));
    const out = $("#comparisonResult");

    if (selected.length < 2) {
        out.innerHTML = `<p class="empty-message">Pick at least two laptops to see them side by side.</p>`;
        return;
    }

    const head = selected.map(l => `
        <th scope="col">${esc(l.name)}
            <button type="button" class="link-btn" data-action="remove-compare" data-id="${l.id}"
                    aria-label="Remove ${esc(l.name)} from comparison">Remove</button>
        </th>`).join("");

    const body = COMPARE_ROWS.map(row => {
        const values = selected.map(row.get);
        const differs = new Set(values).size > 1;
        const best = row.best && differs ? Math[row.best === "max" ? "max" : "min"](...values) : null;
        const cells = values.map(v =>
            `<td class="${v === best ? "winner" : ""}">${esc(row.fmt ? row.fmt(v) : v)}</td>`).join("");
        return `<tr><th scope="row">${row.label}</th>${cells}</tr>`;
    }).join("");

    const top = [...selected].sort((a, b) => score(b) - score(a))[0];

    out.innerHTML = `
        <table class="comparison-table">
            <thead><tr><th scope="col">Specification</th>${head}</tr></thead>
            <tbody>${body}</tbody>
        </table>
        <p class="compare-note">Green marks the best value in each row. Highest estimated score:
            <strong>${esc(top.name)}</strong> (${score(top)}/100). Scores are rough estimates, not benchmarks.</p>`;
}

function toggleCompare(id) {
    const slots = SLOTS.map(s => $("#" + s));
    const current = slots.find(s => Number(s.value) === id);

    if (current) {
        current.value = "";
    } else {
        const empty = slots.find(s => !s.value);
        if (!empty) return toast(`You can compare up to ${MAX_COMPARE} laptops. Remove one first.`);
        empty.value = id;
    }
    refresh();
}

function clearCompareSlot(id) {
    SLOTS.map(s => $("#" + s)).forEach(s => { if (Number(s.value) === id) s.value = ""; });
    refresh();
}

/* ---------- Favorites ---------- */
function toggleFavorite(id) {
    state.favorites = state.favorites.includes(id)
        ? state.favorites.filter(x => x !== id)
        : [...state.favorites, id];
    saveFavorites();
    refresh();
}

/* ---------- Finder ---------- */
function runFinder() {
    const purpose = $("#purpose").value;
    const budget = Number($("#finderBudget").value);
    const affordable = laptops.filter(l => l.price <= budget);
    const exact = affordable.filter(l => l.type === purpose);
    const pool = exact.length ? exact : affordable;
    const ranked = [...pool].sort((a, b) => score(b) - score(a)).slice(0, 3);

    let note;
    if (!ranked.length) note = `Nothing fits under ${inr(budget)}. Try a higher budget.`;
    else if (exact.length) note = `Best ${purpose.toLowerCase()} laptops under ${inr(budget)}, highest score first.`;
    else note = `No ${purpose.toLowerCase()} laptops under ${inr(budget)}, so these are the best-scoring laptops at that budget.`;

    state.finder = { ids: ranked.map(l => l.id), note };
    renderFinder();
}

function renderFinder() {
    if (!state.finder) return;
    $("#finderMessage").textContent = state.finder.note;
    renderCards($("#finderResult"), state.finder.ids.map(id => byId.get(id)));
}

/* ---------- UI helpers ---------- */
let toastTimer;
function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function updateBadges() {
    const compCount = compareIds().length;
    const favCount = state.favorites.length;

    const navComp = $("#navCompareCount");
    const navFav = $("#navFavCount");
    if (navComp) { navComp.textContent = compCount; navComp.hidden = compCount === 0; }
    if (navFav) { navFav.textContent = favCount; navFav.hidden = favCount === 0; }

    const dashComp = $("#dashCompareStatus");
    const dashFav = $("#dashFavStatus");
    if (dashComp) dashComp.textContent = `${compCount} selected`;
    if (dashFav) dashFav.textContent = `${favCount} saved`;
}

function refresh() {
    renderExplore();
    renderFavorites();
    renderCompare();
    renderFinder();
    updateBadges();
}

const TAB_IDS = ["home", "explore", "compare", "finder", "favorites"];

function switchTab(id, pushHash = true) {
    const targetId = TAB_IDS.includes(id) ? id : "home";
    $$(".tab-panel").forEach(panel => { panel.hidden = panel.id !== targetId; });
    $$("#mainNav a[role='tab']").forEach(link => {
        const active = link.getAttribute("href") === "#" + targetId;
        link.classList.toggle("active", active);
        link.setAttribute("aria-selected", String(active));
    });
    if (pushHash && location.hash !== "#" + targetId) {
        history.pushState(null, "", "#" + targetId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

const debounce = (fn, ms = 150) => {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
};

/* ---------- Setup ---------- */
function init() {
    // Fill selects from the data so HTML and data never drift apart
    const brands = [...new Set(laptops.map(l => l.brand))];
    const types = [...new Set(laptops.map(l => l.type))];
    $("#brandFilter").insertAdjacentHTML("beforeend", brands.map(b => `<option>${esc(b)}</option>`).join(""));
    $("#typeFilter").insertAdjacentHTML("beforeend", types.map(t => `<option>${esc(t)}</option>`).join(""));

    const options = laptops.map(l => `<option value="${l.id}">${esc(l.brand)} - ${esc(l.name)}</option>`).join("");
    SLOTS.forEach(id => $("#" + id).insertAdjacentHTML("beforeend", options));

    // Live counts instead of hard-coded numbers
    $("#statModels").textContent = $("#featModels").textContent = laptops.length;
    $("#statBrands").textContent = brands.length;
    if ($("#dashModels")) $("#dashModels").textContent = laptops.length;
    if ($("#dashBrands")) $("#dashBrands").textContent = brands.length;

    // Filters
    $("#searchInput").addEventListener("input", debounce(renderExplore));
    ["brandFilter", "typeFilter", "sortFilter", "budgetFilter"].forEach(id =>
        $("#" + id).addEventListener("input", renderExplore));
    $("#resetFilters").addEventListener("click", () => {
        $("#searchInput").value = "";
        $("#brandFilter").value = $("#typeFilter").value = "All";
        $("#sortFilter").value = "default";
        $("#budgetFilter").value = $("#budgetFilter").max;
        renderExplore();
    });

    // Compare dropdowns: block duplicates
    SLOTS.forEach(id => $("#" + id).addEventListener("change", e => {
        const value = e.target.value;
        const duplicates = SLOTS.filter(s => $("#" + s).value === value).length > 1;
        if (value && duplicates) {
            e.target.value = "";
            toast("That laptop is already in the comparison.");
        }
        refresh();
    }));

    $("#finderBtn").addEventListener("click", runFinder);

    // One click handler for every card and table button
    document.addEventListener("click", e => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const { action } = btn.dataset;
        const id = Number(btn.dataset.id);
        const host = btn.closest(".product-grid")?.id;

        if (action === "compare") toggleCompare(id);
        else if (action === "favorite") toggleFavorite(id);
        else if (action === "remove-compare") clearCompareSlot(id);
        else if (action === "clear-compare") { SLOTS.forEach(s => { $("#" + s).value = ""; }); refresh(); }

        // Cards are re-rendered, so give keyboard focus back to the same button
        if (host) $(`#${host} [data-action="${action}"][data-id="${id}"]`)?.focus();
    });

    // Mobile menu
    const menuBtn = $("#menuBtn"), nav = $("#mainNav");
    menuBtn.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open"));
    });
    nav.addEventListener("click", e => {
        if (e.target.matches("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });

    // Tab navigation for all internal #section links
    document.addEventListener("click", e => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute("href").slice(1);
        if (!TAB_IDS.includes(id)) return;
        e.preventDefault();
        switchTab(id);
    });
    window.addEventListener("hashchange", () => switchTab(location.hash.slice(1), false));
    switchTab(location.hash.slice(1) || "home", false);

    refresh();
}

init();
