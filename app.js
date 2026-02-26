/* ══════════════════════════════════════════
   NEXUS STORE — app.js
   ══════════════════════════════════════════ */

"use strict";

// ══════════════════════════════════════
// GAME DATA
// ══════════════════════════════════════
const GAMES = [
  {
    id: 1, name: "Cyber Remnant", dev: "NexusDev Studios",
    price: 149, old: 299, disc: 50, genre: "aksiyon",
    emoji: "🤖", bg: "linear-gradient(135deg,#0a1a2e,#1a0a2e)",
    color: "#00d4ff", rating: 96, reviews: "12.4K",
    tags: ["Aksiyon", "Cyber-punk", "Açık Dünya"],
    platforms: ["PC", "PS5"],
    desc: "Distopik bir gelecekte insanlığın son umudu olarak yapay zeka ordularına karşı savaş. Devrimci combat sistemi ve sinematik hikaye anlatımı seni bekliyor.",
    year: 2024, badge: "sale"
  },
  {
    id: 2, name: "Dragon's Eclipse", dev: "MythForge Games",
    price: 269, old: null, disc: null, genre: "rpg",
    emoji: "🐉", bg: "linear-gradient(135deg,#1a0a08,#2e1a08)",
    color: "#ff6b35", rating: 94, reviews: "8.2K",
    tags: ["RPG", "Fantastik", "Çok Oyunculu"],
    platforms: ["PC", "XBOX"],
    desc: "Ejderhaların hükmettiği bir krallıkta destansı bir yolculuğa çık. 200 saatlik içerik ve derin karakter gelişim sistemi.",
    year: 2024, badge: "new"
  },
  {
    id: 3, name: "Tactical Zero", dev: "WarHive Interactive",
    price: 89, old: 189, disc: 53, genre: "strateji",
    emoji: "♟️", bg: "linear-gradient(135deg,#0a1a0a,#0a2a10)",
    color: "#00ff88", rating: 89, reviews: "5.7K",
    tags: ["Strateji", "Turn-Based", "Savaş"],
    platforms: ["PC"],
    desc: "Gerçek zamanlı strateji türünü yeniden tanımlayan devrim niteliğinde taktik oyun. Her hamle sonucu değiştirir.",
    year: 2023, badge: "sale"
  },
  {
    id: 4, name: "Void Protocol", dev: "DarkPixel Labs",
    price: 119, old: null, disc: null, genre: "korku",
    emoji: "👁️", bg: "linear-gradient(135deg,#0e0a14,#1a0a1a)",
    color: "#9d5cff", rating: 91, reviews: "9.1K",
    tags: ["Korku", "Psikolojik", "Atmosferik"],
    platforms: ["PC", "PS5", "XBOX"],
    desc: "Kendi zihninin labirentinde kaybolduğun psikolojik bir korku deneyimi. Gerçekle kurgunun sınırı yok.",
    year: 2024, badge: "hot"
  },
  {
    id: 5, name: "Speed Nexus 24", dev: "RaceCore Studios",
    price: 199, old: 249, disc: 20, genre: "spor",
    emoji: "🏎️", bg: "linear-gradient(135deg,#1a1a0a,#2a1a00)",
    color: "#ffd700", rating: 87, reviews: "3.4K",
    tags: ["Yarış", "Spor", "Online"],
    platforms: ["PC", "PS5", "XBOX"],
    desc: "Sinematik grafikleriyle dünyanın en gerçekçi yarış simülasyonu. 500+ araç, 80+ pist.",
    year: 2024, badge: null
  },
  {
    id: 6, name: "Starforge Alpha", dev: "CosmicByte Dev",
    price: 0, old: null, disc: null, genre: "simülasyon",
    emoji: "🚀", bg: "linear-gradient(135deg,#050a1a,#0a1428)",
    color: "#00d4ff", rating: 83, reviews: "21K",
    tags: ["Simülasyon", "Uzay", "Free-to-Play"],
    platforms: ["PC"],
    desc: "Uzayın sonsuzluğunda kendi medeniyetini kur. Ücretsiz oyna, istersen genişlet.",
    year: 2023, badge: null, free: true
  },
  {
    id: 7, name: "Shadow Realm", dev: "Phantom Works",
    price: 229, old: 459, disc: 50, genre: "rpg",
    emoji: "⚔️", bg: "linear-gradient(135deg,#1a1a1a,#0a0a1a)",
    color: "#9d5cff", rating: 93, reviews: "7.8K",
    tags: ["RPG", "Dark Fantasy", "Souls-Like"],
    platforms: ["PC", "PS5"],
    desc: "Ruhunu satan bir savaşçının acımasız dünyasında hayatta kalma mücadelesi. Her ölüm bir ders.",
    year: 2024, badge: "sale"
  },
  {
    id: 8, name: "City Builder X", dev: "MetroSim Labs",
    price: 149, old: null, disc: null, genre: "simülasyon",
    emoji: "🏙️", bg: "linear-gradient(135deg,#0a1428,#142840)",
    color: "#00d4ff", rating: 88, reviews: "15K",
    tags: ["Simülasyon", "Şehir", "Strateji"],
    platforms: ["PC"],
    desc: "Hayalindeki metropolü sıfırdan inşa et. Gerçekçi ekonomi ve trafik simülasyonu.",
    year: 2024, badge: "new"
  },
  {
    id: 9, name: "Ghost Protocol", dev: "ShadowNet Games",
    price: 179, old: 219, disc: 18, genre: "aksiyon",
    emoji: "👻", bg: "linear-gradient(135deg,#0a1a0e,#08140a)",
    color: "#00ff88", rating: 90, reviews: "6.3K",
    tags: ["Aksiyon", "Gizlilik", "Ajan"],
    platforms: ["PC", "PS5", "XBOX"],
    desc: "Dünyanın en tehlikeli ajanı olarak imkansız görevleri tamamla. AI destekli düşman davranışları.",
    year: 2023, badge: "sale"
  },
  {
    id: 10, name: "Mystic Siege", dev: "EnchantStudios",
    price: 259, old: null, disc: null, genre: "strateji",
    emoji: "🏰", bg: "linear-gradient(135deg,#1a0a08,#28100a)",
    color: "#ff6b35", rating: 85, reviews: "4.2K",
    tags: ["Strateji", "Ortaçağ", "Kale"],
    platforms: ["PC", "XBOX"],
    desc: "Ortaçağ kalelerini inşa et, ordu topla ve düşman krallıkları fethinde. Çoklu oyuncu desteği.",
    year: 2023, badge: null
  },
  {
    id: 11, name: "Neon Drifter", dev: "CityGlow Interactive",
    price: 99, old: 199, disc: 50, genre: "aksiyon",
    emoji: "🌃", bg: "linear-gradient(135deg,#1a001a,#001a2a)",
    color: "#ff6bd4", rating: 88, reviews: "10.5K",
    tags: ["Aksiyon", "Neon", "Roguelike"],
    platforms: ["PC", "PS5"],
    desc: "Neon ışıklı bir şehrin derinliklerinde hayatta kal. Her run yeni bir hikaye yazar.",
    year: 2024, badge: "sale"
  },
  {
    id: 12, name: "Arctic Survival", dev: "Frostbyte Games",
    price: 139, old: null, disc: null, genre: "simülasyon",
    emoji: "🏔️", bg: "linear-gradient(135deg,#0a1428,#081828)",
    color: "#88ccff", rating: 86, reviews: "3.9K",
    tags: ["Hayatta Kalma", "Keşif", "Crafting"],
    platforms: ["PC", "XBOX"],
    desc: "Buzul çölünde tek başına hayatta kalma mücadelesi. Gerçekçi hava durumu ve açlık sistemi.",
    year: 2024, badge: "new"
  },
];

