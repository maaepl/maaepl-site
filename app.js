if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

const LINKS = {
  catalogue: "https://aidoworld.com/uploads/products/downloads/file_69d659b24b27b_1771998574_c3cc478ee6aede951e5a.pdf",
  mayoxAI: "apks/mayox-ai-2.2.20.apk",
  mayoxService: "apks/mayox-service-8.9.1.apk",
  attendanceAndroid: "apks/mayox-attendance-3.4.4.apk",
  attendanceIOS: "attendance.html?v=5",
  maayuEnterprises: "apks/maayu-enterprises-13.apk"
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
    id: "mayox-ai", name: "Maayox AI", category: "ai", icon: "AI", iconClass: "ai",
    platform: "Android", version: "2.2.20", featured: true,
    description: "The flagship Maayox assistant — voice interaction, smart learning, calendar handling, call screening and PDF-aware answers in one lightweight Android app.",
    features: ["Voice input", "Calendar autosave", "Smart learning", "Auto update"],
    url: LINKS.mayoxAI, note: "Latest build · MAAEPL signed · Android 8.0 and above"
  },
  {
    id: "mayox-service", name: "Maayox Service", category: "service", icon: "MS", iconClass: "mobile",
    platform: "Android", version: "8.9.1",
    description: "Field service and AMC management app for technicians — job cards, visits, map location, client reports and WhatsApp notifications.",
    features: ["Job & AMC sync", "Map location", "Client reports", "WhatsApp notifications"],
    url: LINKS.mayoxService, note: "Latest build · MAAEPL signed · Auto update"
  },
  {
    id: "attendance-android", name: "Maayox Attendance", category: "attendance", icon: "A", iconClass: "mobile",
    platform: "Android", version: "3.4.4",
    description: "Mark attendance from your phone with cloud sync, shift tracking, travel reimbursement, reports and role-based access for office teams.",
    features: ["Cloud sync", "Shift tracking", "Reports", "Auto update"],
    url: LINKS.attendanceAndroid, note: "Latest build · MAAEPL signed · Auto update"
  },
  {
    id: "maayu-enterprises", name: "Maayox Enterprises", category: "company", icon: "ME", iconClass: "mobile",
    platform: "Android", version: "1.11",
    description: "Official Maayox Enterprises app — website design with mobile bottom navigation, AIDO door hardware & Auto Ingress catalogue, product image copy/download, call and WhatsApp enquiries.",
    features: ["Mobile bottom nav", "AIDO catalogue", "Image copy & download", "Auto update"],
    url: LINKS.maayuEnterprises, note: "Latest build · MAAEPL signed · Auto update"
  },
  {
    id: "attendance-web", name: "Maayox Attendance Web", category: "attendance", icon: "WEB", iconClass: "web",
    platform: "Any device", version: "Web App",
    description: "Employee portal — log in with your employee ID and password from any browser to check your attendance, salary, advances, leaves and travel reimbursement.",
    features: ["Employee login", "Check own salary & attendance", "Leave request", "Cloud sync"],
    url: LINKS.attendanceIOS, note: "Web app · works on phone, tablet & PC"
  },
  {
    id: "attendance-pc", name: "Maayox Attendance PC", category: "attendance", icon: "PC", iconClass: "desktop",
    platform: "Web / Windows", version: "3.4",
    description: "Full admin panel for attendance, payroll, advances, travel reimbursement and cloud sync — open directly on any PC browser, no install needed.",
    features: ["Admin unlock", "All reports", "Cloud sync", "Excel / PDF export"],
    url: "attendance-pc/", note: "PC admin panel · live cloud sync"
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
    '<article class="category-card"><div class="cc-img"><img draggable="true" src="' + c.image + '" alt="' + c.name + '" loading="lazy"></div>' +
    '<div class="cc-body"><h3>' + c.name + '</h3><p>' + c.desc + '</p>' +
    '<div class="cc-subs">' + c.subs.map(s => '<span>' + s + '</span>').join("") + '</div></div></article>'
  ).join("");
}

