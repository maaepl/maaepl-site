if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

const LINKS = {
  catalogue: "https://aidoworld.com/uploads/products/downloads/file_69d659b24b27b_1771998574_c3cc478ee6aede951e5a.pdf",
  mayoxAI216: "#",
  mayoxAI216Stable: "#",
  mayoxAI216WakeReliable: "#",
  mayoxAI216Learning: "#",
  mayoxAI216WakeNoBeep: "#",
  mayoxAI216WakeFix: "#",
  mayoxAI216Calendar: "#",
  mayoxAI216Voice: "#",
  mayoxAI216Party: "#",
  mayoxAI211: "#",
  attendanceAndroid: "#",
  attendanceIOS: "attendance.html?v=2",
  attendancePCSetup: "#",
  attendancePCZip: "#"
};

const CATEGORIES = [
  {
    name: "Door Hardware", image: "assets/aido/cat1.webp",
    desc: "Secure & elevate every space with AIDO locks, closers and architectural fittings.",
    subs: ["Door Secure Systems", "Padlocks", "Door Control Systems", "Architectural Hardware", "Door Seals", "Glass Door Package"]
  },
  {
    name: "Glass Fittings", image: "assets/aido/cat2.webp",
    desc: "Aesthetically appealing and resilient hardware for glass panels and doors.",
    subs: ["Shower Hardware", "Justo Slide System", "Slynk Series", "Patch Fittings", "Glass Wall System", "Glass Door Accessories"]
  },
  {
    name: "Automatics", image: "assets/aido/cat3.webp",
    desc: "Reliable automatic door systems for seamless, safe and efficient movement.",
    subs: ["Glass Door Wall Mounting", "Glass Door Glass Mounting", "Framed Door Operators", "Accessories", "Spare Parts"]
  },
  {
    name: "Spiders & Balustrades", image: "assets/aido/cat4.webp",
    desc: "Frameless glazing systems engineered for strength and elegant entrances.",
    subs: ["Spider Fittings", "Frameless Glass Railing", "Balustrade Series", "Canopy Fittings", "Facade Brackets"]
  },
  {
    name: "Hotel Lock & Digital Door Lock", image: "assets/aido/cat5.webp",
    desc: "Smart, keyless access that unlocks a new level of safety and convenience.",
    subs: ["Hotel Lock", "Digital Door Lock", "RFID Locks", "Biometric Access"]
  }
];

const FEATURED = [
  { name: "Glass Door Package With Lock", code: "XL-C 4581", image: "assets/aido/p_glass-door-package-with-lock-xl-c-4581.webp", tag: "Glass Door Package" },
  { name: "Surface Mounted Door Closer", code: "XL-C 1000", image: "assets/aido/p_xl-c-1000.webp", tag: "Door Control" },
  { name: "Mortise Lock", code: "XL-C 2014", image: "assets/aido/p_xl-c-2014.webp", tag: "Door Secure Systems" },
  { name: "Euro Profile Cylinder", code: "XL-C 2624", image: "assets/aido/p_xl-c-2624.webp", tag: "Computerised Keys" },
  { name: "Cylindrical Knob Lock", code: "XL-C 2020", image: "assets/aido/p_xl-c-2020.webp", tag: "Knob Locks" },
  { name: "Door Closer with Standard Arm", code: "XL-C 1091", image: "assets/aido/p_xl-c-1091.webp", tag: "Door Control" },
  { name: "Concealed Door Closer", code: "XL-C 1005", image: "assets/aido/p_xl-c-1005.webp", tag: "Door Control" },
  { name: "Cylindrical Knob Lock", code: "XL-C 2021", image: "assets/aido/p_xl-c-2021.webp", tag: "Knob Locks" }
];