const HERO_GAMES    = [GAMES[0], GAMES[1], GAMES[3], GAMES[6]];
const FEATURED_BIG  = GAMES[6];
const FEATURED_MINI = [GAMES[2], GAMES[4], GAMES[8]];

const CATEGORIES = [
  { label: "Aksiyon",     icon: "⚔️",  genre: "aksiyon",    count: "3 oyun",   color: "#00d4ff", bg: "#060d18" },
  { label: "RPG",         icon: "🧙",  genre: "rpg",        count: "2 oyun",   color: "#9d5cff", bg: "#0d0718" },
  { label: "Strateji",    icon: "♟️",  genre: "strateji",   count: "2 oyun",   color: "#00ff88", bg: "#060e08" },
  { label: "Korku",       icon: "👻",  genre: "korku",      count: "1 oyun",   color: "#ff3c5a", bg: "#130508" },
  { label: "Spor",        icon: "⚽",  genre: "spor",       count: "1 oyun",   color: "#ffd700", bg: "#141000" },
  { label: "Simülasyon",  icon: "🚀",  genre: "simülasyon", count: "3 oyun",   color: "#88ccff", bg: "#06101a" },
  { label: "Free-to-Play",icon: "🎁",  genre: "indirimli",  count: "5 oyun",   color: "#ff6b35", bg: "#140900" },
  { label: "Çok Oyunculu",icon: "🤝",  genre: "hepsi",      count: "8 oyun",   color: "#00ff88", bg: "#060e08" },
];

