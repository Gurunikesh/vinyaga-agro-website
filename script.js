let activeFilter = "All";

const catColors = {
  Seeds:      { bg: "#e8f5e9", border: "#2e8b3a", badge: "#1a5c2a", icon: "🌱" },
  Pesticide:  { bg: "#fdecea", border: "#c0392b", badge: "#8b0000", icon: "🛡️" },
  Fertilizer: { bg: "#e8f0fb", border: "#2471a3", badge: "#1a3a6b", icon: "💧" },
};

// ── Set badge counts ─────────────────────────────────────────────────────────
function setBadges() {
  const counts = { All: products.length, Seeds: 0, Pesticide: 0, Fertilizer: 0 };
  products.forEach(p => counts[p.category]++);
  Object.keys(counts).forEach(k => {
    const el = document.getElementById("badge-" + k);
    if (el) el.textContent = counts[k];
  });
  const totalEl = document.getElementById("total-count");
  if (totalEl) totalEl.textContent = products.length;
}

// ── Render cards ─────────────────────────────────────────────────────────────
function renderProducts(list) {
  const container = document.getElementById("product-container");
  const noResults = document.getElementById("no-results");
  const resultsCount = document.getElementById("results-count");

  container.innerHTML = "";

  if (list.length === 0) {
    noResults.style.display = "block";
    resultsCount.textContent = "";
    return;
  }

  noResults.style.display = "none";
  resultsCount.textContent = `Showing ${list.length} product${list.length !== 1 ? "s" : ""}`;

  list.forEach((p, idx) => {
    const c = catColors[p.category] || catColors.Seeds;
    const origIndex = products.indexOf(p);
    const card = document.createElement("div");
    card.className = "card";
    card.style.setProperty("--card-border", c.border);
    card.style.setProperty("--card-bg", c.bg);
    card.style.animationDelay = (idx * 0.04) + "s";
    card.innerHTML = `
      <div class="card-name-banner" style="background:${c.bg}; border-bottom: 2px solid ${c.border};">
        <span class="card-banner-icon">${c.icon}</span>
        <h3 class="card-banner-name">${p.name}</h3>
      </div>
      <div class="card-body">
        <p class="card-company">${p.company}</p>
        <span class="card-badge-inline" style="background:${c.badge}">${c.icon} ${p.category}</span>
        <p class="card-sub">${p.subcategory || ""}</p>
        <p class="card-details">${p.details}</p>
        <div class="card-footer">
          <span class="card-pack">📦 ${p.packSize}</span>
          <button class="card-btn" style="background:${c.badge}" onclick="showDetails(${origIndex})">View Details</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// ── Filter + search ──────────────────────────────────────────────────────────
function applyFilters() {
  const query = document.getElementById("search").value.toLowerCase().trim();
  let filtered = products;

  if (activeFilter !== "All") {
    filtered = filtered.filter(p => p.category === activeFilter);
  }

  if (query) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.company.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      (p.subcategory || "").toLowerCase().includes(query) ||
      p.details.toLowerCase().includes(query) ||
      p.crop.name.toLowerCase().includes(query)
    );
  }

  renderProducts(filtered);
}

function setFilter(btn, filter) {
  activeFilter = filter;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  applyFilters();
}

// ── Modal ────────────────────────────────────────────────────────────────────
function showDetails(index) {
  const p = products[index];
  const c = catColors[p.category] || catColors.Seeds;

  document.getElementById("modal-title").textContent = p.name;
  document.getElementById("modal-company").textContent = "🏢 " + p.company;
  document.getElementById("modal-pack").textContent = p.packSize;
  document.getElementById("modal-season").textContent = p.season;
  document.getElementById("modal-sub").textContent = p.subcategory || p.category;
  document.getElementById("modal-crop").textContent = p.crop.name;
  document.getElementById("modal-details").textContent = p.details;
  document.getElementById("modal-tips").textContent = "💡 " + p.crop.tips;

  const badge = document.getElementById("modal-badge");
  badge.textContent = c.icon + " " + p.category;
  badge.style.background = c.badge;

  const nameBox = document.getElementById("modal-name-box");
  nameBox.style.background = c.bg;
  nameBox.style.borderColor = c.border;

  document.getElementById("modal").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  document.body.style.overflow = "";
}

function closeModalOutside(e) {
  if (e.target.id === "modal") closeModal();
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// ── Hero Stats (hidden — caution notice shown instead) ───────────────────────
function updateStats() { /* stats section replaced by caution notice */ }

// ── Init ─────────────────────────────────────────────────────────────────────
setBadges();
document.addEventListener("DOMContentLoaded", updateStats);
renderProducts(products);