const CATALOGUE = {
  downloadUrl: LINKS.catalogue,
  pages: [
    {
      theme: "theme-navy", kicker: "Brochure Cum Price List · 2026",
      title: "AIDO<br><span>architectural hardware.</span>",
      text: "The complete Maayu Enterprises Pvt Ltd catalogue — door hardware, glass fittings, automatics, digital locks and more.",
      tiles: ["Door Hardware", "Glass Fittings", "Automatics", "Digital Locks"],
      foot: "Maayu Enterprises Pvt Ltd · Authorised Dormakaba Channel Partner"
    },
    { image: "assets/aido/p_glass-door-package-with-lock-xl-c-4581.webp", title: "Glass Door Package With Lock | XL-C 4581", text: "Door Hardware · Glass Door Package" },
    { image: "assets/aido/p_xl-c-1000.webp", title: "Surface Mounted Door Closer | XL-C 1000", text: "Door Hardware · Door Control Systems" },
    { image: "assets/aido/p_xl-c-2014.webp", title: "Mortise Lock | XL-C 2014", text: "Door Hardware · Door Secure Systems" },
    { image: "assets/aido/p_xl-c-2624.webp", title: "Euro Profile Cylinder | XL-C 2624", text: "Door Hardware · Computerised Keys" },
    { image: "assets/aido/cat3.webp", title: "Automatics & Glass Systems", text: "Sliding doors, swing operators and glass fittings" },
    { image: "assets/aido/cat5.webp", title: "Digital Door Locks", text: "Hotel locks, RFID and smart digital locks" },
    {
      theme: "theme-navy", kicker: "Order & enquiries",
      title: "Ready to<br><span>build with us?</span>",
      text: "info@maaepl.com · +91 98106 97917 · A-55, Okhla Industrial Area, Phase-1, New Delhi-110020",
      tiles: ["Genuine AIDO", "Project Guidance", "Pan India Supply"],
      foot: "© Maayu Enterprises Pvt Ltd"
    }
  ]
};

const APPS = [
  {
    id: "mayox-ai", name: "Mayox AI", category: "ai", icon: "AI", iconClass: "ai",
    platform: "Android", version: "2.1.6", featured: true,
    description: "The flagship Mayox assistant — voice interaction, smart learning, calendar handling and PDF-aware answers in one lightweight Android app.",
    features: ["Voice input", "Calendar autosave", "Smart learning", "PDF totals"],
    url: LINKS.mayoxAI216, note: "Latest build · Android 8.0 and above",
    builds: [
      { name: "2.1.6 — Wake reliable + PDF total", url: LINKS.mayoxAI216WakeReliable },
      { name: "2.1.6 — Learning smart", url: LINKS.mayoxAI216Learning },
      { name: "2.1.6 — Wake, no beep", url: LINKS.mayoxAI216WakeNoBeep },
      { name: "2.1.6 — Wake fix", url: LINKS.mayoxAI216WakeFix },
      { name: "2.1.6 — Calendar autosave + wake beep fix", url: LINKS.mayoxAI216Calendar },
      { name: "2.1.6 — Voice fix", url: LINKS.mayoxAI216Voice },
      { name: "2.1.6 — Party statement", url: LINKS.mayoxAI216Party },
      { name: "2.1.6 — Stable", url: LINKS.mayoxAI216Stable },
      { name: "2.1.1 — Earlier release", url: LINKS.mayoxAI211 }
    ]
  },
  {
    id: "attendance-android", name: "Mayox Attendance", category: "attendance", icon: "A", iconClass: "mobile",
    platform: "Android", version: "1.0",
    description: "Mark attendance from your phone with cloud sync, shift tracking, reports and role-based access for office teams.",
    features: ["Cloud sync", "Shift tracking", "Reports", "Password protected edits"],
    url: LINKS.attendanceAndroid, note: "Android app · Firebase sync"
  },
  {
    id: "attendance-ios", name: "Mayox Attendance Web", category: "attendance", icon: "WEB", iconClass: "web",
    platform: "Any device", version: "Web App",
    description: "Employee portal — log in with your employee ID and password from any browser to check your attendance, salary, advances, leaves and travel reimbursement.",
    features: ["Employee login", "Check own salary & attendance", "Leave request", "Cloud sync"],
    url: LINKS.attendanceIOS, note: "Web app · works on phone, tablet & PC"
  },
  {
    id: "attendance-pc", name: "Mayox Attendance PC", category: "desktop", icon: "PC", iconClass: "desktop",
    platform: "Windows", version: "1.2.0",
    description: "Full admin panel for managing staff, attendance records, imports, exports and prints from your Windows desktop.",
    features: ["Dashboard", "CSV / JSON import", "Print reports", "Cloud sync"],
    url: LINKS.attendancePCSetup, note: "Windows installer · v1.2.0"
  },
  {
    id: "attendance-pc-portable", name: "Mayox Attendance Portable", category: "desktop", icon: "ZIP", iconClass: "desktop",
    platform: "Windows", version: "1.2",
    description: "A ready-to-run zipped build of the PC admin panel — extract and run without a full installation.",
    features: ["No install needed", "Portable folder", "All admin tools"],
    url: LINKS.attendancePCZip, note: "ZIP archive"
  }
];