// ══════════════════════════════════════
// STATE
// ══════════════════════════════════════
let cart         = [];
let wishlist     = [];
let currentSlide = 0;
let slideTimer   = null;
let activeFilter = "hepsi";
let activeSort   = "default";
let displayedGames = [...GAMES];
let isGridView   = true;
let toastTimer   = null;
let walletBalance = 1250;

// ══════════════════════════════════════
// UTILS
// ══════════════════════════════════════
function hexToRgb(hex) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r
    ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}`
    : "0,212,255";
}

function ratingColor(r) {
  if (r >= 90) return "#00ff88";
  if (r >= 75) return "#ffd700";
  return "#ff3c5a";
}

function platIcon(p) {
  return p === "PC" ? "💻" : p === "PS5" ? "🎮" : "🟩";
}

function fmtPrice(g) {
  return g.free ? "ÜCRETSİZ" : g.price + "₺";
}

// ══════════════════════════════════════
// CUSTOM CURSOR
// ══════════════════════════════════════
function initCursor() {
  const cursor = document.getElementById("cursor");
  const ring   = document.getElementById("cursorRing");
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener("mousemove", e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + "px";
    cursor.style.top  = my + "px";
  });

  (function animRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + "px";
    ring.style.top  = ry + "px";
    requestAnimationFrame(animRing);
  })();

  document.addEventListener("mouseover", e => {
    const el = e.target.closest("button, a, [data-clickable]");
    cursor.classList.toggle("hover", !!el);
    ring.classList.toggle("hover", !!el);
  });
}

// ══════════════════════════════════════
// NAVBAR
// ══════════════════════════════════════
function initNavbar() {
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 80);
  });

  document.querySelectorAll(".nav-btn[data-section]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const sec = btn.dataset.section;
      if (sec === "store") document.getElementById("heroSection").scrollIntoView({ behavior: "smooth" });
      if (sec === "library") showToast("📚", "Kütüphane", "Satın aldığın oyunlar burada görünür.");
      if (sec === "community") showToast("👥", "Topluluk", "Forum ve etkinlikler yakında!");
    });
  });

  // Search
  document.getElementById("searchInput").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) { applyFilters(); return; }
    const res = GAMES.filter(g =>
      g.name.toLowerCase().includes(q) ||
      g.tags.some(t => t.toLowerCase().includes(q)) ||
      g.dev.toLowerCase().includes(q)
    );
    displayedGames = res;
    renderGameGrid(res);
  });
}

// ══════════════════════════════════════
// HERO CAROUSEL
// ══════════════════════════════════════
function buildHero() {
  const container   = document.getElementById("heroSlides");
  const indicators  = document.getElementById("heroIndicators");
  container.innerHTML  = "";
  indicators.innerHTML = "";

  HERO_GAMES.forEach((g, i) => {
    const inWish = wishlist.includes(g.id);
    const slide  = document.createElement("div");
    slide.className = "hero-slide" + (i === 0 ? " active" : "");
    slide.innerHTML = `
      <div class="slide-bg">
        <div style="position:absolute;inset:0;background:${g.bg}"></div>
        <div class="slide-bg-inner">${g.emoji}</div>
        <div class="slide-radial" style="background:radial-gradient(ellipse at 72% 50%,rgba(${hexToRgb(g.color)},0.08),transparent 60%)"></div>
      </div>
      <div class="slide-overlay"></div>
      <div class="slide-content">
        <div class="slide-eyebrow">Öne Çıkan Oyun</div>
        <div class="slide-genre-tags">
          ${g.tags.map(t => `<span class="genre-tag" style="color:${g.color};border-color:${g.color}44;background:${g.color}14">${t}</span>`).join("")}
        </div>
        <h1 class="slide-title">${g.name}</h1>
        <p class="slide-desc">${g.desc}</p>
        <div class="slide-meta">
          <span class="meta-rating">⭐ ${g.rating}% <span class="meta-reviews">(${g.reviews})</span></span>
          <span class="meta-sep"></span>
          <span style="color:var(--muted);font-size:0.75rem">📅 ${g.year}</span>
          <span class="meta-sep"></span>
          <span style="color:var(--muted);font-size:0.73rem">${g.dev}</span>
        </div>
        <div class="slide-actions">
          <button class="btn-buy" data-id="${g.id}" data-action="buy">
            🛒 Sepete Ekle
            <span class="btn-price">${fmtPrice(g)}</span>
          </button>
          <button class="btn-ghost ${inWish ? "wishlisted" : ""}" data-id="${g.id}" data-action="wish" id="hw${g.id}">
            ${inWish ? "❤️ Favoride" : "🤍 İstek Listesi"}
          </button>
          <button class="btn-ghost" data-id="${g.id}" data-action="detail">ℹ️ Detay</button>
        </div>
      </div>
      ${g.disc ? `
      <div class="slide-price-badge">
        <span class="badge-old">${g.old}₺</span>
        ${g.price}₺
        <span class="badge-pct">-%${g.disc}</span>
      </div>` : ""}
    `;
    container.appendChild(slide);

    // Indicator dot
    const dot = document.createElement("div");
    dot.className = "indicator" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goToSlide(i));
    indicators.appendChild(dot);
  });

  // Hero action delegation
  container.addEventListener("click", e => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id     = parseInt(btn.dataset.id);
    const action = btn.dataset.action;
    if (action === "buy")    addToCart(id);
    if (action === "wish")   toggleWishlist(id);
    if (action === "detail") openModal(id);
  });

  // Nav buttons
  document.getElementById("prevBtn").addEventListener("click", prevSlide);
  document.getElementById("nextBtn").addEventListener("click", nextSlide);

  startSlideAuto();
}

function goToSlide(n) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots   = document.querySelectorAll(".indicator");
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = ((n % HERO_GAMES.length) + HERO_GAMES.length) % HERO_GAMES.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}
function nextSlide()  { clearTimeout(slideTimer); goToSlide(currentSlide + 1); startSlideAuto(); }
function prevSlide()  { clearTimeout(slideTimer); goToSlide(currentSlide - 1); startSlideAuto(); }
function startSlideAuto() { slideTimer = setTimeout(() => { goToSlide(currentSlide + 1); startSlideAuto(); }, 5200); }

// ══════════════════════════════════════
// TICKER
// ══════════════════════════════════════
function buildTicker() {
  const items = [
    { text: "Cyber Remnant — %50 İndirim!", sale: true },
    { text: "Dragon's Eclipse — Yeni çıktı", sale: false },
    { text: "Shadow Realm — %50 indirim", sale: true },
    { text: "Ghost Protocol — Yeni güncelleme", sale: false },
    { text: "Starforge Alpha — Ücretsiz genişleme", sale: false },
    { text: "Tactical Zero — Son 24 saat!", sale: true },
    { text: "Void Protocol — Çok satılanlar arasında", sale: false },
    { text: "Neon Drifter — %50 İndirim!", sale: true },
  ];

  const doubled = [...items, ...items];
  const track = document.getElementById("tickerTrack");
  track.innerHTML = doubled
    .map(it => `
      <div class="ticker-item">
        <span class="ticker-dot"></span>
        <span>${it.text.replace(/(%[\d]+ İndirim!?)/g, '<span class="ticker-sale">$1</span>')}</span>
      </div>`)
    .join("");
}

// ══════════════════════════════════════
// CATEGORY STRIP
// ══════════════════════════════════════
function buildCategoryStrip() {
  const strip = document.getElementById("catStrip");
  strip.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card" style="background:${c.bg};border-color:${c.color}22" data-genre="${c.genre}" data-clickable>
      <div class="cat-glow" style="background:radial-gradient(circle,${c.color}18,transparent)"></div>
      <div class="cat-card-icon">${c.icon}</div>
      <div class="cat-card-name" style="color:${c.color}">${c.label}</div>
      <div class="cat-card-count">${c.count}</div>
    </div>
  `).join("");

  strip.addEventListener("click", e => {
    const card = e.target.closest(".cat-card");
    if (!card) return;
    const genre = card.dataset.genre;
    // Activate corresponding filter chip
    const chip = document.querySelector(`.filter-chip[data-genre="${genre}"]`);
    if (chip) { chip.click(); }
    document.getElementById("store").scrollIntoView({ behavior: "smooth" });
  });
}