function renderFeatured() {
  const el = document.getElementById("featuredGrid");
  if (!el) return;
  el.innerHTML = FEATURED.map(p =>
    '<article class="product-card"><div class="p-img"><img draggable="true" src="' + p.image + '" alt="' + p.name + '" loading="lazy"></div>' +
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
  idx.push({
    kind: "Partner", title: "Durga Enterprises — ASSA ABLOY / ENOX Authorised Channel Partner",
    sub: "ENOX glass architectural hardware, door closers, floor springs, shower & sliding solutions · Durga@maaepl.com · Okhla, New Delhi",
    href: "durga-enterprises.html"
  });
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
    box.innerHTML = '<div class="sr-empty">Koi result nahi mila. Dobara try karein.</div>';
    return;
  }
  box.innerHTML = hits.map((x, i) =>
    '<button class="sr-item" data-i="' + i + '">' +
    (x.icon ? '<img class="sr-thumb" draggable="true" src="' + x.icon + '" alt="">'
            : '<span class="sr-ico">' + x.title.slice(0, 2).toUpperCase() + '</span>') +
    '<span class="sr-txt"><strong>' + x.title + '</strong><span>' + x.sub + '</span></span>' +
    '<span class="sr-kind">' + x.kind + '</span></button>'
  ).join("");
  box.querySelectorAll(".sr-item").forEach(btn => btn.addEventListener("click", () => {
    const hit = hits[Number(btn.dataset.i)];
    box.hidden = true;
    document.getElementById("siteSearch").value = "";
    if (hit.product) { openProduct(hit.product); return; }
    if (hit.href) { location.href = hit.href; return; }
    if (typeof hit.page === "number" && hit.page >= 0) catGoTo(hit.page);
    const el = hit.target && document.querySelector(hit.target);
    if (el) el.scrollIntoView({ behavior: "smooth" });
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

function imageFileName(src) {
  return (String(src).split("/").pop() || "product-image").replace(/\.(webp|jpe?g|png|gif)$/i, "") + ".png";
}
function triggerDownload(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function downloadImage(src) {
  if (!src) return;
  const a = document.createElement("a");
  a.href = new URL(src, location.href).href;
  a.download = String(src).split("/").pop() || "product-image";
  a.rel = "noopener";
  document.body.appendChild(a); a.click(); a.remove();
}
const imgBlobCache = new Map();
function pngBlobPromise(src) {
  if (imgBlobCache.has(src)) return imgBlobCache.get(src);
  const p = (async () => {
    const res = await fetch(new URL(src, location.href).href, { mode: "cors" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    let blob = await res.blob();
    if (blob.type !== "image/png") {
      const bmp = await createImageBitmap(blob);
      const cv = document.createElement("canvas");
      cv.width = bmp.width; cv.height = bmp.height;
      cv.getContext("2d").drawImage(bmp, 0, 0);
      blob = await new Promise(r => cv.toBlob(r, "image/png"));
      if (bmp.close) bmp.close();
    }
    return blob;
  })();
  p.catch(() => imgBlobCache.delete(src));
  imgBlobCache.set(src, p);
  return p;
}
async function copyImage(src) {
  if (!src) return;
  try {
    const blob = await pngBlobPromise(src);
    const name = imageFileName(src);
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      toast("Image copy ho gayi — ab kahin paste karein");
      return;
    }
    const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file] });
      return;
    }
    triggerDownload(blob, name);
    toast("Image download ho gayi");
  } catch (_) {
    downloadImage(src);
    toast("Image download ho gayi — ab share karein");
  }
}
document.addEventListener("click", e => {
  const cp = e.target.closest("[data-copy-img]");
  if (cp) { e.preventDefault(); copyImage(cp.dataset.copyImg); return; }
  const dl = e.target.closest("[data-download-img]");
  if (dl) { e.preventDefault(); downloadImage(dl.dataset.downloadImg); }
});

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
  const cp = document.getElementById("pmCopyImg");
  if (cp) cp.dataset.copyImg = p.i;
  const dl = document.getElementById("pmDownloadImg");
  if (dl) dl.dataset.downloadImg = p.i;
  pngBlobPromise(p.i).catch(() => {});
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
  const cp = document.getElementById("lbCopyImg");
  if (cp) cp.dataset.copyImg = src;
  const dl = document.getElementById("lbDownloadImg");
  if (dl) { dl.dataset.downloadImg = src; dl.href = new URL(src, location.href).href; }
  pngBlobPromise(src).catch(() => {});
  lightbox.hidden = false;
}

function setupInstallations() {
  const grid = document.getElementById("installGrid");
  if (!grid) return;
  grid.innerHTML = INSTALLATIONS.map((p, i) =>
    '<a href="' + p.image + '" target="_blank" rel="noopener" class="install-card" data-i="' + i + '" aria-label="' + p.title + '">' +
    '<img draggable="true" src="' + p.image + '" alt="' + p.title + '" loading="lazy">' +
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

let catIndex = 0;
let catTimer = null;
let catVisible = false;

function catPageMarkup(page, i) {
  if (page.image) {
    return '<article class="cat-page"><img draggable="true" src="' + page.image + '" alt="Catalogue page ' + (i + 1) + '" loading="lazy">' +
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
    (p.image ? '<img draggable="true" src="' + p.image + '" alt="">' : String(i + 1).padStart(2, "0")) + '</button>'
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

function setupEnox() {
  const toggle = document.getElementById("enoxToggle");
  const heading = document.getElementById("enoxHeading");
  const panel = document.getElementById("enoxPanel");
  if (!toggle || !panel) return;
  const setOpen = open => {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (heading) heading.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(panel.hidden));
  if (heading) {
    heading.setAttribute("role", "button");
    heading.setAttribute("tabindex", "0");
    heading.setAttribute("aria-expanded", "false");
    heading.setAttribute("aria-controls", "enoxPanel");
    heading.addEventListener("click", () => setOpen(panel.hidden));
    heading.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(panel.hidden); }
    });
  }
}

renderCategories();
renderFeatured();
renderApps("all");
setupCatalogue();
setupEvents();
setupEnox();
setupSearch();
setupInstallations();
setupProductModal();