const DOWNLOAD_ICON = '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 3200);
}

function openDownload(url, name) {
  if (!url || url === "#") {
    toast(name + " ka public download link abhi set nahi hua hai.");
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

function renderCategories() {
  const el = document.getElementById("categoryGrid");
  if (!el) return;
  el.innerHTML = CATEGORIES.map(c =>
    '<article class="category-card"><div class="cc-img"><img src="' + c.image + '" alt="' + c.name + '" loading="lazy"></div>' +
    '<div class="cc-body"><h3>' + c.name + '</h3><p>' + c.desc + '</p>' +
    '<div class="cc-subs">' + c.subs.map(s => '<span>' + s + '</span>').join("") + '</div></div></article>'
  ).join("");
}

function renderFeatured() {
  const el = document.getElementById("featuredGrid");
  if (!el) return;
  el.innerHTML = FEATURED.map(p =>
    '<article class="product-card"><div class="p-img"><img src="' + p.image + '" alt="' + p.name + '" loading="lazy"></div>' +
    '<span class="p-tag">' + p.tag + '</span><h3>' + p.name + '</h3><span class="p-code">' + p.code + '</span></article>'
  ).join("");
}

const SEARCH_INDEX = (() => {
  const idx = [];
  CATEGORIES.forEach(c => idx.push({
    kind: "Category", title: c.name, sub: c.desc + " · " + c.subs.join(", "),
    target: "#categories", icon: c.image
  }));
  const seenCodes = new Set();
  PRODUCTS.forEach(p => {
    seenCodes.add(p.c);
    idx.push({
      kind: "Product", title: p.n, sub: "Code: XL-C " + p.c + " · " + p.t.replace(/-/g, " "),
      target: "#categories", icon: p.i, product: p
    });
  });
  FEATURED.forEach(p => {
    const code = (p.code.match(/\d+/) || [""])[0];
    if (seenCodes.has(code)) return;
    idx.push({
      kind: "Product", title: p.name + " · " + p.code, sub: p.tag,
      target: "#catalogue", icon: p.image, page: CATALOGUE.pages.findIndex(x => x.image === p.image)
    });
  });
  CATALOGUE.pages.forEach((p, i) => {
    if (!p.title) return;
    idx.push({
      kind: "Catalogue", title: p.title.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      sub: (p.text || "").replace(/\s+/g, " ").trim(), target: "#catalogue", page: i
    });
  });
  APPS.forEach(a => idx.push({
    kind: "App", title: a.name, sub: a.description + " · " + a.features.join(", "),
    target: "#apps"
  }));
  return idx;
})();

function runSearch(value) {
  const box = document.getElementById("searchResults");
  const q = value.trim().toLowerCase();
  if (!q) { box.hidden = true; box.innerHTML = ""; return; }
  const hits = SEARCH_INDEX
    .filter(x => (x.title + " " + x.sub).toLowerCase().includes(q))
    .slice(0, 10);
  box.hidden = false;
  if (!hits.length) {
    box.innerHTML = '<div class="sr-empty">Koi product nahi mila. Dobara try karein.</div>';
    return;
  }
  box.innerHTML = hits.map((x, i) =>
    '<button class="sr-item" data-i="' + i + '">' +
    (x.icon ? '<img class="sr-thumb" src="' + x.icon + '" alt="">'
            : '<span class="sr-ico">' + x.title.slice(0, 2).toUpperCase() + '</span>') +
    '<span class="sr-txt"><strong>' + x.title + '</strong><span>' + x.sub + '</span></span>' +
    '<span class="sr-kind">' + x.kind + '</span></button>'
  ).join("");
  box.querySelectorAll(".sr-item").forEach(btn => btn.addEventListener("click", () => {
    const hit = hits[Number(btn.dataset.i)];
    box.hidden = true;
    document.getElementById("siteSearch").value = "";
    if (hit.product) { openProduct(hit.product); return; }
    if (typeof hit.page === "number" && hit.page >= 0) catGoTo(hit.page);
    document.querySelector(hit.target).scrollIntoView({ behavior: "smooth" });
  }));
}

function setupSearch() {
  const input = document.getElementById("siteSearch");
  if (!input) return;
  const clear = document.getElementById("searchClear");
  input.addEventListener("input", e => runSearch(e.target.value));
  input.addEventListener("focus", () => { if (input.value.trim()) runSearch(input.value); });
  clear.addEventListener("click", () => {
    input.value = "";
    runSearch("");
    input.focus();
  });
  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrap")) document.getElementById("searchResults").hidden = true;
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { document.getElementById("searchResults").hidden = true; input.blur(); }
  });
}