// ══════════════════════════════════════
// FEATURED SECTION
// ══════════════════════════════════════
function buildFeatured() {
  const g   = FEATURED_BIG;
  const row = document.getElementById("featuredRow");

  row.innerHTML = `
    <div class="featured-big" data-clickable>
      <div class="featured-big-bg" style="background:${g.bg}">
        <div class="featured-big-emoji">${g.emoji}</div>
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 25% 55%,rgba(${hexToRgb(g.color)},0.07),transparent 65%)"></div>
      </div>
      <div class="featured-big-overlay"></div>
      <div class="featured-big-content">
        <div class="slide-genre-tags" style="margin-bottom:10px">
          ${g.tags.map(t => `<span class="genre-tag" style="color:${g.color};border-color:${g.color}44;background:${g.color}14;font-size:0.58rem">${t}</span>`).join("")}
        </div>
        <div class="featured-big-title">${g.name}</div>
        <div class="featured-big-meta">
          <span>⭐ ${g.rating}%</span><span>·</span>
          <span>${g.dev}</span><span>·</span>
          <span>📅 ${g.year}</span>
        </div>
        <div class="featured-big-actions">
          <button class="btn-buy" style="font-size:0.78rem;padding:11px 22px" data-id="${g.id}" data-action="buy">
            🛒 ${g.price}₺
            ${g.old ? `<span class="btn-price" style="text-decoration:line-through">${g.old}₺</span>` : ""}
          </button>
          ${g.disc ? `<span style="background:var(--green);color:var(--bg);font-family:'Rajdhani',sans-serif;font-weight:700;font-size:0.8rem;padding:9px 13px;border-radius:4px">-${g.disc}%</span>` : ""}
        </div>
      </div>
    </div>
    <div class="featured-mini-list">
      ${FEATURED_MINI.map(p => `
        <div class="featured-mini" data-id="${p.id}" data-clickable>
          <div class="mini-thumb" style="background:${p.bg}">${p.emoji}</div>
          <div style="flex:1;min-width:0">
            <div class="mini-name">${p.name}</div>
            <div class="mini-sub">${p.tags[0]}</div>
            <button class="mini-add-btn" data-id="${p.id}" data-action="buy">+ Sepete Ekle</button>
          </div>
          <div class="mini-price" style="color:${p.color}">
            ${p.price}₺
            ${p.old ? `<div style="font-size:0.62rem;color:var(--muted);text-decoration:line-through;font-weight:400">${p.old}₺</div>` : ""}
          </div>
        </div>`).join("")}
    </div>
  `;

  row.addEventListener("click", e => {
    const btn = e.target.closest("[data-action]");
    if (btn) { e.stopPropagation(); addToCart(parseInt(btn.dataset.id)); return; }
    const mini = e.target.closest(".featured-mini");
    if (mini) openModal(parseInt(mini.dataset.id));
    const big = e.target.closest(".featured-big");
    if (big) openModal(g.id);
  });
}

