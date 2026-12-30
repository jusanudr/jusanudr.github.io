// Draws the shop page and the product pages from products.js.

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const money = n => "$" + n.toFixed(2);

// The sale is on until the end of SALE.ends (the visitor's own day).
function saleOn() {
  return SALE.percent > 0 && new Date() <= new Date(SALE.ends + "T23:59:59");
}

function onSale(p) {
  return saleOn() && !(SALE.skip || []).includes(p.id);
}

function salePrice(p) {
  return Math.round(p.price * (100 - SALE.percent)) / 100;
}

function priceText(p) {
  if (!p.price) return '<span class="soon">Coming soon</span>';
  if (!onSale(p)) return money(p.price);
  return `<s class="was">${money(p.price)}</s> <span class="now">${money(salePrice(p))}</span>`;
}

function saleBanner() {
  if (!saleOn()) return "";
  const end = new Date(SALE.ends + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric" });
  return `<div class="sale">${esc(SALE.name)}: <b>${SALE.percent}% off</b> until ${esc(end)}</div>`;
}

// Everything a product page can show, in order: pictures, 3D view, wear looks, video.
function mediaList(p) {
  const img = `assets/img/${p.id}`;
  const list = [{ kind: "img", label: "Picture", src: `${img}.jpg`, thumb: `${img}.jpg` }];
  if (p.view === "3d") list.push({ kind: "3d", label: "3D view", src: `assets/3d/${p.id}.glb`, thumb: `${img}.jpg`, tag: "3D" });
  if (p.looks) {
    list.push({ kind: "img", label: "Hard-working", src: `${img}-working.jpg`, thumb: `${img}-working.jpg` });
    list.push({ kind: "img", label: "Old and rusty", src: `${img}-rusty.jpg`, thumb: `${img}-rusty.jpg` });
  }
  if (p.video) list.push({ kind: "video", label: "Video", src: `assets/video/${p.id}.mp4`, thumb: `${img}.jpg`, tag: "▶" });
  return list;
}

function showMedia(m, p) {
  if (m.kind === "3d") {
    return `<model-viewer src="${esc(m.src)}" alt="3D view of ${esc(p.name)}" camera-controls touch-action="pan-y"
      auto-rotate rotation-per-second="20deg" shadow-intensity="0.8" exposure="1.05" environment-image="neutral"></model-viewer>`;
  }
  if (m.kind === "video") {
    return `<video src="${esc(m.src)}" controls autoplay muted loop playsinline></video>`;
  }
  return `<img src="${esc(m.src)}" alt="${esc(p.name)}: ${esc(m.label)}">`;
}

const HINTS = {
  "3d": "Drag to turn it, scroll or pinch to zoom. This preview is a lighter copy of the model.",
  video: "Shown in a game-style scene.",
};

function showShop() {
  const grid = document.getElementById("grid");
  const filters = document.getElementById("filters");
  const cats = [["all", "All"]].concat(Object.entries(CATEGORIES));
  document.getElementById("banner").innerHTML = saleBanner();
  let current = new URLSearchParams(location.search).get("cat") || "all";

  function draw() {
    filters.innerHTML = cats.map(([key, label]) =>
      `<button data-cat="${key}" class="${key === current ? "on" : ""}">${esc(label)}</button>`).join("");
    const list = PRODUCTS.filter(p => current === "all" || p.cat === current);
    grid.innerHTML = list.map(p => `
      <a class="card" href="item.html?id=${encodeURIComponent(p.id)}">
        <div class="thumb">
          <img src="assets/img/${esc(p.id)}.jpg" alt="${esc(p.name)}" loading="lazy">
          ${p.view === "3d" ? '<span class="badge3d">3D</span>' : ""}
        </div>
        <div class="info">
          <h3>${esc(p.name)}</h3>
          <div class="cat">${esc(CATEGORIES[p.cat])}</div>
          <div class="price">${priceText(p)}</div>
        </div>
      </a>`).join("");
  }

  filters.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    current = b.dataset.cat;
    history.replaceState(null, "", current === "all" ? "index.html" : `index.html?cat=${current}`);
    draw();
  });
  draw();
}

function showItem() {
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id);
  const box = document.getElementById("item");
  if (!p) {
    box.innerHTML = "<p>Sorry, that model wasn't found.</p>";
    return;
  }
  document.title = `${p.name} | Jusanudr Designs`;
  const list = items => items.map(t => `<li>${esc(t)}</li>`).join("");
  const media = mediaList(p);
  const parts = p.includes.map(i => PRODUCTS.find(x => x.id === i));
  const worth = parts.reduce((sum, x) => sum + x.price, 0);
  const included = !parts.length ? "" : `
        <h2>What's included (${parts.length} models)</h2>
        <div class="included">${parts.map(x => `
          <a href="item.html?id=${encodeURIComponent(x.id)}">
            <img src="assets/img/${esc(x.id)}.jpg" alt="" loading="lazy"><span>${esc(x.name)}</span>
          </a>`).join("")}</div>
        <p class="note">Worth ${money(worth)} bought one by one: you save ${money(worth - p.price)}${onSale(p) ? " before the sale" : ""}.</p>`;
  const buy = p.buy
    ? `<a class="buy" href="${esc(p.buy)}" target="_blank" rel="noopener">Buy now</a>`
    : `<span class="buy off">Coming soon</span>`;
  const gallery = media.length < 2 ? "" : `<div class="gallery">${media.map((m, i) => `
      <button data-i="${i}" title="${esc(m.label)}">
        <span class="t" style="background-image:url('${esc(m.thumb)}')">${m.tag ? `<b>${esc(m.tag)}</b>` : ""}</span>
        ${esc(m.label)}
      </button>`).join("")}</div>`;

  box.innerHTML = saleBanner() + `
    <div class="product">
      <div>
        <div class="viewer" id="viewer"></div>
        <div class="hint" id="hint"></div>
        ${gallery}
      </div>
      <div>
        <h1>${esc(p.name)}</h1>
        <div class="cat">${esc(CATEGORIES[p.cat])}</div>
        <p class="blurb">${esc(p.blurb)}</p>
        ${included}
        ${p.details.length ? `<h2>Features</h2><ul>${list(p.details)}</ul>` : ""}
        <h2>What you get</h2><ul>${list(p.files)}</ul>
        <div class="big-price">${priceText(p)}</div>
        ${onSale(p) ? `<div class="note">${esc(SALE.name)} price, ${SALE.percent}% off</div>` : ""}
        ${buy}
        <div class="note">Secure checkout and instant download through our store partner.</div>
      </div>
    </div>`;

  function pick(i) {
    document.getElementById("viewer").innerHTML = showMedia(media[i], p);
    document.getElementById("hint").textContent = HINTS[media[i].kind] || "";
    box.querySelectorAll(".gallery button").forEach(b => b.classList.toggle("on", +b.dataset.i === i));
  }
  box.addEventListener("click", e => {
    const b = e.target.closest(".gallery button");
    if (b) pick(+b.dataset.i);
  });
  pick(0);
}