function openProduct(p) {
  const modal = document.getElementById("pmodal");
  if (!modal) return;
  document.getElementById("pmImg").src = p.i;
  document.getElementById("pmImg").alt = p.n;
  document.getElementById("pmKind").textContent = p.t.replace(/-/g, " ");
  document.getElementById("pmTitle").textContent = p.n;
  document.getElementById("pmMeta").textContent = "Model: XL-C " + p.c;
  document.getElementById("pmDesc").textContent = p.d || "";
  document.getElementById("pmPrice").textContent = p.p || "";
  const msg = "Hi, I want to enquire about " + p.n + " (XL-C " + p.c + ").";
  const wa = document.getElementById("pmWhatsapp");
  if (wa) wa.href = "https://wa.me/919810697917?text=" + encodeURIComponent(msg);
  modal.hidden = false;
}

function setupProductModal() {
  const modal = document.getElementById("pmodal");
  if (!modal) return;
  const close = () => { modal.hidden = true; document.getElementById("pmImg").src = ""; };
  document.getElementById("pmClose").addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });
}

const INSTALLATIONS = [
  { image: "assets/installations/glass-railing.webp", title: "Glass railing", tag: "Frameless balustrade" },
  { image: "assets/installations/structural-glass.webp", title: "Structural glass canopy", tag: "Retail space" },
  { image: "assets/installations/staircase-railing.webp", title: "Staircase railing", tag: "Glass & steel" },
  { image: "assets/installations/glass-facade.webp", title: "Glass façade & canopy", tag: "Store India" },
  { image: "assets/installations/round-spigot.webp", title: "Round spigot railing", tag: "Interior glass" },
  { image: "assets/installations/automatic-door-site.webp", title: "Automatic sliding door", tag: "Site installation" },
  { image: "assets/installations/sliding-door-work.webp", title: "Sliding glass partition", tag: "Work in progress" },
  { image: "assets/installations/sliding-door-done.webp", title: "Sliding glass system", tag: "Completed" },
  { image: "assets/installations/spider-canopy.webp", title: "Spider fitting canopy", tag: "Main entrance" },
  { image: "assets/installations/automatic-sliding.webp", title: "Automatic sliding door", tag: "Final fit" }
];

function openLightbox(src, title, caption) {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  if (!lightbox || !lbImg || !lbCap || !src) return;
  lbImg.src = src;
  lbImg.alt = title || "";
  lbCap.textContent = caption || title || "";
  lightbox.hidden = false;
}