// ══════════════════════════════════════
// OFFERS BANNER
// ══════════════════════════════════════
function buildOffers() {
  // Emoji wall
  document.getElementById("emojiWall").innerHTML =
    GAMES.slice(0, 8).map(g => `<span>${g.emoji}</span>`).join("");

  // Countdown
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const end  = new Date();
  end.setHours(23, 59, 59, 0);
  let diff = end - new Date();
  if (diff < 0) diff += 86400000;
  const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  document.getElementById("countdown").innerHTML = `
    <div class="count-block"><span class="count-num">${h}</span><span class="count-label">Saat</span></div>
    <span class="count-sep">:</span>
    <div class="count-block"><span class="count-num">${m}</span><span class="count-label">Dakika</span></div>
    <span class="count-sep">:</span>
    <div class="count-block"><span class="count-num">${s}</span><span class="count-label">Saniye</span></div>
  `;
}

// ══════════════════════════════════════
// FILTER & SORT
// ══════════════════════════════════════
function initFilterBar() {
  document.getElementById("filterBar").addEventListener("click", e => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.genre;
    applyFilters();
  });

  document.getElementById("sortSelect").addEventListener("change", e => {
    activeSort = e.target.value;
    applyFilters();
  });

  document.getElementById("gridViewBtn").addEventListener("click", () => {
    isGridView = true;
    document.getElementById("gridViewBtn").classList.add("active");
    document.getElementById("listViewBtn").classList.remove("active");
    document.getElementById("gameGrid").classList.remove("list-view");
  });

  document.getElementById("listViewBtn").addEventListener("click", () => {
    isGridView = false;
    document.getElementById("listViewBtn").classList.add("active");
    document.getElementById("gridViewBtn").classList.remove("active");
    document.getElementById("gameGrid").classList.add("list-view");
  });
}

function applyFilters() {
  let result = activeFilter === "hepsi"
    ? [...GAMES]
    : activeFilter === "indirimli"
    ? GAMES.filter(g => g.disc)
    : GAMES.filter(g => g.genre === activeFilter);

  switch (activeSort) {
    case "price-asc":  result.sort((a, b) => a.price - b.price); break;
    case "price-desc": result.sort((a, b) => b.price - a.price); break;
    case "rating":     result.sort((a, b) => b.rating - a.rating); break;
    case "new":        result.sort((a, b) => b.year - a.year); break;
  }

  displayedGames = result;
  renderGameGrid(result);
}

// ══════════════════════════════════════
// GAME GRID RENDER
// ══════════════════════════════════════
function renderGameGrid(games) {
  const grid = document.getElementById("gameGrid");

  if (!games.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--muted);font-size:0.9rem">
      Aradığınız kriterlere uygun oyun bulunamadı.
    </div>`;
    return;
  }

  grid.innerHTML = games.map((g, i) => {
    const inCart = cart.some(c => c.id === g.id);
    const inWish = wishlist.includes(g.id);
    const rc     = ratingColor(g.rating);
    let badgeHTML = "";
    if (g.badge === "sale") badgeHTML = `<span class="card-badge badge-sale">-${g.disc}%</span>`;
    else if (g.badge === "new") badgeHTML = `<span class="card-badge badge-new">YENİ</span>`;
    else if (g.badge === "hot") badgeHTML = `<span class="card-badge badge-hot">🔥 HOT</span>`;
    else if (g.free)            badgeHTML = `<span class="card-badge badge-free">ÜCRETSİZ</span>`;

    return `
    <div class="game-card" data-id="${g.id}" style="animation-delay:${Math.min(i, 8) * 0.055}s" data-clickable>
      <div class="card-img">
        <div class="card-bg" style="background:${g.bg}">
          <div class="card-bg-ghost">${g.emoji}</div>
        </div>
        <div class="card-emoji">${g.emoji}</div>
        ${badgeHTML}
        <button class="card-wish ${inWish ? "active" : ""}" data-id="${g.id}" data-action="wish">
          ${inWish ? "❤️" : "🤍"}
        </button>
        <div class="card-platforms">
          ${g.platforms.map(p => `<span class="plat">${platIcon(p)}</span>`).join("")}
        </div>
      </div>
      <div class="card-body">
        <div class="card-genres">
          ${g.tags.slice(0, 2).map(t => `<span class="card-genre">${t}</span>`).join("")}
        </div>
        <div class="card-name">${g.name}</div>
        <div class="card-dev">${g.dev} · ${g.year}</div>
        <div class="card-rating">
          <div class="rating-bar">
            <div class="rating-fill" style="width:${g.rating}%;background:${rc}"></div>
          </div>
          <span class="rating-text" style="color:${rc}">${g.rating}%</span>
        </div>
        <div class="card-bottom">
          <div class="card-price-wrap">
            <span class="card-price ${g.free ? "free-price" : ""}">${fmtPrice(g)}</span>
            ${g.old ? `<span class="card-old-price">${g.old}₺</span>` : ""}
          </div>
          <button class="card-add ${inCart ? "owned" : ""}" data-id="${g.id}" data-action="buy" title="${inCart ? "Sepette" : "Sepete Ekle"}">
            ${inCart ? "✓" : "+"}
          </button>
        </div>
      </div>
    </div>`;
  }).join("");

  // Event delegation
  grid.addEventListener("click", handleGridClick, { once: true });
  function handleGridClick(e) {
    const btn  = e.target.closest("[data-action]");
    const card = e.target.closest(".game-card");

    if (btn) {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      if (btn.dataset.action === "buy")  addToCart(id);
      if (btn.dataset.action === "wish") toggleWishlist(id);
    } else if (card) {
      openModal(parseInt(card.dataset.id));
    }

    // Re-attach listener
    grid.addEventListener("click", handleGridClick, { once: true });
  }

  // Intersection Observer
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) en.target.style.animationPlayState = "running";
    });
  }, { threshold: 0.05 });

  grid.querySelectorAll(".game-card").forEach(el => {
    el.style.animationPlayState = "paused";
    io.observe(el);
  });
}

// ══════════════════════════════════════
// CART
// ══════════════════════════════════════
function addToCart(id) {
  const g = GAMES.find(x => x.id === id);
  if (!g) return;
  if (cart.some(c => c.id === id)) {
    showToast("ℹ️", "Zaten Sepette", g.name + " zaten sepetinde!");
    return;
  }
  cart.push({ ...g });
  updateCartUI();
  renderGameGrid(displayedGames);
  showToast("🛒", g.name + " eklendi!", `${fmtPrice(g)} · Sepette ${cart.length} oyun`);
}

function removeFromCart(id) {
  const g = GAMES.find(x => x.id === id);
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
  renderGameGrid(displayedGames);
  if (g) showToast("🗑️", "Kaldırıldı", g.name);
}

function clearCart() {
  if (!cart.length) return;
  cart = [];
  updateCartUI();
  renderGameGrid(displayedGames);
  showToast("🗑️", "Sepet Temizlendi", "Tüm oyunlar kaldırıldı.");
}

function updateCartUI() {
  const badge = document.getElementById("cartBadge");
  badge.textContent = cart.length;
  badge.style.background = cart.length > 0 ? "var(--cyan)" : "var(--muted)";

  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFoot");

  if (!cart.length) {
    body.innerHTML = `
      <div class="cart-empty-state">
        <span class="cart-empty-icon">🎮</span>
        <p>Sepetiniz boş.<br>Harika oyunlar sizi bekliyor!</p>
      </div>`;
    foot.style.display = "none";
    return;
  }

  foot.style.display = "block";

  let total = 0, original = 0, savings = 0;
  cart.forEach(c => {
    total    += c.price;
    original += c.old || c.price;
    savings  += c.old ? (c.old - c.price) : 0;
  });

  document.getElementById("cCount").textContent    = cart.length + " oyun";
  document.getElementById("cOriginal").textContent = original + "₺";
  document.getElementById("cSavings").textContent  = savings > 0 ? "-" + savings + "₺" : "—";
  document.getElementById("cTotal").textContent    = total + "₺";

  body.innerHTML = cart.map(c => `
    <div class="c-item">
      <div class="c-img" style="background:${c.bg}">${c.emoji}</div>
      <div class="c-info">
        <div class="c-genre">${c.tags[0]}</div>
        <div class="c-name">${c.name}</div>
        <div class="c-price-row">
          <span class="c-price">${fmtPrice(c)}</span>
          <button class="c-remove" data-id="${c.id}">Kaldır</button>
        </div>
      </div>
    </div>`).join("");

  // Remove buttons
  body.querySelectorAll(".c-remove").forEach(btn => {
    btn.addEventListener("click", () => removeFromCart(parseInt(btn.dataset.id)));
  });
}

function openCart() {
  document.getElementById("cartSide").classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cartSide").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function checkout() {
  if (!cart.length) return;
  const total = cart.reduce((s, c) => s + c.price, 0);
  walletBalance = Math.max(0, walletBalance - total);
  document.getElementById("walletAmt").textContent =
    "₺" + walletBalance.toLocaleString("tr-TR", { minimumFractionDigits: 2 });
  cart = [];
  updateCartUI();
  closeCart();
  showToast("🎉", "Satın Alma Başarılı!", total + "₺ ödendi. Oyunlar kütüphanende!");
}

// ══════════════════════════════════════
// WISHLIST
// ══════════════════════════════════════
function toggleWishlist(id) {
  const g = GAMES.find(x => x.id === id);
  if (!g) return;

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    showToast("🤍", "Favorilerden Kaldırıldı", g.name);
  } else {
    wishlist.push(id);
    showToast("❤️", "Favorilere Eklendi!", g.name);
  }

  const inWish = wishlist.includes(id);

  // Update hero slide button
  const hw = document.getElementById("hw" + id);
  if (hw) {
    hw.classList.toggle("wishlisted", inWish);
    hw.textContent = inWish ? "❤️ Favoride" : "🤍 İstek Listesi";
  }

  // Update card wish buttons
  document.querySelectorAll(`.card-wish[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle("active", inWish);
    btn.textContent = inWish ? "❤️" : "🤍";
  });

  // Update modal wish button if open
  const mBtn = document.querySelector(`#gameModal .btn-ghost[data-id="${id}"][data-action="wish"]`);
  if (mBtn) {
    mBtn.classList.toggle("wishlisted", inWish);
    mBtn.textContent = inWish ? "❤️ Favoride" : "🤍 İstek Listesi";
  }
}