function setupInstallations() {
  const grid = document.getElementById("installGrid");
  if (!grid) return;
  grid.innerHTML = INSTALLATIONS.map((p, i) =>
    '<a href="' + p.image + '" target="_blank" rel="noopener" class="install-card" data-i="' + i + '" aria-label="' + p.title + '">' +
    '<img src="' + p.image + '" alt="' + p.title + '" loading="lazy">' +
    '<span class="ic-over"><strong>' + p.title + '</strong><span>' + p.tag + '</span></span></a>'
  ).join("");

  const lightbox = document.getElementById("lightbox");
  grid.addEventListener("click", e => {
    const card = e.target.closest(".install-card");
    if (!card) return;
    e.preventDefault();
    const p = INSTALLATIONS[Number(card.dataset.i)];
    openLightbox(p.image, p.title, p.title + " — " + p.tag);
  });
  const close = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    const lbImg = document.getElementById("lbImg");
    if (lbImg) lbImg.src = "";
  };
  const lbClose = document.getElementById("lbClose");
  if (lbClose) lbClose.addEventListener("click", close);
  if (lightbox) lightbox.addEventListener("click", e => { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && lightbox && !lightbox.hidden) close(); });
}

function appCard(app) {
  const tag = app.platform + (app.version ? ' <span class="tag version">' + app.version + "</span>" : "");
  const buildsButton = app.builds ? '<button class="secondary-btn" data-builds="true">All builds</button>' : "";
  return '<article class="app-card' + (app.featured ? " featured" : "") + '" data-category="' + app.category + '">' +
    '<div class="ac-top"><div class="ac-icon ' + app.iconClass + '">' + app.icon + '</div>' +
    '<div class="ac-title"><h3>' + app.name + '</h3><div class="ac-meta"><span class="tag">' + tag + '</span></div></div></div>' +
    '<p class="ac-desc">' + app.description + '</p>' +
    '<ul class="ac-features">' + app.features.map(f => "<li>" + f + "</li>").join("") + '</ul>' +
    '<div class="ac-actions"><button class="download-btn" data-url="' + app.url + '" data-name="' + app.name + '">' + DOWNLOAD_ICON + ' Download</button>' + buildsButton + '</div>' +
    (app.note ? '<div class="ac-note">' + app.note + '</div>' : "") + '</article>';
}

function renderApps(filter) {
  const el = document.getElementById("appGrid");
  if (!el) return;
  const list = filter === "all" ? APPS : APPS.filter(a => a.category === filter);
  el.innerHTML = list.map(appCard).join("");
}

function renderBuilds() {
  const el = document.getElementById("buildsList");
  if (!el) return;
  const ai = APPS.find(a => a.id === "mayox-ai");
  el.innerHTML = ai.builds.map(b =>
    '<div class="build-row"><span class="br-name">' + b.name + '</span><button data-url="' + b.url + '" data-name="' + b.name + '">Download</button></div>'
  ).join("");
}

let catIndex = 0;
let catTimer = null;
let catVisible = false;

function catPageMarkup(page, i) {
  if (page.image) {
    return '<article class="cat-page"><img src="' + page.image + '" alt="Catalogue page ' + (i + 1) + '" loading="lazy">' +
      '<div class="cp-caption"><strong>' + page.title + '</strong><span>' + page.text + '</span></div></article>';
  }
  return '<article class="cat-page ' + page.theme + '">' +
    '<div class="cp-inner">' +
      '<div class="cp-top"><span class="cp-brand">Maayu Enterprises Pvt Ltd</span><span class="cp-tag">AIDO · 2026</span></div>' +
      '<div class="cp-body"><span class="cp-kicker">' + page.kicker + '</span><h3>' + page.title + '</h3><p>' + page.text + '</p>' +
      '<div class="cp-tiles">' + page.tiles.map(t => '<span class="cp-tile">' + t + '</span>').join("") + '</div></div>' +
      '<div class="cp-foot"><span>' + page.foot + '</span><span>maaepl.com</span></div>' +
    '</div></article>';
}

function catGoTo(i) {
  const pages = CATALOGUE.pages;
  catIndex = (i + pages.length) % pages.length;
  document.getElementById("fbTrack").style.transform = "translateX(-" + (catIndex * 100) + "%)";
  const label = String(catIndex + 1).padStart(2, "0") + " / " + String(pages.length).padStart(2, "0");
  document.getElementById("fbCounter").textContent = label;
  document.getElementById("fbFlag").textContent = label;
  document.querySelectorAll(".fb-dot").forEach((d, n) => {
    d.classList.toggle("active", n === catIndex);
    d.setAttribute("aria-selected", String(n === catIndex));
  });
  document.querySelectorAll(".fb-thumb").forEach((t, n) => t.classList.toggle("active", n === catIndex));
}