// ══════════════════════════════════════
// MODAL
// ══════════════════════════════════════
function openModal(id) {
  const g     = GAMES.find(x => x.id === id);
  if (!g) return;
  const inCart = cart.some(c => c.id === id);
  const inWish = wishlist.includes(id);
  const rc     = ratingColor(g.rating);

  const modal = document.getElementById("gameModal");
  modal.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-bg" style="background:${g.bg}">
        <div class="modal-hero-ghost">${g.emoji}</div>
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(${hexToRgb(g.color)},0.1),transparent 60%)"></div>
      </div>
      <div class="modal-hero-overlay"></div>
      <div class="modal-hero-emoji">${g.emoji}</div>
      <button class="modal-close" id="modalCloseBtn">✕</button>
    </div>
    <div class="modal-body">
      <div class="modal-top">
        <div>
          <div class="modal-title">${g.name}</div>
          <div class="modal-dev">${g.dev} · ${g.year}</div>
        </div>
        <div class="modal-price-block">
          <div class="modal-price" style="color:${g.color}">${fmtPrice(g)}</div>
          ${g.old ? `<div class="modal-old">${g.old}₺</div>` : ""}
        </div>
      </div>
      <div class="modal-tags">
        ${g.tags.map(t => `<span class="modal-tag" style="color:${g.color};border-color:${g.color}44;background:${g.color}14">${t}</span>`).join("")}
        ${g.platforms.map(p => `<span class="modal-tag" style="color:var(--muted);border-color:var(--border)">${platIcon(p)} ${p}</span>`).join("")}
      </div>
      <p class="modal-desc">${g.desc} Oyun dünyasına adım atmaya hazır mısın? Her bölüm yeni sürprizler içeriyor.</p>
      <div class="modal-stats">
        <div class="stat-box">
          <div class="stat-val" style="color:${rc}">${g.rating}%</div>
          <div class="stat-lbl">Olumlu Yorum</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" style="color:var(--cyan)">${g.reviews}</div>
          <div class="stat-lbl">Değerlendirme</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" style="color:var(--gold)">${g.platforms.length}</div>
          <div class="stat-lbl">Platform</div>
        </div>
      </div>
      <div class="modal-actions">
        ${inCart
          ? `<button class="btn-buy" style="background:var(--green);box-shadow:0 0 20px rgba(0,255,136,0.3)" id="modalCartBtn">✓ Sepette → Kasaya Git</button>`
          : `<button class="btn-buy" id="modalCartBtn" data-id="${g.id}" data-action="buy">🛒 ${g.free ? "Ücretsiz Edin" : g.price + "₺ · Sepete Ekle"}</button>`
        }
        <button class="btn-ghost ${inWish ? "wishlisted" : ""}" data-id="${g.id}" data-action="wish">
          ${inWish ? "❤️ Favoride" : "🤍 İstek Listesi"}
        </button>
      </div>
    </div>
  `;

  // Modal events
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);

  const cartBtn = document.getElementById("modalCartBtn");
  cartBtn.addEventListener("click", () => {
    if (inCart) { closeModal(); openCart(); }
    else { addToCart(id); closeModal(); }
  });

  modal.querySelectorAll("[data-action='wish']").forEach(btn => {
    btn.addEventListener("click", () => toggleWishlist(id));
  });

  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ══════════════════════════════════════
// TOAST
// ══════════════════════════════════════
function showToast(icon, title, sub) {
  document.getElementById("toastIcon").textContent  = icon;
  document.getElementById("toastTitle").textContent = title;
  document.getElementById("toastSub").textContent   = sub;
  const t = document.getElementById("toast");
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

// ══════════════════════════════════════
// CART SIDEBAR EVENTS
// ══════════════════════════════════════
function initCartEvents() {
  document.getElementById("cartBtn").addEventListener("click", openCart);
  document.getElementById("overlay").addEventListener("click", closeCart);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
  document.getElementById("clearCartBtn").addEventListener("click", clearCart);
  document.getElementById("checkoutBtn").addEventListener("click", checkout);
  document.getElementById("contBtn").addEventListener("click", closeCart);
  document.getElementById("modalOverlay").addEventListener("click", e => {
    if (e.target === document.getElementById("modalOverlay")) closeModal();
  });
}

// ══════════════════════════════════════
// INIT
// ══════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initNavbar();
  initCartEvents();
  initFilterBar();

  buildHero();
  buildTicker();
  buildCategoryStrip();
  buildFeatured();
  buildOffers();
  renderGameGrid(GAMES);
  updateCartUI();
});