function catStop() {
  if (catTimer) clearInterval(catTimer);
  catTimer = null;
}

function catPlay() {
  catStop();
  catTimer = setInterval(() => { if (catVisible) catGoTo(catIndex + 1); }, 5000);
}

function setupCatalogue() {
  if (!document.getElementById("fbTrack")) return;
  const pages = CATALOGUE.pages;
  document.getElementById("fbTrack").innerHTML = pages.map(catPageMarkup).join("");
  document.getElementById("fbDots").innerHTML = pages.map((p, i) =>
    '<button class="fb-dot" data-cat-go="' + i + '" role="tab" aria-label="Page ' + (i + 1) + '"></button>'
  ).join("");
  document.getElementById("fbThumbs").innerHTML = pages.map((p, i) =>
    '<button class="fb-thumb" data-cat-go="' + i + '" aria-label="Page ' + (i + 1) + '">' +
    (p.image ? '<img src="' + p.image + '" alt="">' : String(i + 1).padStart(2, "0")) + '</button>'
  ).join("");
  const dl = document.querySelector(".cat-download");
  if (dl) dl.dataset.url = CATALOGUE.downloadUrl;
  catGoTo(0);

  document.getElementById("fbPrev").addEventListener("click", () => catGoTo(catIndex - 1));
  document.getElementById("fbNext").addEventListener("click", () => catGoTo(catIndex + 1));
  const fbView = document.getElementById("fbViewport");
  if (fbView) fbView.addEventListener("click", event => {
    const page = event.target.closest(".cat-page");
    const img = page && page.querySelector("img");
    if (!img) return;
    openLightbox(img.src, img.alt || "Catalogue page", img.alt || "Catalogue page");
  });
  ["fbDots", "fbThumbs"].forEach(id => document.getElementById(id).addEventListener("click", event => {
    const btn = event.target.closest("[data-cat-go]");
    if (btn) catGoTo(Number(btn.dataset.catGo));
  }));

  const viewport = document.getElementById("fbViewport");
  let touchX = null;
  viewport.addEventListener("touchstart", event => { touchX = event.touches[0].clientX; catStop(); }, { passive: true });
  viewport.addEventListener("touchend", event => {
    if (touchX === null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) catGoTo(catIndex + (dx < 0 ? 1 : -1));
    touchX = null;
    catPlay();
  }, { passive: true });
  viewport.addEventListener("mouseenter", catStop);
  viewport.addEventListener("mouseleave", () => { if (catVisible) catPlay(); });
  viewport.addEventListener("focusin", catStop);
  viewport.addEventListener("focusout", () => { if (catVisible) catPlay(); });

  document.addEventListener("keydown", event => {
    if (!catVisible) return;
    if (event.key === "ArrowLeft") catGoTo(catIndex - 1);
    if (event.key === "ArrowRight") catGoTo(catIndex + 1);
  });

  new IntersectionObserver(entries => {
    catVisible = entries[0].isIntersecting;
    if (catVisible) catPlay(); else catStop();
  }, { threshold: 0.2 }).observe(document.getElementById("catalogue"));

  catPlay();
}

function setupEvents() {
  const filters = document.getElementById("filters");
  if (filters) filters.addEventListener("click", event => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    renderApps(btn.dataset.filter);
  });

  document.addEventListener("click", event => {
    const download = event.target.closest("[data-url]");
    if (download) {
      openDownload(download.dataset.url, download.dataset.name);
      return;
    }
    if (event.target.closest("[data-builds]")) {
      const panel = document.getElementById("buildsPanel");
      panel.hidden = !panel.hidden;
      if (!panel.hidden) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  const buildsClose = document.getElementById("buildsClose");
  if (buildsClose) buildsClose.addEventListener("click", () => {
    document.getElementById("buildsPanel").hidden = true;
  });

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (!hamburger || !navLinks) return;
  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }));
}

renderCategories();
renderFeatured();
renderApps("all");
renderBuilds();
setupCatalogue();
setupEvents();
setupSearch();
setupInstallations();
setupProductModal();
