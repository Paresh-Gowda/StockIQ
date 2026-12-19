"use strict";
const $ = (s) => document.querySelector(s),
  main = $("#main"),
  dialog = $("#dialog"),
  dialogBody = $("#dialogBody");
const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
const num = (n) => Number(n).toLocaleString("en-IN"),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const dateStr = (d) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
const istZone = "Asia/Kolkata";
const istClockFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: istZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});
const istDateFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: istZone,
  day: "numeric",
  month: "short",
  year: "numeric",
});
const istHourFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: istZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
function greetingAt(d = new Date()) {
  const t = istHourFormat.formatToParts(d),
    h = Number(t.find((x) => x.type === "hour").value),
    m = Number(t.find((x) => x.type === "minute").value),
    mins = h * 60 + m;
  return mins < 720
    ? "Good morning"
    : mins < 990
      ? "Good afternoon"
      : "Good evening";
}
function updateClock() {
  const d = new Date(),
    clock = $("#liveClock"),
    dt = $("#today");
  if (clock) {
    clock.textContent = istClockFormat.format(d).toUpperCase();
    clock.dateTime = d.toISOString();
  }
  if (dt) dt.textContent = istDateFormat.format(d);
  const title =
    page === "overview" ? main.querySelector(".page-head h1") : null;
  if (title) {
    const greeting = greetingAt(d) + ", Paresh.";
    if (title.textContent !== greeting) title.textContent = greeting;
  }
}

const seeds = [
  {
    id: "SKU-1001",
    name: "USB-C Cable",
    cat: "Accessories",
    stock: 8,
    price: 299,
    cost: 150,
    velocity: 4,
    min: 15,
  },
  {
    id: "SKU-1002",
    name: "Wireless Mouse",
    cat: "Electronics",
    stock: 12,
    price: 799,
    cost: 400,
    velocity: 4,
    min: 20,
  },
  {
    id: "SKU-1003",
    name: "Notebook A5",
    cat: "Stationery",
    stock: 20,
    price: 149,
    cost: 75,
    velocity: 5,
    min: 25,
  },
  {
    id: "SKU-1004",
    name: "Bluetooth Speaker",
    cat: "Electronics",
    stock: 64,
    price: 1499,
    cost: 820,
    velocity: 3,
    min: 12,
  },
  {
    id: "SKU-1005",
    name: "Power Bank 10K",
    cat: "Accessories",
    stock: 0,
    price: 1299,
    cost: 680,
    velocity: 3,
    min: 15,
  },
  {
    id: "SKU-1006",
    name: "Desk Lamp",
    cat: "Home & office",
    stock: 46,
    price: 999,
    cost: 460,
    velocity: 2,
    min: 10,
  },
  {
    id: "SKU-1007",
    name: "Gel Pen Set",
    cat: "Stationery",
    stock: 110,
    price: 99,
    cost: 42,
    velocity: 8,
    min: 25,
  },
  {
    id: "SKU-1008",
    name: "USB Flash Drive 64GB",
    cat: "Electronics",
    stock: 84,
    price: 699,
    cost: 370,
    velocity: 4,
    min: 15,
  },
  {
    id: "SKU-1009",
    name: "Mechanical Keyboard",
    cat: "Electronics",
    stock: 18,
    price: 2499,
    cost: 1450,
    velocity: 1,
    min: 8,
  },
  {
    id: "SKU-1010",
    name: "Laptop Sleeve",
    cat: "Accessories",
    stock: 34,
    price: 599,
    cost: 280,
    velocity: 2,
    min: 12,
  },
  {
    id: "SKU-1011",
    name: "Desktop Organizer",
    cat: "Home & office",
    stock: 9,
    price: 399,
    cost: 180,
    velocity: 2,
    min: 10,
  },
  {
    id: "SKU-1012",
    name: "Sketchbook",
    cat: "Stationery",
    stock: 50,
    price: 249,
    cost: 120,
    velocity: 3,
    min: 15,
  },
];
const seedSales = [
  {
    id: "INV-1271",
    date: "2026-12-18",
    customer: "Walk-in",
    method: "UPI",
    total: 1780,
    items: [],
  },
  {
    id: "INV-1270",
    date: "2026-12-18",
    customer: "Rohan",
    method: "Card",
    total: 2198,
    items: [],
  },
  {
    id: "INV-1269",
    date: "2026-12-17",
    customer: "Walk-in",
    method: "Cash",
    total: 998,
    items: [],
  },
];
let state;
try {
  state = JSON.parse(localStorage.getItem("stockiq-v1"));
} catch (e) {}
if (!state || !Array.isArray(state.products))
  state = {
    products: structuredClone(seeds),
    sales: structuredClone(seedSales),
    purchases: [],
    cart: { "SKU-1001": 2, "SKU-1002": 1 },
    counter: 1272,
    poCounter: 1042,
  };
state.cart = state.cart || {};
state.purchases = state.purchases || [];
state.activity = state.activity || [];
state.updatedAt = state.updatedAt || new Date().toISOString();
function record(type, p, before, after, reference) {
  state.activity.unshift({
    time: new Date().toISOString(),
    type,
    sku: p.id,
    product: p.name,
    before,
    after,
    delta: after - before,
    reference,
  });
  state.activity = state.activity.slice(0, 500);
}
function updateStock(p, next, type, reference) {
  const before = p.stock;
  p.stock = next;
  if (before !== next) record(type, p, before, next, reference);
}
function activityTime(t) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date(t));
}

const save = () => {
  state.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem("stockiq-v1", JSON.stringify(state));
  } catch (e) {}
};
function syncLabel() {
  const el = $("#syncStatus");
  if (el) {
    el.title =
      "Last updated: " +
      activityTime(state.updatedAt) +
      " · Real-time within this browser";
    el.innerHTML = '<i class="live-dot"></i> Live updates';
  }
}
window.addEventListener("storage", (e) => {
  if (e.key === "stockiq-v1" && e.newValue) {
    try {
      const next = JSON.parse(e.newValue);
      if (!Array.isArray(next.products)) return;
      state = next;
      state.activity = state.activity || [];
      activeDraftInitialized = false;
      render(page);
      toast("Inventory synced from another tab");
    } catch (err) {}
  }
});
let page = "overview",
  filters = { search: "", cat: "all", status: "all", sort: "name" },
  billingSearch = "",
  period = "7",
  toastTimer,
  selectedDraft = {},
  activeDraftInitialized = false;
const titles = {
  analytics: "Analytics",
  "price-intelligence": "Price intelligence",
  overview: "Overview",
  inventory: "Inventory",
  sales: "Sales & billing",
  restock: "Purchase orders",
  alerts: "Alerts & activity",
  reports: "Reports",
};
const catClass = (c) =>
  c === "Electronics"
    ? "electronics"
    : c === "Stationery"
      ? "stationery"
      : c === "Home & office"
        ? "home"
        : "";
const days = (p) => (p.velocity > 0 ? p.stock / p.velocity : Infinity);
const status = (p) =>
  p.stock === 0
    ? ["Out of stock", "critical"]
    : p.stock < p.min || days(p) <= 3
      ? ["Low stock", "low"]
      : ["In stock", ""];
const risk = () =>
  state.products
    .filter((p) => p.stock < p.min || days(p) <= 7)
    .sort((a, b) => days(a) - days(b));
const incoming = (p) =>
  state.purchases
    .filter((o) => o.status === "Approved")
    .flatMap((o) => o.items)
    .filter((i) => i.id === p.id)
    .reduce((a, i) => a + i.qty, 0);
const rec = (p) =>
  Math.max(
    0,
    Math.ceil(p.velocity * 14 - p.stock - incoming(p)),
    p.min - p.stock - incoming(p),
  );
const cartQuantity = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
const cartTotal = () =>
  state.products.reduce((a, p) => a + (state.cart[p.id] || 0) * p.price, 0);
const salesAdded = () =>
  state.sales.filter((s) => s.items?.length).reduce((a, s) => a + s.total, 0);
function toast(msg) {
  const t = $("#toast");
  t.innerHTML = "<b>✓</b> " + esc(msg);
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}
function go(p) {
  if (titles[p]) {
    if (location.hash !== "#" + p) location.hash = p;
    else render(p);
  }
}
function route() {
  let p = location.hash.slice(1);
  render(titles[p] ? p : "overview");
}
window.addEventListener("hashchange", route);
function btn(t, a, cl = "primary", extra = "") {
  return (
    '<button class="btn ' +
    cl +
    '" data-action="' +
    a +
    '" ' +
    extra +
    ">" +
    esc(t) +
    "</button>"
  );
}
function pageHead(title, desc, actions = "") {
  return (
    '<div class="page-head"><div><h1>' +
    esc(title) +
    "</h1><p>" +
    esc(desc) +
    '</p></div><div class="actions">' +
    actions +
    "</div></div>"
  );
}
function chip(label, cl = "") {
  return '<span class="chip ' + cl + '">' + esc(label) + "</span>";
}
function metric(a, b, c, icon = "", alert = false) {
  return (
    '<article class="metric"><div class="metric-top"><span>' +
    esc(a) +
    '</span><span class="metric-icon" aria-hidden="true">' +
    icon +
    "</span></div><strong>" +
    esc(b) +
    '</strong><small class="' +
    (alert ? "alert" : "") +
    '">' +
    esc(c) +
    "</small></article>"
  );
}
function prod(p) {
  return (
    '<div class="product"><div class="product-icon ' +
    catClass(p.cat) +
    '">' +
    esc(
      p.name
        .split(" ")
        .map((s) => s[0])
        .slice(0, 2)
        .join(""),
    ) +
    "</div><div><b>" +
    esc(p.name) +
    "</b><small>" +
    esc(p.id) +
    "</small></div></div>"
  );
}
function table(headers, body) {
  return (
    '<div class="table-scroll"><table class="table"><thead><tr>' +
    headers.map((h) => '<th scope="col">' + h + "</th>").join("") +
    "</tr></thead><tbody>" +
    body +
    "</tbody></table></div>"
  );
}
function empty(t, sub) {
  return (
    '<div class="empty"><span aria-hidden="true">▤</span><b>' +
    esc(t) +
    "</b>" +
    esc(sub) +
    "</div>"
  );
}
function chartHTML() {
  const base = [12500, 18500, 16420, 22500, 18000, 27000, 23500],
    vals =
      period === "30"
        ? [89000, 126500, 118750, 148400 + salesAdded()]
        : base.map((n, i) => (i === 6 ? n + salesAdded() : n)),
    labels =
      period === "30"
        ? ["Week 1", "Week 2", "Week 3", "Week 4"]
        : ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
    sum = vals.reduce((a, b) => a + b, 0),
    max = Math.ceil(Math.max(...vals) / 10000) * 10000;
  return (
    '<section class="panel"><div class="panel-head"><div><h2>Sales performance</h2><p>Revenue over time</p></div><select class="select" id="period" aria-label="Sales chart period"><option value="7" ' +
    (period === "7" ? "selected" : "") +
    '>Last 7 days</option><option value="30" ' +
    (period === "30" ? "selected" : "") +
    '>Last 30 days</option></select></div><div class="chart-head"><strong>' +
    money(sum) +
    "</strong>" +
    chip("+12.8%") +
    '<span>vs previous period (demo)</span></div><div class="chart" aria-label="Revenue chart"><div class="yaxis">' +
    [max, (max * 2) / 3, max / 3, 0]
      .map((v) => "<span>" + Math.round(v / 1000) + "k</span>")
      .join("") +
    '</div><div class="plot"><div class="gridlines"></div>' +
    vals
      .map(
        (v, i) =>
          '<button class="bar-item ' +
          (v === Math.max(...vals) ? "active" : "") +
          '" aria-label="' +
          labels[i] +
          ": " +
          money(v) +
          '"><div class="bar-track"><span class="bar-tip">' +
          money(v) +
          '</span><span class="bar" style="height:' +
          (v / max) * 100 +
          '%"></span></div><span class="bar-label">' +
          labels[i] +
          "</span></button>",
      )
      .join("") +
    '</div></div><div class="chart-footer"><i></i> Revenue · INR</div></section>'
  );
}
function activityTable(limit = 20) {
  const events = state.activity.slice(0, limit);
  return events.length
    ? table(
        ["Time", "Product / SKU", "Event", "Change", "Balance", "Reference"],
        events
          .map(
            (x) =>
              "<tr><td>" +
              esc(activityTime(x.time)) +
              "</td><td><b>" +
              esc(x.product) +
              '</b><br><small class="subtle">' +
              esc(x.sku) +
              "</small></td><td>" +
              esc(x.type) +
              "</td><td>" +
              chip(
                (x.delta > 0 ? "+" : "") + x.delta,
                x.delta < 0 ? "low" : "",
              ) +
              "</td><td>" +
              num(x.after) +
              " units</td><td>" +
              esc(x.reference) +
              "</td></tr>",
          )
          .join(""),
      )
    : empty(
        "No stock movements yet",
        "Complete a sale, receive a purchase order or adjust stock to see the live audit trail.",
      );
}
function alerts() {
  const r = risk(),
    urgent = r.filter((p) => p.stock === 0 || days(p) <= 2),
    warning = r.filter((p) => !urgent.includes(p));
  return (
    pageHead(
      "Alerts & activity",
      "Automatically detect stock risks and track every stock movement.",
      btn("Export activity", "export-activity", "secondary") +
        btn("Review purchase orders", "restock"),
    ) +
    '<div class="metric-grid">' +
    metric(
      "Active stock alerts",
      r.length,
      "Recalculated on every stock update",
      "◉",
      true,
    ) +
    metric(
      "Critical alerts",
      urgent.length,
      "Out of stock or 2 days of cover",
      "!",
      true,
    ) +
    metric(
      "Replenishment alerts",
      warning.length,
      "Projected or below minimum",
      "↻",
    ) +
    metric(
      "Stock movements",
      state.activity.length,
      "Recorded in this workspace",
      "▤",
    ) +
    '</div><div class="alerts-layout"><section class="panel"><div class="panel-head"><div><h2>Automated alerts</h2><p>Sorted by urgency · updated when stock changes</p></div>' +
    chip("Live") +
    "</div>" +
    (r.length
      ? r
          .map(
            (p) =>
              '<div class="alert-detail"><div class="alert-symbol ' +
              (urgent.includes(p) ? "critical" : "low") +
              '">!</div><div><b>' +
              esc(p.name) +
              "</b><p>" +
              p.stock +
              " units available · " +
              (p.stock === 0
                ? "Out of stock"
                : isFinite(days(p))
                  ? Math.ceil(days(p)) + " days remaining"
                  : "No daily sales recorded") +
              " · Minimum " +
              p.min +
              '</p><small class="subtle">' +
              (incoming(p) > 0
                ? incoming(p) + " units on order"
                : "Recommended reorder: " + rec(p) + " units") +
              '</small></div><button class="btn secondary small" data-action="quick-restock" data-id="' +
              esc(p.id) +
              '">Review</button></div>',
          )
          .join("")
      : empty("All clear", "There are no current inventory alerts.")) +
    '</section><section class="panel smart-panel"><div class="smart-label">AUTOMATIC MONITORING</div><h2>Automatic stock monitoring</h2><p>Every completed sale, stock adjustment and received purchase order immediately updates inventory, stock alerts, reports and the movement journal.</p><div class="line" style="background:#365457"></div><p>Alert rules: out of stock, below minimum stock, or less than or equal to 7 days of estimated stock cover.</p><p>Last update: ' +
    esc(activityTime(state.updatedAt)) +
    '</p><p class="note" style="color:#b9cec6">Browser-local demo: changes also sync across tabs on the same browser.</p></section></div>' +
    pricePanel() +
    '<section class="panel table-panel activity-section"><div class="panel-head"><div><h2>Live stock movement journal</h2><p>Latest transactions, adjustments and receipts</p></div>' +
    btn("Export CSV", "export-activity", "secondary small") +
    "</div>" +
    activityTable() +
    "</section>"
  );
}
const defaultXflateUrl = "https://xflate-labs.vercel.app";
const xMoney = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n);
const isoDate = (d) => d.toISOString().slice(0, 10);
function demoPrices() {
  const shifts = [
    0.12, 0.08, -0.07, 0.04, 0.16, -0.1, 0, 0.06, -0.04, 0.02, 0.09, -0.08,
  ];
  const t = Date.now();
  return seeds.flatMap((p, i) => {
    const latest = Math.round(p.price * (1 + shifts[i]) * 100) / 100;
    return [
      {
        sku: p.id,
        date: isoDate(new Date(t - 30 * 86400000)),
        price: p.price,
        source: "Demo market price",
      },
      {
        sku: p.id,
        date: isoDate(new Date(t - 14 * 86400000)),
        price: Math.round(((p.price + latest) / 2) * 100) / 100,
        source: "Demo market price",
      },
      {
        sku: p.id,
        date: isoDate(new Date(t)),
        price: latest,
        source: "Demo market price",
      },
    ];
  });
}
function ensureXflate() {
  if (!Array.isArray(state.priceHistory)) state.priceHistory = demoPrices();
  if (
    typeof state.xflateUrl !== "string" ||
    state.xflateUrl.replace(/\/$/, "") === "https://xflate.labs.vercel.app"
  )
    state.xflateUrl = defaultXflateUrl;
}
function priceData(p) {
  ensureXflate();
  let rows = state.priceHistory
    .filter((r) => r.sku === p.id)
    .sort((a, b) => a.date.localeCompare(b.date));
  let real = rows.filter((r) => r.source !== "Demo market price");
  if (real.length) rows = real;
  const current = rows.at(-1),
    base = rows[0],
    delta =
      base && current && rows.length > 1 && base.price > 0
        ? ((current.price - base.price) / base.price) * 100
        : null;
  return { rows, current, base, delta, p };
}
function percent(n) {
  return n === null ? "—" : (n > 0 ? "+" : "") + n.toFixed(1) + "%";
}
function trend(d) {
  return d === null
    ? ["No comparison", ""]
    : d > 0.05
      ? ["Inflation", "critical"]
      : d < -0.05
        ? ["Deflation", ""]
        : ["Stable", ""];
}
function priceWatch() {
  return state.products
    .map(priceData)
    .filter((x) => x.delta !== null && Math.abs(x.delta) >= 5)
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
}
function validURL(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
  } catch {
    return null;
  }
}
function pricePanel() {
  const watch = priceWatch(),
    p = watch[0];
  return (
    '<section class="panel xflate-mini"><div class="x-brand"><span class="x-logo">X</span><div><b>XFlate Labs</b><small>Product price intelligence</small></div></div><div class="x-mini-summary"><strong>' +
    watch.length +
    " products with price shifts</strong><p>" +
    (p
      ? esc(p.p.name) + " " + percent(p.delta) + " since first observation."
      : "Track market price changes against your inventory.") +
    "</p></div>" +
    btn("Explore price insights", "price-intelligence", "secondary") +
    "</section>"
  );
}
let priceSku = "SKU-1001",
  priceFilter = "all";
function priceIntelligence() {
  ensureXflate();
  const all = state.products.map(priceData),
    up = all.filter((x) => x.delta > 0.05),
    down = all.filter((x) => x.delta < -0.05),
    watch = priceWatch();
  const selected = all.find((x) => x.p.id === priceSku) || all[0];
  if (selected) priceSku = selected.p.id;
  const observations = state.priceHistory.filter(
    (r) => r.source !== "Demo market price",
  ).length;
  const link = validURL(state.xflateUrl);
  const view = all.filter(
    (x) =>
      priceFilter === "all" ||
      (priceFilter === "up" && x.delta > 0.05) ||
      (priceFilter === "down" && x.delta < -0.05) ||
      (priceFilter === "watch" && x.delta !== null && Math.abs(x.delta) >= 5),
  );
  const details = selected
    ? priceDetail(selected)
    : empty("No products", "Add a product to start tracking market prices.");
  return (
    pageHead(
      "Price intelligence",
      "Track product-level inflation and deflation alongside your inventory.",
      btn("Import price data", "x-import", "secondary") +
        btn("+ Record price", "x-record"),
    ) +
    '<section class="x-hero"><div class="x-hero-content"><div class="x-brand"><span class="x-logo">X</span><div><b>XFlate Labs</b><small>StockIQ integration</small></div></div><h2>Market price intelligence</h2><p>Monitor market price changes and review selling prices.</p><div class="x-hero-actions">' +
    (link
      ? '<a class="btn primary x-link" href="' +
        esc(link) +
        '" target="_blank" rel="noopener noreferrer">Open XFlate Labs</a>'
      : "") +
    btn("Connection settings", "x-settings", "secondary") +
    '</div></div><div class="x-connection"><span class="x-connection-pip"></span><b>Manual data connection</b><p>Import CSV observations or enter prices from XFlate Labs. No live API connected.</p><small>' +
    observations +
    " imported or recorded observations</small></div></section>" +
    '<div class="metric-grid">' +
    metric(
      "Products rising",
      up.length,
      "Market prices increasing",
      "↗",
      true,
    ) +
    metric("Products falling", down.length, "Market prices decreasing", "↘") +
    metric("Price alerts", watch.length, "Absolute change ≥ 5%", "!", true) +
    metric(
      "Products tracked",
      all.filter((x) => x.current).length,
      observations ? "Includes recorded observations" : "Sample price history",
      "▥",
    ) +
    "</div>" +
    details +
    '<section class="panel table-panel x-market-table"><div class="panel-head"><div><h2>Product price watchlist</h2><p>Change from earliest to latest observation · price series with real entries excludes demo data</p></div>' +
    btn("Export price report", "x-export", "secondary small") +
    '</div><div class="filters"><label class="field">Filter trends <select id="xPriceFilter" class="select">' +
    [
      ["all", "All products"],
      ["up", "Inflation"],
      ["down", "Deflation"],
      ["watch", "5%+ changes"],
    ]
      .map(
        ([v, l]) =>
          '<option value="' +
          v +
          '" ' +
          (v === priceFilter ? "selected" : "") +
          ">" +
          l +
          "</option>",
      )
      .join("") +
    "</select></label></div>" +
    (view.length
      ? table(
          [
            "Product",
            "First observed",
            "Latest market price",
            "Price change",
            "Trend",
            "Current stock",
            "",
          ],
          view
            .map(
              (x) =>
                "<tr><td>" +
                prod(x.p) +
                "</td><td>" +
                (x.base ? xMoney(x.base.price) : "—") +
                "</td><td><b>" +
                (x.current ? xMoney(x.current.price) : "—") +
                "</b>" +
                (x.current
                  ? '<br><small class="subtle">' +
                    esc(x.current.source) +
                    "</small>"
                  : "") +
                '</td><td><b class="' +
                (x.delta > 0 ? "x-rise" : x.delta < 0 ? "x-fall" : "") +
                '">' +
                percent(x.delta) +
                "</b></td><td>" +
                chip(...trend(x.delta)) +
                "</td><td>" +
                x.p.stock +
                " units</td><td>" +
                btn(
                  "View",
                  "x-view",
                  "secondary small",
                  'data-id="' + esc(x.p.id) + '"',
                ) +
                "</td></tr>",
            )
            .join(""),
        )
      : empty("No matching price trends", "Try another filter.")) +
    "</section>"
  );
}
function priceDetail(x) {
  const row = x.rows,
    last = row.slice(-6),
    max = Math.max(1, ...last.map((r) => r.price)),
    curr = x.current,
    delta = x.delta,
    p = x.p,
    margin = p.price > 0 ? ((p.price - p.cost) / p.price) * 100 : null,
    newMargin =
      curr && curr.price > 0
        ? ((curr.price - p.cost) / curr.price) * 100
        : null;
  return (
    '<div class="x-detail-grid"><section class="panel x-price-detail"><div class="panel-head"><div><h2>Price movement</h2><p>' +
    esc(p.name) +
    " · " +
    esc(p.id) +
    '</p></div><select class="select" id="xSku" aria-label="Choose product">' +
    state.products
      .map(
        (s) =>
          '<option value="' +
          esc(s.id) +
          '" ' +
          (s.id === p.id ? "selected" : "") +
          ">" +
          esc(s.name) +
          "</option>",
      )
      .join("") +
    '</select></div><div class="x-price-head"><strong>' +
    (curr ? xMoney(curr.price) : "No observations") +
    "</strong>" +
    chip(...trend(delta)) +
    '<span class="' +
    (delta > 0 ? "x-rise" : "x-fall") +
    '">' +
    percent(delta) +
    '</span></div><p class="note">' +
    (curr
      ? esc(curr.source) + " · " + esc(x.base.date) + " to " + esc(curr.date)
      : "Add observations to compare prices.") +
    "</p>" +
    (last.length
      ? '<div class="x-bars" aria-label="Market price history">' +
        last
          .map(
            (r) =>
              '<div class="x-bar-item"><b>' +
              xMoney(r.price) +
              '</b><div class="x-bar-track"><span style="height:' +
              Math.max(3, (r.price / max) * 100) +
              '%"></span></div><small>' +
              esc(r.date.slice(5)) +
              "</small></div>",
          )
          .join("") +
        "</div>"
      : "") +
    '<p class="note">Price change = (latest price − first price) ÷ first price × 100.</p></section><section class="panel x-price-review"><div class="panel-head"><div><h2>Inventory pricing review</h2><p>Compare your price against the latest observation</p></div></div><div class="x-review-price"><span>Your selling price</span><strong>' +
    xMoney(p.price) +
    '</strong></div><div class="stat-line"><span>Current unit cost</span><b>' +
    xMoney(p.cost) +
    '</b></div><div class="stat-line"><span>Current gross margin</span><b>' +
    percent(margin).replace("+", "") +
    '</b></div><div class="line"></div><div class="stat-line"><span>Market price</span><b>' +
    (curr ? xMoney(curr.price) : "—") +
    '</b></div><div class="stat-line"><span>Margin at market price</span><b>' +
    (newMargin === null ? "—" : percent(newMargin).replace("+", "")) +
    '</b></div><p class="note">Illustrative margin using your current unit cost; no automatic price changes.</p>' +
    btn(
      "Review and edit selling price",
      "x-edit-product",
      "primary full",
      'data-id="' + esc(p.id) + '"',
    ) +
    "</section></div>"
  );
}
function xSettings() {
  ensureXflate();
  modal(
    "XFlate Labs connection",
    "Configure the external website link. Price exchange currently uses manual records or CSV.",
    '<form id="xSettingsForm"><label class="field">XFlate Labs website<input type="url" name="url" class="input" required value="' +
      esc(state.xflateUrl) +
      '"></label><p class="note">The website link opens in a new tab. An API and permission would be needed for automatic syncing.</p></form>',
    foot("Save connection", "x-save-settings"),
  );
}
function xRecord() {
  ensureXflate();
  modal(
    "Record market price",
    "Enter an observed product price from XFlate Labs or another source.",
    '<form id="xRecordForm" class="form-grid"><label class="field full-field">Inventory product<select name="sku" class="select">' +
      state.products
        .map(
          (p) =>
            '<option value="' +
            esc(p.id) +
            '" ' +
            (p.id === priceSku ? "selected" : "") +
            ">" +
            esc(p.name) +
            " · " +
            esc(p.id) +
            "</option>",
        )
        .join("") +
      '</select></label><label class="field">Observation date<input type="date" name="date" class="input" value="' +
      isoDate(new Date()) +
      '" required max="' +
      isoDate(new Date()) +
      '"></label><label class="field">Observed market price (₹)<input type="number" name="price" class="input" min="0.01" max="99999999" step="0.01" required placeholder="299.00"></label><label class="field full-field">Source<input name="source" class="input" value="XFlate Labs (manual)" maxlength="80" required></label></form>',
    foot("Save price observation", "x-save-record"),
  );
}
function setObservation(r) {
  state.priceHistory = state.priceHistory.filter(
    (x) =>
      !(
        x.sku === r.sku &&
        x.date === r.date &&
        (x.source === "Demo market price") ===
          (r.source === "Demo market price")
      ),
  );
  state.priceHistory.push(r);
}
function xImport() {
  ensureXflate();
  let p = state.products[0] || { id: "SKU-1001", price: 299 };
  modal(
    "Import XFlate price data",
    "Paste a CSV export with StockIQ SKU, observation date and observed market price.",
    '<form id="xImportForm"><label class="field">Price CSV<textarea name="csv" class="input x-textarea" required rows="7" placeholder="sku,date,price&#10;' +
      esc(p.id) +
      "," +
      isoDate(new Date()) +
      "," +
      p.price +
      '"></textarea></label><p class="note">Required columns: sku,date,price. Dates use YYYY-MM-DD, prices use INR without currency symbols. Match the SKU from Inventory. Import replaces previously recorded observations on the same date.</p>' +
      btn("Download CSV template", "x-template", "secondary small") +
      '<p id="xImportError" class="x-rise" role="alert"></p></form>',
    foot("Import observations", "x-import-save"),
  );
}
function parsePriceCSV(s) {
  const rows = s
    .trim()
    .split(/\r?\n/)
    .map((x) => x.split(",").map((y) => y.trim().replace(/^"|"$/g, "")));
  if (rows.length < 2)
    throw Error("Provide a header and at least one price observation.");
  const hs = rows.shift().map((h) => h.toLowerCase()),
    a = hs.indexOf("sku"),
    b = hs.indexOf("date"),
    c = hs.indexOf("price");
  if ([a, b, c].some((v) => v < 0))
    throw Error("CSV must contain sku,date,price.");
  return rows
    .filter((r) => r.some(Boolean))
    .map((r, i) => {
      let sku = r[a],
        date = r[b],
        price = Number(r[c]);
      if (!state.products.some((p) => p.id === sku))
        throw Error("Row " + (i + 2) + ": unknown SKU " + sku);
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date || "") ||
        !Number.isFinite(Date.parse(date)) ||
        date !== isoDate(new Date(date)) ||
        date > isoDate(new Date()) ||
        !Number.isFinite(price) ||
        price <= 0 ||
        price > 99999999
      )
        throw Error("Row " + (i + 2) + ": invalid date or price.");
      return { sku, date, price, source: "XFlate Labs (CSV import)" };
    });
}

function overview() {
  const products = state.products,
    total = products.reduce((a, p) => a + p.stock, 0),
    valuation = products.reduce((a, p) => a + p.stock * p.cost, 0),
    r = risk();
  const watch = r
    .slice(0, 5)
    .map((p) => {
      const st = status(p);
      return (
        "<tr><td>" +
        prod(p) +
        "</td><td>" +
        p.stock +
        " units</td><td>" +
        p.velocity +
        " / day</td><td>" +
        chip(st[0], st[1]) +
        "</td><td>" +
        (isFinite(days(p)) ? Math.ceil(days(p)) + " days" : "—") +
        '</td><td><button class="link-btn" data-action="quick-restock" data-id="' +
        esc(p.id) +
        '">' +
        (rec(p) ? "Order " + rec(p) + " units" : "Incoming stock") +
        "</button></td></tr>"
      );
    })
    .join("");
  return (
    pageHead(
      greetingAt() + ", Paresh.",
      "Your inventory and sales at a glance.",
      btn("+ New sale", "new-sale"),
    ) +
    '<div class="metric-grid">' +
    metric(
      "Sales this month",
      money(482650 + salesAdded()),
      "+12.8% vs last month (demo)",
      "₹",
    ) +
    metric(
      "Inventory value",
      money(valuation),
      num(total) + " units available",
      "▤",
    ) +
    metric(
      "Orders this month",
      num(1248 + state.sales.filter((s) => s.items?.length).length),
      "+8.4% vs last month (demo)",
      "▱",
    ) +
    metric(
      "Products at risk",
      num(r.length),
      r.filter((p) => days(p) <= 3).length + " with 3 days or less",
      "!",
      true,
    ) +
    "</div>" +
    '<div class="two-col">' +
    chartHTML() +
    '<section class="panel smart-panel"><div class="smart-label"><span>✳</span> RESTOCK INTELLIGENCE</div><h2>' +
    r.length +
    ' products need attention</h2><p>Based on stock levels and estimated daily demand.</p><ul class="smart-list">' +
    (r.length
      ? r
          .slice(0, 3)
          .map(
            (p) =>
              "<li><span>" +
              esc(p.name) +
              "</span><b>" +
              (p.stock === 0
                ? "Out of stock"
                : Math.ceil(days(p)) + " days left") +
              "</b></li>",
          )
          .join("")
      : "<li>All products are well stocked.</li>") +
    "</ul>" +
    btn("Review recommendations", "restock", "primary full") +
    "</section></div>" +
    '<section class="panel table-panel"><div class="panel-head"><div><h2>Inventory watchlist</h2><p>Prioritized by days of stock remaining</p></div>' +
    btn("View inventory", "inventory", "secondary small") +
    "</div>" +
    (watch
      ? table(
          [
            "Product",
            "Available",
            "Daily sales",
            "Status",
            "Days of cover",
            "Recommended action",
          ],
          watch,
        )
      : empty("You're all stocked up", "No products need restocking.")) +
    '<div class="table-footer"><span>Showing ' +
    Math.min(r.length, 5) +
    " of " +
    r.length +
    ' priority products</span><span>Forecasts are estimates</span></div></section><section class="panel table-panel activity-section"><div class="panel-head"><div><h2>Live stock activity</h2><p>Track the latest stock updates automatically</p></div>' +
    btn("View all activity", "alerts", "secondary small") +
    "</div>" +
    activityTable(4) +
    "</section>" +
    pricePanel() +
    '<div class="footer-note">Historical trends are sample demo data. Live stock and activity are stored in this browser.</div>'
  );
}
function inventory() {
  let p = state.products,
    rs = risk(),
    cats = [...new Set(p.map((x) => x.cat))];
  return (
    pageHead(
      "Inventory",
      "Track stock, pricing and every product in your business.",
      btn("Price intelligence", "price-intelligence", "secondary") +
        btn("Export CSV", "export-inventory", "secondary") +
        btn("+ Add product", "add-product"),
    ) +
    '<div class="metric-grid">' +
    metric("Total products", num(p.length), cats.length + " categories", "▤") +
    metric(
      "Units available",
      num(p.reduce((x, s) => x + s.stock, 0)),
      "Across your main branch",
      "▦",
    ) +
    metric("At risk", rs.length, "Forecasted or below minimum", "!", true) +
    metric(
      "Out of stock",
      p.filter((x) => x.stock === 0).length,
      "Needs immediate attention",
      "×",
      true,
    ) +
    '</div><section class="restock-banner"><div><div class="smart-label">✳ RESTOCK INTELLIGENCE</div><h2>Stock replenishment</h2><p>' +
    rs.length +
    " products may need replenishment based on their daily sales velocity and stock thresholds.</p></div>" +
    btn("Review suggested orders", "restock") +
    '</section><section class="panel table-panel"><div class="panel-head"><div><h2>All products</h2><p>Manage your entire catalog in one place</p></div></div><div class="filters"><input class="search-box" type="search" id="inventorySearch" placeholder="Search product or SKU..." value="' +
    esc(filters.search) +
    '" aria-label="Search inventory"><select id="catFilter" class="select" aria-label="Filter category"><option value="all">All categories</option>' +
    cats
      .map(
        (c) =>
          "<option " +
          (filters.cat === c ? "selected" : "") +
          ">" +
          esc(c) +
          "</option>",
      )
      .join("") +
    '</select><select id="statusFilter" class="select" aria-label="Filter status">' +
    [
      ["all", "All statuses"],
      ["risk", "At risk"],
      ["Out of stock", "Out of stock"],
      ["Low stock", "Low stock"],
      ["In stock", "In stock"],
    ]
      .map(
        ([v, l]) =>
          '<option value="' +
          v +
          '" ' +
          (filters.status === v ? "selected" : "") +
          ">" +
          l +
          "</option>",
      )
      .join("") +
    '</select><select class="select" id="sortFilter" aria-label="Sort products"><option value="name" ' +
    (filters.sort === "name" ? "selected" : "") +
    '>Name A–Z</option><option value="stock" ' +
    (filters.sort === "stock" ? "selected" : "") +
    '>Lowest stock</option><option value="price" ' +
    (filters.sort === "price" ? "selected" : "") +
    '>Highest price</option></select></div><div id="inventoryRows"></div></section>'
  );
}
function inventoryRows() {
  const el = $("#inventoryRows");
  if (!el) return;
  let r = risk().map((p) => p.id),
    q = filters.search.trim().toLowerCase(),
    products = state.products.filter(
      (p) =>
        (!q || (p.name + " " + p.id + " " + p.cat).toLowerCase().includes(q)) &&
        (filters.cat === "all" || p.cat === filters.cat) &&
        (filters.status === "all" ||
          (filters.status === "risk"
            ? r.includes(p.id)
            : status(p)[0] === filters.status)),
    );
  products.sort((a, b) =>
    filters.sort === "stock"
      ? a.stock - b.stock
      : filters.sort === "price"
        ? b.price - a.price
        : a.name.localeCompare(b.name),
  );
  el.innerHTML =
    (products.length
      ? table(
          [
            "Product",
            "Category",
            "On hand",
            "Selling price",
            "Status",
            "Actions",
          ],
          products
            .map((p) => {
              const st = status(p);
              return (
                "<tr><td>" +
                prod(p) +
                "</td><td>" +
                esc(p.cat) +
                "</td><td><b>" +
                p.stock +
                ' units</b><div class="stockbar"><i class="' +
                st[1] +
                '" style="width:' +
                Math.min(100, (p.stock / Math.max(1, p.min * 3)) * 100) +
                '%"></i></div></td><td>' +
                money(p.price) +
                "</td><td>" +
                chip(st[0], st[1]) +
                '</td><td><button class="link-btn" data-action="edit-product" data-id="' +
                esc(p.id) +
                '">Edit</button> &nbsp; <button class="link-btn" data-action="adjust-stock" data-id="' +
                esc(p.id) +
                '">Adjust stock</button></td></tr>'
              );
            })
            .join(""),
        )
      : empty("No matching products", "Try another search or filter.")) +
    '<div class="table-footer"><span>Showing ' +
    products.length +
    " of " +
    state.products.length +
    " products</span><span>Stock quantities update after a sale</span></div>";
}
function sales() {
  const total = cartTotal();
  return (
    pageHead(
      "Sales & billing",
      "Process transactions and manage your daily sales.",
      btn("Sales history", "sales-history", "secondary") +
        btn("Clear cart", "clear-cart", "secondary"),
    ) +
    '<div class="metric-grid">' +
    metric(
      "Today's sales",
      money(24680 + salesAdded()),
      "Includes demo historical sales",
      "₹",
    ) +
    metric(
      "Today's orders",
      64 + state.sales.filter((s) => s.items?.length).length,
      "Completed and pending (demo)",
      "▱",
    ) +
    metric("Cart items", cartQuantity(), "Current customer", "▦") +
    metric("Cart total", money(total), "Before payment", "₹") +
    '</div><div class="billing-grid"><section class="panel table-panel"><div class="panel-head"><div><h2>Quick billing</h2><p>Search and add products to the sale</p></div></div><div class="filters"><input class="search-box" id="billingSearch" type="search" value="' +
    esc(billingSearch) +
    '" placeholder="Search product or SKU..." aria-label="Search sales catalog"></div><div id="catalogRows"></div></section><section class="panel cart-card"><div class="panel-head"><div><h2>Current sale</h2><p>Invoice #INV-' +
    state.counter +
    "</p></div>" +
    chip(cartQuantity() + " items") +
    '</div><div id="cartContent"></div></section></div>'
  );
}
function catalogRows() {
  const el = $("#catalogRows");
  if (!el) return;
  let q = billingSearch.toLowerCase(),
    items = state.products.filter((p) =>
      (p.name + " " + p.id).toLowerCase().includes(q),
    );
  el.innerHTML = items.length
    ? table(
        ["Product", "Available", "Price", ""],
        items
          .map(
            (p) =>
              "<tr><td>" +
              prod(p) +
              "</td><td>" +
              p.stock +
              "</td><td>" +
              money(p.price) +
              '</td><td><button class="btn secondary small" data-action="add-cart" data-id="' +
              esc(p.id) +
              '" ' +
              ((state.cart[p.id] || 0) >= p.stock ? "disabled" : "") +
              ">+ Add</button></td></tr>",
          )
          .join(""),
      )
    : empty("No products found", "Search using product name or SKU.");
}
function cartContent() {
  const el = $("#cartContent");
  if (!el) return;
  let items = state.products.filter((p) => state.cart[p.id] > 0);
  el.innerHTML = items.length
    ? items
        .map(
          (p) =>
            '<div class="cart-row"><div><b>' +
            esc(p.name) +
            "</b><small>" +
            money(p.price) +
            ' each</small></div><div class="qty"><button aria-label="Remove one ' +
            esc(p.name) +
            '" data-action="minus-cart" data-id="' +
            esc(p.id) +
            '">−</button><span>' +
            state.cart[p.id] +
            '</span><button aria-label="Add one ' +
            esc(p.name) +
            '" data-action="add-cart" data-id="' +
            esc(p.id) +
            '" ' +
            (p.stock <= state.cart[p.id] ? "disabled" : "") +
            ">+</button></div><strong>" +
            money(p.price * state.cart[p.id]) +
            "</strong></div>",
        )
        .join("") +
      '<div class="line"></div><div class="stat-line"><span>Subtotal</span><strong>' +
      money(cartTotal()) +
      '</strong></div><div class="stat-line"><span>Discount</span><span>' +
      money(0) +
      '</span></div><div class="line"></div><div class="stat-line total"><span>Total payable</span><strong>' +
      money(cartTotal()) +
      '</strong></div><div class="checkout-fields"><label class="field">Customer name <input class="input" id="customer" placeholder="Walk-in customer"></label><label class="field">Payment method<select class="select" id="payment"><option>UPI</option><option>Cash</option><option>Card</option></select></label>' +
      btn("Complete sale", "checkout", "primary full") +
      '<p class="note">Stock will automatically decrease when you confirm the sale. Demo payment only.</p></div>'
    : empty("Your cart is empty", "Add products from the catalog to begin.");
}
function draftInit() {
  if (activeDraftInitialized) return;
  selectedDraft = {};
  risk().forEach((p) => {
    selectedDraft[p.id] = { enabled: rec(p) > 0, qty: rec(p) };
  });
  activeDraftInitialized = true;
}
function restock() {
  draftInit();
  const r = risk();
  return (
    pageHead(
      "Purchase orders",
      "Forecast stock shortages and plan your next replenishment.",
      btn("Order history", "purchase-history", "secondary") +
        btn("Refresh recommendations", "refresh-restock", "secondary"),
    ) +
    '<section class="restock-banner"><div><div class="smart-label">✳ PREDICTIVE RESTOCKING</div><h2>Predictive replenishment</h2><p>StockIQ calculates a days-of-cover estimate from available units and average daily sales, then recommends quantities for a 14-day stock target.</p></div><div class="right"><strong>' +
    r.length +
    '</strong><p>Products to review</p></div></section><div class="order-grid"><section class="panel table-panel"><div class="panel-head"><div><h2>Priority replenishment</h2><p>Review and adjust the suggested quantities.</p></div></div>' +
    (r.length
      ? table(
          ["", "Product", "Available", "Days left", "Reorder qty"],
          r
            .map((p) => {
              let d = selectedDraft[p.id] || { enabled: false, qty: rec(p) };
              return (
                '<tr><td><input class="check" type="checkbox" data-draft-check="' +
                esc(p.id) +
                '" aria-label="Include ' +
                esc(p.name) +
                '" ' +
                (d.enabled ? "checked" : "") +
                "></td><td>" +
                prod(p) +
                "</td><td>" +
                p.stock +
                "</td><td>" +
                chip(
                  isFinite(days(p)) ? Math.ceil(days(p)) + " days" : "—",
                  days(p) <= 3 ? "critical" : "low",
                ) +
                '</td><td><input type="number" min="0" max="99999" step="1" class="suggest-qty" data-draft-qty="' +
                esc(p.id) +
                '" value="' +
                d.qty +
                '" aria-label="Order quantity for ' +
                esc(p.name) +
                '"></td></tr>'
              );
            })
            .join(""),
        )
      : empty("No shortages detected", "All products have sufficient stock.")) +
    '<div class="calculation"><b>Days of cover</b> = stock ÷ daily sales. <br><b>Reorder</b> = max(0, 14 × daily sales − stock − incoming, minimum − stock − incoming). Forecasts remain estimates.</div></section><section class="panel" id="draftSummary"></section></div><section class="panel order-history"><div class="panel-head"><div><h2>Recent purchase orders</h2><p>Approve a draft, then mark it received once goods arrive.</p></div></div><div id="purchaseRows"></div></section>'
  );
}
function draftItems() {
  return state.products
    .filter((p) => selectedDraft[p.id]?.enabled && selectedDraft[p.id].qty > 0)
    .map((p) => ({
      id: p.id,
      name: p.name,
      qty: selectedDraft[p.id].qty,
      unitCost: p.cost,
    }));
}
function draftSummary() {
  let el = $("#draftSummary");
  if (!el) return;
  const items = draftItems(),
    total = items.reduce((a, i) => a + i.qty * i.unitCost, 0);
  el.innerHTML =
    '<div class="panel-head"><div><h2>Purchase order draft</h2><p>Supplier: Metro Wholesale (demo)</p></div></div><div class="line"></div>' +
    (items.length
      ? items
          .map(
            (i) =>
              '<div class="stat-line"><span>' +
              esc(i.name) +
              ' <small class="subtle">×' +
              i.qty +
              "</small></span><strong>" +
              money(i.qty * i.unitCost) +
              "</strong></div>",
          )
          .join("")
      : '<p class="note">Select products to create a draft.</p>') +
    '<div class="line"></div><div class="stat-line"><span>Units to order</span><strong>' +
    num(items.reduce((a, i) => a + i.qty, 0)) +
    '</strong></div><div class="stat-line total"><span>Estimated cost</span><strong>' +
    money(total) +
    "</strong></div>" +
    btn(
      "Approve purchase order",
      "approve-po",
      "primary full",
      items.length ? "" : "disabled",
    ) +
    '<p class="note">No real order is sent. The draft remains pending until stock is marked received.</p>';
}
function purchaseRows() {
  const el = $("#purchaseRows");
  if (!el) return;
  el.innerHTML = state.purchases.length
    ? table(
        ["Order", "Date", "Items", "Total", "Status", "Action"],
        state.purchases
          .map(
            (o) =>
              "<tr><td><b>" +
              esc(o.id) +
              "</b></td><td>" +
              esc(o.date) +
              "</td><td>" +
              o.items.reduce((a, i) => a + i.qty, 0) +
              " units</td><td>" +
              money(o.total) +
              "</td><td>" +
              chip(o.status, o.status === "Received" ? "" : "low") +
              "</td><td>" +
              (o.status === "Received"
                ? "Received"
                : '<button class="btn secondary small" data-action="receive-po" data-id="' +
                  esc(o.id) +
                  '">Mark received</button>') +
              "</td></tr>",
          )
          .join(""),
      )
    : empty(
        "No purchase orders yet",
        "Approve your first draft to see it here.",
      );
}
let analyticsPeriod = 30,
  analyticsMode = "all";
const anaColors = [
  "#24734f",
  "#91bc7c",
  "#d6ed9a",
  "#648fcb",
  "#dca457",
  "#9c87c6",
];
const compact = (n) =>
  n >= 100000
    ? "₹" + (n / 100000).toFixed(1) + "L"
    : n >= 1000
      ? "₹" + (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + "k"
      : money(n);
const pct = (n) => (Number.isFinite(n) ? n.toFixed(1) + "%" : "—");
const anaDate = (d) =>
  new Intl.DateTimeFormat("en-IN", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(d);
function dayKey(d) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(d);
}
function saleKey(s) {
  if (s.timestamp) return dayKey(new Date(s.timestamp));
  if (/^\d{4}-\d\d-\d\d$/.test(s.date)) return s.date;
  let d = new Date(s.date);
  return Number.isFinite(+d) ? dayKey(d) : "";
}
function analyticsData() {
  const end = new Date(),
    keys = Array.from({ length: analyticsPeriod }, (_, i) =>
      dayKey(new Date(+end - (analyticsPeriod - 1 - i) * 86400000)),
    ),
    dates = Object.fromEntries(
      keys.map((k) => [
        k,
        {
          date: k,
          revenue: 0,
          profit: 0,
          orders: 0,
          units: 0,
          costedRevenue: 0,
        },
      ]),
    );
  const productSales = {},
    payments = {},
    cats = {},
    events = {
      Sale: 0,
      "Purchase received": 0,
      "Stock adjustment": 0,
      "Product edit": 0,
      "Product added": 0,
    };
  let estimatedCosts = false,
    demoCount = 0,
    actualCount = 0;
  function add(k, items, method, revenue, isDemo) {
    if (!dates[k]) return;
    const day = dates[k];
    day.revenue += revenue;
    day.orders++;
    if (isDemo) demoCount++;
    else actualCount++;
    payments[method] = (payments[method] || 0) + revenue;
    items.forEach((it) => {
      const seed = seeds.find((p) => p.id === it.id),
        current = state.products.find((p) => p.id === it.id);
      const c = Number.isFinite(it.cost) ? it.cost : (seed || current)?.cost;
      if (!Number.isFinite(it.cost) && Number.isFinite(c))
        estimatedCosts = true;
      const subtotal = it.qty * it.price;
      day.units += it.qty;
      if (Number.isFinite(c)) {
        day.profit += subtotal - it.qty * c;
        day.costedRevenue += subtotal;
      }
      let b =
        productSales[it.id] ||
        (productSales[it.id] = {
          name: it.name || current?.name || it.id,
          revenue: 0,
          qty: 0,
        });
      b.revenue += subtotal;
      b.qty += it.qty;
      let cat = it.cat || seed?.cat || current?.cat || "Uncategorized";
      cats[cat] = (cats[cat] || 0) + subtotal;
    });
  }
  if (analyticsMode === "all") {
    // Deterministic, illustrative past invoices are explicitly separate from recorded sales.
    keys.forEach((key, i) => {
      if (key === keys.at(-1)) return;
      const ordinal = Math.round(Date.parse(key + "T00:00:00Z") / 86400000);
      const orders = 5 + (ordinal % 6);
      for (let j = 0; j < orders; j++) {
        const p = seeds[(ordinal + j * 5) % seeds.length],
          q = 1 + ((ordinal + j * 3) % 4);
        const item = {
          id: p.id,
          name: p.name,
          qty: q,
          price: p.price,
          cost: p.cost,
          cat: p.cat,
        };
        add(
          key,
          [item],
          ["UPI", "UPI", "Card", "Cash"][(ordinal + j) % 4],
          q * p.price,
          true,
        );
      }
    });
    state.sales
      .filter((s) => !s.items?.length)
      .forEach((s) => add(saleKey(s), [], s.method, s.total, true));
  }
  state.sales
    .filter((s) => s.items?.length)
    .forEach((s) => add(saleKey(s), s.items, s.method, s.total, false));
  const rows = Object.values(dates),
    sum = (k) => rows.reduce((a, d) => a + d[k], 0),
    stock = state.products.reduce((a, p) => a + p.stock, 0),
    value = state.products.reduce((a, p) => a + p.stock * p.cost, 0),
    retail = state.products.reduce((a, p) => a + p.stock * p.price, 0),
    stockCats = {};
  state.products.forEach(
    (p) => (stockCats[p.cat] = (stockCats[p.cat] || 0) + p.stock * p.cost),
  );
  const statusGroups = [
    [
      "In stock",
      state.products.filter((p) => status(p)[0] === "In stock").length,
      "#24734f",
    ],
    [
      "Low stock",
      state.products.filter((p) => status(p)[0] === "Low stock").length,
      "#dca457",
    ],
    [
      "Out of stock",
      state.products.filter((p) => p.stock === 0).length,
      "#b74845",
    ],
  ];
  state.activity.forEach((e) => {
    if (dates[dayKey(new Date(e.time))])
      events[e.type] = (events[e.type] || 0) + Math.abs(e.delta);
  });
  const market = state.products.map(priceData).filter((x) => x.delta !== null),
    segment = Object.entries(stockCats).sort((a, b) => b[1] - a[1]),
    pay = Object.entries(payments).sort((a, b) => b[1] - a[1]),
    top = Object.entries(productSales).sort(
      (a, b) => b[1].revenue - a[1].revenue,
    );
  return {
    keys,
    rows,
    revenue: sum("revenue"),
    profit: sum("profit"),
    orders: sum("orders"),
    units: sum("units"),
    costedRevenue: sum("costedRevenue"),
    stock,
    value,
    retail,
    segment,
    pay,
    top,
    cats,
    events,
    statusGroups,
    market,
    estimatedCosts,
    demoCount,
    actualCount,
    margin:
      sum("costedRevenue") > 0
        ? (sum("profit") / sum("costedRevenue")) * 100
        : null,
  };
}
function anaHead(title, sub, extra = "") {
  return (
    '<div class="panel-head"><div><h2>' +
    esc(title) +
    "</h2><p>" +
    esc(sub) +
    "</p></div>" +
    extra +
    "</div>"
  );
}
function anaLegend(entries, formatter, total) {
  return (
    '<div class="ana-legend">' +
    entries
      .map(
        ([name, v, color]) =>
          '<div><span class="ana-dot" style="background:' +
          color +
          '"></span><span>' +
          esc(name) +
          "</span><b>" +
          formatter(v) +
          "</b><small>" +
          pct(total ? (v / total) * 100 : 0) +
          "</small></div>",
      )
      .join("") +
    "</div>"
  );
}
function anaDonut(entries, formatter, center, sub) {
  let total = entries.reduce((a, x) => a + x[1], 0),
    offset = 0,
    colors = entries
      .map(([n, v, color]) => {
        const start = offset;
        offset += total ? (v / total) * 100 : 0;
        return color + " " + start + "% " + offset + "%";
      })
      .join(",");
  return (
    '<div class="ana-donut-flex"><div class="ana-donut" role="img" aria-label="' +
    esc(entries.map(([n, v]) => n + ": " + formatter(v)).join(", ")) +
    '" style="background:' +
    (total ? "conic-gradient(" + colors + ")" : "#e6ece4") +
    '"><div><b>' +
    esc(center) +
    "</b><span>" +
    esc(sub) +
    "</span></div></div>" +
    anaLegend(entries, formatter, total) +
    "</div>"
  );
}
function anaRank(entries, formatter) {
  const max = Math.max(1, ...entries.map((x) => x[1]));
  return entries.length
    ? '<div class="ana-rank">' +
        entries
          .map(
            ([name, v, sub], i) =>
              '<div><div class="ana-rank-label"><b>' +
              esc(name) +
              "</b><span>" +
              esc(formatter(v)) +
              '</span></div><div class="ana-track"><i style="width:' +
              Math.min(100, Math.max(0, (v / max) * 100)) +
              "%;background:" +
              anaColors[i % anaColors.length] +
              '"></i></div>' +
              (sub ? "<small>" + esc(sub) + "</small>" : "") +
              "</div>",
          )
          .join("") +
        "</div>"
    : empty("No data yet", "Record transactions to see performance here.");
}
function anaRevenue(d) {
  const step = analyticsPeriod === 7 ? 1 : Math.ceil(d.rows.length / 7),
    buckets = [];
  for (let i = 0; i < d.rows.length; i += step) {
    const rows = d.rows.slice(i, i + step),
      start = rows[0].date,
      end = rows.at(-1).date;
    const r = rows.reduce((a, x) => a + x.revenue, 0),
      p = rows.reduce((a, x) => a + x.profit, 0);
    buckets.push({
      name:
        start === end
          ? anaDate(new Date(start + "T12:00:00Z"))
          : anaDate(new Date(start + "T12:00:00Z")) +
            "–" +
            (start.slice(0, 7) === end.slice(0, 7)
              ? new Date(end + "T12:00:00Z").getUTCDate()
              : anaDate(new Date(end + "T12:00:00Z"))),
      r,
      p,
    });
  }
  const max = Math.max(
      100,
      ...buckets.map((x) => Math.max(x.r, Math.abs(x.p))),
    ),
    scale = Math.ceil(max / 1000) * 1000;
  return (
    '<section class="panel ana-revenue">' +
    anaHead(
      "Revenue & gross profit",
      "Transaction totals · " +
        (step === 1 ? "daily" : "grouped by " + step + " days"),
    ) +
    '<div class="ana-main-stat"><strong>' +
    money(d.revenue) +
    "</strong><span>" +
    d.orders +
    (d.orders === 1 ? " transaction" : " transactions") +
    ' in selected period</span></div><div class="ana-key"><i></i>Revenue <i class="gross-key"></i>Gross profit (costed sales)</div><div class="ana-graph"><div class="ana-y">' +
    [scale, scale * 0.75, scale * 0.5, scale * 0.25, 0]
      .map((v) => "<span>" + compact(v) + "</span>")
      .join("") +
    '</div><div class="ana-plot"><div class="ana-gridlines"></div>' +
    buckets
      .map(
        (x) =>
          '<div class="ana-group"><div class="ana-bar-pair"><button class="ana-bar" title="' +
          esc(x.name + ": revenue " + money(x.r)) +
          '" aria-label="' +
          esc(x.name + ": revenue " + money(x.r)) +
          '" style="height:' +
          Math.max(0, (x.r / scale) * 100) +
          '%"><span>' +
          money(x.r) +
          '</span></button><button class="ana-bar gross ' +
          (x.p < 0 ? "loss" : "") +
          '" title="' +
          esc(x.name + ": gross profit " + money(x.p)) +
          '" aria-label="' +
          esc(x.name + ": gross profit " + money(x.p)) +
          '" style="height:' +
          (Math.abs(x.p) / scale) * 100 +
          '%"><span>' +
          money(x.p) +
          "</span></button></div><small>" +
          esc(x.name) +
          "</small></div>",
      )
      .join("") +
    '</div></div><p class="ana-foot">Gross profit excludes sales without cost information; losses are shown in red.</p></section>'
  );
}
function inventoryTrend(d) {
  const last = d.keys.at(-1),
    daily = {};
  state.activity.forEach((x) => {
    const k = dayKey(new Date(x.time));
    if (k >= d.keys[0] && k <= last) daily[k] = (daily[k] || 0) + x.delta;
  });
  let running = d.stock;
  const rows = d.keys
    .slice()
    .reverse()
    .map((k) => {
      const v = running;
      running -= daily[k] || 0;
      return { key: k, value: v };
    })
    .reverse();
  return rows;
}
let anaTrendObserver = null;
function anaTrendPanel(d) {
  const points = inventoryTrend(d),
    first = points[0]?.value || 0,
    change = d.stock - first;
  return (
    '<section class="panel ana-trend-panel">' +
    anaHead(
      "Inventory level over time",
      "Estimated closing stock reconstructed from the recorded movement journal",
    ) +
    '<div class="ana-main-stat"><strong>' +
    num(d.stock) +
    " units</strong><span>" +
    (change > 0 ? "+" : "") +
    num(change) +
    ' net change</span></div><canvas id="anaStockTrend" role="img" aria-label="' +
    esc(
      "Closing stock by date: " +
        points.map((p) => p.key + ": " + p.value + " units").join(", "),
    ) +
    '"></canvas><p class="ana-foot">Stock levels reconstructed from retained movements; the vertical axis is zoomed to the observed range.</p></section>'
  );
}
function drawStockTrend() {
  if (anaTrendObserver) {
    anaTrendObserver.disconnect();
    anaTrendObserver = null;
  }
  const canvas = $("#anaStockTrend");
  if (!canvas) return;
  const pts = inventoryTrend(analyticsData());
  function draw() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || !pts.length) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const c = canvas.getContext("2d");
    c.scale(ratio, ratio);
    const l = 46,
      r = 14,
      t = 14,
      b = 35,
      gw = w - l - r,
      gh = h - t - b,
      min0 = Math.min(...pts.map((p) => p.value)),
      max0 = Math.max(...pts.map((p) => p.value)),
      padding = Math.max(2, Math.ceil((max0 - min0) * 0.15));
    const lo = Math.max(0, min0 - padding),
      hi = max0 + padding,
      yy = (v) => t + ((hi - v) / (hi - lo)) * gh,
      xx = (i) => l + (i / Math.max(1, pts.length - 1)) * gw;
    c.font = "11px sans-serif";
    c.fillStyle = "#61736c";
    c.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const v = lo + ((hi - lo) * i) / 4,
        y = yy(v);
      c.beginPath();
      c.strokeStyle = "#e1e9e0";
      c.moveTo(l, y);
      c.lineTo(w - r, y);
      c.stroke();
      c.fillText(String(Math.round(v)), l - 8, y + 4);
    }
    c.beginPath();
    c.moveTo(l, yy(pts[0].value));
    pts.forEach((p, i) => c.lineTo(xx(i), yy(p.value)));
    c.lineTo(w - r, h - b);
    c.lineTo(l, h - b);
    c.closePath();
    const grad = c.createLinearGradient(0, t, 0, h - b);
    grad.addColorStop(0, "#98c98788");
    grad.addColorStop(1, "#98c98711");
    c.fillStyle = grad;
    c.fill();
    c.beginPath();
    pts.forEach((p, i) =>
      i ? c.lineTo(xx(i), yy(p.value)) : c.moveTo(xx(0), yy(p.value)),
    );
    c.strokeStyle = "#24734f";
    c.lineWidth = 2.5;
    c.lineJoin = "round";
    c.stroke();
    c.fillStyle = "#24734f";
    pts.forEach((p, i) => {
      if (i === 0 || i === pts.length - 1 || p.value !== pts[i - 1]?.value) {
        c.beginPath();
        c.arc(xx(i), yy(p.value), 3.5, 0, Math.PI * 2);
        c.fill();
      }
    });
    const ticks = [
      0,
      Math.floor((pts.length - 1) / 3),
      Math.floor(((pts.length - 1) * 2) / 3),
      pts.length - 1,
    ];
    c.fillStyle = "#61736c";
    ticks.forEach((i, j) => {
      c.textAlign = j === 0 ? "left" : j === 3 ? "right" : "center";
      c.fillText(anaDate(new Date(pts[i].key + "T12:00:00Z")), xx(i), h - 12);
    });
  }
  draw();
  if (typeof ResizeObserver !== "undefined") {
    anaTrendObserver = new ResizeObserver(draw);
    anaTrendObserver.observe(canvas);
  }
}
function anaMarket(d) {
  let market = d.market
      .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
      .slice(0, 7),
    max = Math.max(1, ...market.map((x) => Math.abs(x.delta)));
  return (
    '<section class="panel">' +
    anaHead(
      "XFlate price movements",
      "Largest product-level price changes",
      btn("Price intelligence", "price-intelligence", "secondary small"),
    ) +
    (market.length
      ? '<div class="ana-diverge-key"><span>Deflation</span><span>Inflation</span></div><div class="ana-diverge">' +
        market
          .map(
            (x) =>
              '<div class="ana-diverge-row"><div><b>' +
              esc(x.p.name) +
              "</b><small>" +
              esc(x.current.source) +
              '</small></div><div class="ana-diverge-track">' +
              (x.delta < 0
                ? '<i class="neg" style="width:' +
                  (Math.abs(x.delta) / max) * 50 +
                  '%"></i>'
                : '<i class="pos" style="width:' +
                  (x.delta / max) * 50 +
                  '%"></i>') +
              '</div><strong class="' +
              (x.delta > 0 ? "x-rise" : x.delta < 0 ? "x-fall" : "") +
              '">' +
              percent(x.delta) +
              "</strong></div>",
          )
          .join("") +
        "</div>"
      : empty(
          "No price comparisons",
          "Record two market prices for a product.",
        )) +
    "</section>"
  );
}
function analytics() {
  const d = analyticsData(),
    r = risk(),
    purchases = state.purchases.filter((x) => x.status === "Approved"),
    unitsIncoming = purchases.reduce(
      (s, o) => s + o.items.reduce((a, i) => a + i.qty, 0),
      0,
    );
  const pay = d.pay.map(([n, v], i) => [n, v, anaColors[i % anaColors.length]]),
    stockSeg = d.segment.map(([n, v], i) => [
      n,
      v,
      anaColors[i % anaColors.length],
    ]);
  const stockRisk = r
    .slice(0, 6)
    .map((p) => {
      const cover = days(p);
      return (
        "<tr><td>" +
        prod(p) +
        "</td><td>" +
        num(p.stock) +
        "</td><td>" +
        p.velocity +
        "/day</td><td>" +
        chip(
          isFinite(cover) ? Math.ceil(cover) + " days" : "—",
          cover <= 2 ? "critical" : "low",
        ) +
        "</td><td>" +
        num(rec(p)) +
        "</td></tr>"
      );
    })
    .join("");
  let source =
    analyticsMode === "all"
      ? "Sample history + " +
        d.actualCount +
        " recorded transaction" +
        (d.actualCount === 1 ? "" : "s")
      : d.actualCount +
        " recorded transaction" +
        (d.actualCount === 1 ? "" : "s") +
        " only";
  return (
    pageHead(
      "Business analytics",
      "Understand sales, stock health, margins and market price trends.",
      btn("Export analytics", "export-analytics", "primary"),
    ) +
    '<div class="ana-toolbar"><div><b>Performance overview</b><small>' +
    esc(d.keys[0]) +
    " to " +
    esc(d.keys.at(-1)) +
    " · " +
    esc(source) +
    '</small></div><div class="ana-controls"><label>Data source <select class="select" id="anaMode"><option value="all" ' +
    (analyticsMode === "all" ? "selected" : "") +
    '>Demo + recorded</option><option value="recorded" ' +
    (analyticsMode === "recorded" ? "selected" : "") +
    '>Recorded only</option></select></label><label>Period <select class="select" id="anaPeriod"><option value="7" ' +
    (analyticsPeriod === 7 ? "selected" : "") +
    '>Last 7 days</option><option value="30" ' +
    (analyticsPeriod === 30 ? "selected" : "") +
    ">Last 30 days</option></select></label></div></div>" +
    '<div class="metric-grid ana-kpis">' +
    metric(
      "Sales revenue",
      money(d.revenue),
      d.orders + (d.orders === 1 ? " transaction" : " transactions"),
      "₹",
    ) +
    metric("Gross profit", money(d.profit), "Costed sales only", "↗") +
    metric("Gross margin", pct(d.margin), "On costed sales", "%") +
    metric("Units sold", num(d.units), "From itemized transactions", "▱") +
    "</div>" +
    '<div class="ana-grid ana-hero">' +
    anaRevenue(d) +
    '<section class="panel">' +
    anaHead("Payment breakdown", "Revenue share by payment method") +
    anaDonut(pay, money, compact(d.revenue), "Total revenue") +
    "</section></div>" +
    '<div class="ana-grid ana-equally"><section class="panel">' +
    anaHead("Top-selling products", "Ranked by itemized sales revenue") +
    anaRank(
      d.top
        .slice(0, 5)
        .map(([id, x]) => [x.name, x.revenue, num(x.qty) + " units sold"]),
      money,
    ) +
    '</section><section class="panel">' +
    anaHead("Sales by category", "Itemized revenue by product category") +
    anaRank(
      Object.entries(d.cats).sort((a, b) => b[1] - a[1]),
      money,
    ) +
    "</section></div>" +
    '<div class="ana-section-title"><h2>Inventory performance</h2><span>Current inventory snapshot · independent of sales period</span></div><div class="metric-grid">' +
    metric(
      "Inventory cost value",
      money(d.value),
      num(d.stock) + " units on hand",
      "▤",
    ) +
    metric(
      "Potential retail value",
      money(d.retail),
      "At current selling prices",
      "₹",
    ) +
    metric(
      "Products at risk",
      r.length,
      "Below threshold or low coverage",
      "!",
      true,
    ) +
    metric(
      "Incoming stock",
      num(unitsIncoming),
      purchases.length + " approved orders",
      "↻",
    ) +
    "</div>" +
    '<div class="ana-grid ana-equally"><section class="panel">' +
    anaHead("Stock health", "Product count by availability") +
    anaDonut(d.statusGroups, num, num(state.products.length), "Products") +
    '<div class="line"></div><p class="note">' +
    r.length +
    " products also meet predictive restock alert rules.</p>" +
    btn("Review stock alerts", "alerts", "secondary small") +
    '</section><section class="panel">' +
    anaHead(
      "Inventory value by category",
      "Cost value of units currently on hand",
    ) +
    anaDonut(stockSeg, money, compact(d.value), "Stock value") +
    "</section></div>" +
    anaTrendPanel(d) +
    '<div class="ana-grid ana-equally"><section class="panel">' +
    anaHead(
      "Stock movement volume",
      "Absolute units moved in selected period (recorded only)",
    ) +
    anaRank(
      Object.entries(d.events)
        .filter(([k, v]) => v > 0)
        .sort((a, b) => b[1] - a[1]),
      (v) => num(v) + " units",
    ) +
    '</section><section class="panel">' +
    anaHead(
      "Operational indicators",
      "Calculated from current workspace data",
    ) +
    '<div class="ana-operating"><div><span>Average order value</span><strong>' +
    money(d.orders ? d.revenue / d.orders : 0) +
    "</strong></div><div><span>Potential inventory gross margin</span><strong>" +
    pct(d.retail ? ((d.retail - d.value) / d.retail) * 100 : null) +
    "</strong></div><div><span>Out-of-stock rate</span><strong>" +
    pct(
      state.products.length
        ? (d.statusGroups[2][1] / state.products.length) * 100
        : 0,
    ) +
    "</strong></div><div><span>Products with 5%+ price shifts</span><strong>" +
    priceWatch().length +
    "</strong></div></div></section></div>" +
    '<div class="ana-section-title"><h2>Market intelligence</h2><span>XFlate observations · manual or CSV data exchange</span></div>' +
    anaMarket(d) +
    '<section class="panel table-panel ana-risk">' +
    anaHead(
      "Priority replenishment",
      "Stock cover and recommended reorder quantities",
      btn("Purchase orders", "restock", "secondary small"),
    ) +
    (stockRisk
      ? table(
          ["Product", "Stock", "Sales velocity", "Cover", "Reorder"],
          stockRisk,
        )
      : empty("All clear", "No priority stock risks.")) +
    "</section>" +
    '<p class="ana-foot">Demo sales history is illustrative and generated for this analytics view. Recorded sales and stock data update from your browser workspace. ' +
    (d.estimatedCosts
      ? "Some prior recorded sales use estimated unit costs. "
      : "") +
    "Market prices may include clearly labeled sample observations. No live XFlate API or cloud database is connected.</p>"
  );
}
function exportAnalytics() {
  let d = analyticsData();
  csv("stockiq-business-analytics.csv", [
    ["Metric", "Value", "Scope"],
    ["Date range", d.keys[0] + " to " + d.keys.at(-1), analyticsMode],
    ["Sales revenue", d.revenue, "Selected period"],
    ["Gross profit", d.profit, "Costed sales"],
    ["Gross margin %", d.margin, "Costed sales"],
    ["Orders", d.orders, "Selected period"],
    ["Units sold", d.units, "Itemized sales"],
    ["Stock cost value", d.value, "Current stock"],
    ["Inventory retail value", d.retail, "Current stock"],
    ["Products at risk", risk().length, "Current stock"],
    ...d.pay.map(([k, v]) => ["Payment: " + k, v, "Selected period"]),
    ...d.top.map(([k, v]) => [
      "Product: " + v.name,
      v.revenue,
      "Itemized sales",
    ]),
    ...d.segment.map(([k, v]) => ["Inventory: " + k, v, "Current stock"]),
    ...d.market.map((x) => [
      "Market change: " + x.p.name,
      x.delta.toFixed(2) + "%",
      x.current.source,
    ]),
  ]);
  toast("Analytics report exported");
}

function reports() {
  const rev = state.products.reduce((a, p) => a + p.stock * p.cost, 0),
    buckets = {};
  state.products.forEach((p) => {
    buckets[p.cat] = (buckets[p.cat] || 0) + p.stock * p.cost;
  });
  let riskItems = risk();
  return (
    pageHead(
      "Reports",
      "Automatically updated insights from sales and inventory movements.",
      btn("View analytics", "analytics", "secondary") +
        btn("Price report", "x-export", "secondary") +
        btn("Export sales report", "export-report", "primary"),
    ) +
    '<div class="metric-grid">' +
    metric(
      "Monthly revenue",
      money(482650 + salesAdded()),
      "Demo sales history",
      "₹",
    ) +
    metric(
      "Inventory cost value",
      money(rev),
      "Current stock × unit cost",
      "▤",
    ) +
    metric(
      "Potential retail value",
      money(state.products.reduce((a, p) => a + p.price * p.stock, 0)),
      "Current stock × selling price",
      "₹",
    ) +
    metric(
      "At-risk categories",
      new Set(riskItems.map((p) => p.cat)).size,
      riskItems.length + " products to review",
      "!",
      true,
    ) +
    '</div><div class="two-col">' +
    chartHTML() +
    '<section class="panel"><div class="panel-head"><div><h2>Stock value by category</h2><p>Share of current stock at cost</p></div></div><div class="report-list">' +
    Object.entries(buckets)
      .sort((a, b) => b[1] - a[1])
      .map(
        ([k, v]) =>
          '<div class="report-item"><span>' +
          esc(k) +
          '</span><div class="category-bar"><i style="width:' +
          Math.round((v / Math.max(1, rev)) * 100) +
          '%"></i></div><strong>' +
          money(v) +
          "</strong></div>",
      )
      .join("") +
    '</div><div class="line"></div><p class="note">Stock value adjusts when inventory is edited, sold or received.</p></section></div><section class="panel table-panel"><div class="panel-head"><div><h2>Recent sales</h2><p>Demo history and completed transactions</p></div></div>' +
    salesTable() +
    '</section><section class="panel report-downloads"><div class="panel-head"><div><h2>Download reports</h2><p>Generated from current workspace data</p></div></div><div class="report-download-grid"><article><b>Sales transactions</b><p>Invoice history, payment mode and revenue</p>' +
    btn("Export CSV", "export-report", "secondary small") +
    "</article><article><b>Inventory report</b><p>Product quantities, price, cost and risk status</p>" +
    btn("Export CSV", "export-inventory", "secondary small") +
    "</article><article><b>Stock movements</b><p>Changes from sales, receipts and adjustments</p>" +
    btn("Export CSV", "export-activity", "secondary small") +
    "</article></div></section>"
  );
}
function salesTable() {
  return table(
    ["Invoice", "Date", "Customer", "Payment", "Total"],
    state.sales
      .map(
        (s) =>
          "<tr><td><b>" +
          esc(s.id) +
          "</b></td><td>" +
          esc(s.date) +
          "</td><td>" +
          esc(s.customer) +
          "</td><td>" +
          esc(s.method) +
          "</td><td>" +
          money(s.total) +
          "</td></tr>",
      )
      .join(""),
  );
}
function render(p) {
  const changed = main.dataset.activePage !== p;
  main.dataset.activePage = p;
  main.classList.toggle("page-motion", changed);
  page = p;
  $("#crumb").textContent = titles[p];
  document.querySelectorAll(".nav-btn").forEach((n) => {
    n.classList.toggle("active", n.dataset.page === p);
    if (n.dataset.page === p) n.setAttribute("aria-current", "page");
    else n.removeAttribute("aria-current");
  });
  $("#alertCount").textContent = risk().length;
  syncLabel();
  main.innerHTML = {
    overview,
    inventory,
    sales,
    restock,
    alerts,
    reports,
    analytics,
    "price-intelligence": priceIntelligence,
  }[p]();
  if (p === "analytics") drawStockTrend();
  else if (anaTrendObserver) {
    anaTrendObserver.disconnect();
    anaTrendObserver = null;
  }
  if (p === "inventory") inventoryRows();
  if (p === "sales") {
    catalogRows();
    cartContent();
  }
  if (p === "restock") {
    draftSummary();
    purchaseRows();
  }
  $("#sidebar").classList.remove("open");
}
function modal(title, desc, body, footer = "") {
  dialogBody.innerHTML =
    '<div class="dialog-header"><div><h2>' +
    esc(title) +
    "</h2><p>" +
    esc(desc) +
    '</p></div><button class="close" data-action="close-modal" aria-label="Close">×</button></div><div class="line"></div>' +
    body +
    footer;
  if (!dialog.open) dialog.showModal();
}
const foot = (label, action) =>
  '<div class="dialog-footer">' +
  btn("Cancel", "close-modal", "secondary") +
  btn(label, action) +
  "</div>";
function productModal(id) {
  let p = state.products.find((x) => x.id === id) || {
    id:
      "SKU-" +
      Math.max(
        1000,
        ...state.products.map((x) => parseInt(x.id.split("-")[1]) || 0),
      ) +
      1,
    name: "",
    cat: "Accessories",
    stock: 0,
    price: 0,
    cost: 0,
    velocity: 1,
    min: 10,
  };
  if (!id)
    p.id =
      "SKU-" +
      (Math.max(
        1000,
        ...state.products.map((x) => parseInt(x.id.split("-")[1]) || 0),
      ) +
        1);
  modal(
    id ? "Edit product" : "Add a product",
    "Update product details and stock thresholds.",
    '<form id="productForm" data-id="' +
      esc(id || "") +
      '" class="form-grid"><label class="field full-field">Product name<input class="input" name="name" value="' +
      esc(p.name) +
      '" required maxlength="70" placeholder="e.g. USB-C Cable"></label><label class="field">SKU<input class="input" name="sku" value="' +
      esc(p.id) +
      '" readonly></label><label class="field">Category<select name="cat" class="select">' +
      ["Accessories", "Electronics", "Stationery", "Home & office", "Other"]
        .map(
          (c) =>
            "<option " +
            (p.cat === c ? "selected" : "") +
            ">" +
            c +
            "</option>",
        )
        .join("") +
      "</select></label>" +
      [
        ["stock", "Units in stock"],
        ["price", "Selling price (₹)"],
        ["cost", "Unit cost (₹)"],
        ["velocity", "Avg. units sold per day"],
        ["min", "Minimum stock"],
      ]
        .map(
          ([k, l]) =>
            '<label class="field">' +
            l +
            '<input type="number" class="input" name="' +
            k +
            '" min="0" max="9999999" step="' +
            (k === "velocity" ? "0.1" : "1") +
            '" value="' +
            p[k] +
            '" required></label>',
        )
        .join("") +
      "</form>",
    foot(id ? "Save changes" : "Add product", "save-product"),
  );
}
function adjustModal(id) {
  let p = state.products.find((x) => x.id === id);
  if (!p) return;
  modal(
    "Adjust stock",
    p.name + " · " + p.id,
    '<form id="adjustForm" data-id="' +
      esc(id) +
      '"><label class="field">New quantity on hand<input type="number" class="input" name="stock" min="0" max="9999999" step="1" value="' +
      p.stock +
      '" required></label><p class="note">Current stock: ' +
      p.stock +
      " units. This directly updates your inventory and forecast.</p></form>",
    foot("Update stock", "save-adjust"),
  );
}
function showSearch() {
  modal(
    "Search products",
    "Find any item by name or SKU.",
    '<input class="input" style="width:100%" id="modalSearch" placeholder="Search for a product..." type="search" aria-label="Search products"><div id="modalSearchResults" class="notification-list"></div>',
  );
  searchResults("");
  $("#modalSearch").focus();
}
function searchResults(q) {
  let el = $("#modalSearchResults");
  if (!el) return;
  let r = state.products
    .filter((p) =>
      (p.name + " " + p.id).toLowerCase().includes(q.toLowerCase()),
    )
    .slice(0, 10);
  el.innerHTML =
    r
      .map(
        (p) =>
          '<div class="alert-item"><div>' +
          prod(p) +
          '</div><button class="btn secondary small" data-action="search-edit" data-id="' +
          esc(p.id) +
          '">Open</button></div>',
      )
      .join("") || empty("No results", "Try a different term.");
}
function notificationModal() {
  modal(
    "Stock alerts",
    risk().length + " products need attention.",
    '<div class="notification-list">' +
      (risk()
        .map(
          (p) =>
            '<div class="alert-item"><div><b>' +
            esc(p.name) +
            "</b><p>" +
            p.stock +
            " available · " +
            (p.stock === 0
              ? "Out of stock"
              : isFinite(days(p))
                ? Math.ceil(days(p)) + " days of cover"
                : "No daily sales recorded") +
            '</p></div><button class="btn secondary small" data-action="quick-restock" data-id="' +
            esc(p.id) +
            '">Review</button></div>',
        )
        .join("") || empty("All clear", "No current stock alerts.")) +
      "</div>",
    '<div class="dialog-footer">' + btn("View all alerts", "alerts") + "</div>",
  );
}
function confirmSale() {
  const items = state.products
    .filter((p) => state.cart[p.id] > 0)
    .map((p) => ({
      id: p.id,
      name: p.name,
      qty: state.cart[p.id],
      price: p.price,
      cost: p.cost,
      cat: p.cat,
    }));
  if (!items.length) return;
  for (const i of items) {
    if (i.qty > state.products.find((p) => p.id === i.id).stock) {
      toast("Not enough stock for " + i.name);
      return;
    }
  }
  let customer = $("#customer")?.value.trim() || "Walk-in",
    method = $("#payment")?.value || "UPI",
    total = cartTotal(),
    id = "INV-" + state.counter++;
  for (const i of items) {
    const p = state.products.find((p) => p.id === i.id);
    updateStock(p, p.stock - i.qty, "Sale", id);
  }
  state.sales.unshift({
    id,
    date: dateStr(new Date()),
    timestamp: new Date().toISOString(),
    customer,
    method,
    total,
    items,
  });
  state.cart = {};
  activeDraftInitialized = false;
  save();
  render("sales");
  modal(
    "Sale completed",
    "",
    '<div class="success-content"><div class="success-mark">✓</div><h2>' +
      money(total) +
      " received</h2><p>" +
      esc(id) +
      " · " +
      esc(customer) +
      " · " +
      esc(method) +
      '</p><p class="note">Inventory has been updated. This is a simulated payment.</p></div><div class="dialog-footer">' +
      btn("Download receipt", "receipt", "secondary", 'data-id="' + id + '"') +
      btn("New sale", "close-modal") +
      "</div>",
  );
  toast("Sale recorded and stock updated");
}
function approveOrder() {
  const items = draftItems();
  if (!items.length) return;
  let id = "PO-" + state.poCounter++,
    total = items.reduce((a, i) => a + i.qty * i.unitCost, 0);
  state.purchases.unshift({
    id,
    date: dateStr(new Date()),
    items,
    total,
    status: "Approved",
  });
  items.forEach((i) => {
    if (selectedDraft[i.id]) selectedDraft[i.id].enabled = false;
  });
  save();
  render("restock");
  modal(
    "Purchase order approved",
    "",
    '<div class="success-content"><div class="success-mark">✓</div><h2>' +
      esc(id) +
      " is ready</h2><p>" +
      items.reduce((a, i) => a + i.qty, 0) +
      " units · Estimated " +
      money(total) +
      '</p><p class="note">The order was saved locally. Mark it received after the supplier delivers the products.</p></div><div class="dialog-footer">' +
      btn("View order", "close-modal") +
      "</div>",
  );
  toast("Purchase order approved");
}
function csv(filename, rows) {
  let data = rows
    .map((r) =>
      r.map((v) => '"' + String(v ?? "").replace(/"/g, '""') + '"').join(","),
    )
    .join("\n");
  download(filename, data, "text/csv;charset=utf-8");
}
function download(name, data, type) {
  let url = URL.createObjectURL(new Blob([data], { type })),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function receipt(id) {
  let s = state.sales.find((s) => s.id === id);
  if (!s) return;
  download(
    id + ".txt",
    "STOCKIQ — METRO RETAIL\n" +
      s.id +
      "  " +
      s.date +
      "\nCustomer: " +
      s.customer +
      "\nPayment: " +
      s.method +
      "\n\n" +
      s.items
        .map((i) => i.name + " × " + i.qty + "  " + money(i.qty * i.price))
        .join("\n") +
      "\n\nTOTAL " +
      money(s.total) +
      "\nDemo receipt",
    "text/plain",
  );
}
function action(a, id) {
  const p = state.products.find((x) => x.id === id);
  switch (a) {
    case "reset-demo":
      modal(
        "Reset demo workspace?",
        "This resets only StockIQ data stored in this browser.",
        "<p>Restore the original products, example sales and stock alerts for a fresh presentation. Your current demo orders and edits will be removed.</p>",
        foot("Reset demo", "confirm-reset"),
      );
      break;
    case "confirm-reset": {
      const url = state.xflateUrl || defaultXflateUrl;
      state = {
        xflateUrl: url,
        products: structuredClone(seeds),
        sales: structuredClone(seedSales),
        purchases: [],
        activity: [],
        cart: { "SKU-1001": 2, "SKU-1002": 1 },
        counter: 1272,
        poCounter: 1042,
      };
      activeDraftInitialized = false;
      selectedDraft = {};
      filters = { search: "", cat: "all", status: "all", sort: "name" };
      billingSearch = "";
      save();
      dialog.close();
      go("overview");
      toast("Demo workspace reset");
      break;
    }
    case "analytics":
    case "price-intelligence":
    case "overview":
    case "inventory":
    case "sales":
    case "restock":
    case "alerts":
    case "reports":
      if (dialog.open) dialog.close();
      go(a);
      break;
    case "export-analytics":
      exportAnalytics();
      break;
    case "x-view":
      priceSku = id;
      render("price-intelligence");
      $(".x-price-detail")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      break;
    case "x-edit-product":
      productModal(id);
      break;
    case "x-settings":
      xSettings();
      break;
    case "x-save-settings": {
      const f = $("#xSettingsForm");
      if (!f.reportValidity()) return;
      const u = validURL(new FormData(f).get("url"));
      if (!u) {
        toast("Enter a valid HTTP or HTTPS website");
        return;
      }
      state.xflateUrl = u;
      save();
      dialog.close();
      render(page);
      toast("Website link saved");
      break;
    }
    case "x-record":
      xRecord();
      break;
    case "x-save-record": {
      const f = $("#xRecordForm");
      if (!f.reportValidity()) return;
      const d = new FormData(f);
      setObservation({
        sku: d.get("sku"),
        date: d.get("date"),
        price: +d.get("price"),
        source: d.get("source").trim() || "Manual price observation",
      });
      priceSku = d.get("sku");
      save();
      dialog.close();
      render(page);
      toast("Price observation recorded");
      break;
    }
    case "x-import":
      xImport();
      break;
    case "x-import-save": {
      const f = $("#xImportForm");
      if (!f.reportValidity()) return;
      try {
        const r = parsePriceCSV(new FormData(f).get("csv"));
        if (!r.length) throw Error("No observations found.");
        r.forEach(setObservation);
        priceSku = r[0].sku;
        save();
        dialog.close();
        render(page);
        toast(r.length + " price observations imported");
      } catch (e) {
        $("#xImportError").textContent = e.message;
      }
      break;
    }
    case "x-template":
      csv("xflate-stockiq-template.csv", [
        ["sku", "date", "price"],
        [
          state.products[0]?.id || "SKU-1001",
          isoDate(new Date()),
          state.products[0]?.price || 299,
        ],
      ]);
      break;
    case "x-export":
      csv("stockiq-xflate-price-report.csv", [
        [
          "SKU",
          "Product",
          "First date",
          "First price",
          "Latest date",
          "Latest observed price",
          "Change %",
          "Source",
          "Stock",
        ],
        ...state.products.map((p) => {
          const x = priceData(p);
          return [
            p.id,
            p.name,
            x.base?.date,
            x.base?.price,
            x.current?.date,
            x.current?.price,
            x.delta?.toFixed(2),
            x.current?.source,
            p.stock,
          ];
        }),
      ]);
      toast("Price report exported");
      break;
    case "new-sale":
      go("sales");
      break;
    case "add-product":
      productModal();
      break;
    case "edit-product":
    case "search-edit":
      productModal(id);
      break;
    case "adjust-stock":
      adjustModal(id);
      break;
    case "close-modal":
      dialog.close();
      break;
    case "save-product": {
      let form = $("#productForm");
      if (!form.reportValidity()) return;
      let d = new FormData(form),
        np = {
          id: d.get("sku"),
          name: d.get("name").trim(),
          cat: d.get("cat"),
          stock: +d.get("stock"),
          price: +d.get("price"),
          cost: +d.get("cost"),
          velocity: +d.get("velocity"),
          min: +d.get("min"),
        };
      if (!np.name) return;
      let idx = state.products.findIndex((p) => p.id === form.dataset.id);
      if (idx >= 0) {
        const old = state.products[idx];
        if (old.stock !== np.stock)
          record("Product edit", np, old.stock, np.stock, "Manual");
        state.products[idx] = np;
      } else {
        state.products.push(np);
        record("Product added", np, 0, np.stock, "Manual");
      }
      state.cart[np.id] = Math.min(state.cart[np.id] || 0, np.stock);
      activeDraftInitialized = false;
      save();
      dialog.close();
      render(page);
      toast(
        idx >= 0 ? "Product details updated" : "Product added to inventory",
      );
      break;
    }
    case "save-adjust": {
      let form = $("#adjustForm");
      if (!form.reportValidity()) return;
      let x = state.products.find((p) => p.id === form.dataset.id);
      updateStock(
        x,
        +new FormData(form).get("stock"),
        "Stock adjustment",
        "Manual",
      );
      state.cart[x.id] = Math.min(state.cart[x.id] || 0, x.stock);
      activeDraftInitialized = false;
      save();
      dialog.close();
      render(page);
      toast("Stock quantity updated");
      break;
    }
    case "add-cart":
      if (p && (state.cart[id] || 0) < p.stock) {
        state.cart[id] = (state.cart[id] || 0) + 1;
        save();
        render("sales");
      }
      break;
    case "minus-cart":
      if (state.cart[id]) {
        state.cart[id]--;
        save();
        render("sales");
      }
      break;
    case "clear-cart":
      state.cart = {};
      save();
      render("sales");
      toast("Cart cleared");
      break;
    case "checkout":
      confirmSale();
      break;
    case "quick-restock":
      activeDraftInitialized = false;
      if (dialog.open) dialog.close();
      go("restock");
      break;
    case "refresh-restock":
      activeDraftInitialized = false;
      render("restock");
      toast("Recommendations recalculated");
      break;
    case "approve-po":
      approveOrder();
      break;
    case "receive-po": {
      let o = state.purchases.find((o) => o.id === id);
      if (!o || o.status === "Received") return;
      for (const it of o.items) {
        let p = state.products.find((p) => p.id === it.id);
        if (p) updateStock(p, p.stock + it.qty, "Purchase received", o.id);
      }
      o.status = "Received";
      activeDraftInitialized = false;
      save();
      render(page);
      toast("Purchase received and inventory increased");
      break;
    }
    case "purchase-history":
      $("#purchaseRows")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      break;
    case "sales-history":
      modal(
        "Sales history",
        "Recent invoices saved to this workspace.",
        salesTable(),
      );
      break;
    case "receipt":
      receipt(id);
      break;
    case "export-inventory":
      csv("stockiq-inventory.csv", [
        [
          "SKU",
          "Product",
          "Category",
          "Stock",
          "Price",
          "Cost",
          "Daily sales",
          "Minimum stock",
          "Status",
        ],
        ...state.products.map((p) => [
          p.id,
          p.name,
          p.cat,
          p.stock,
          p.price,
          p.cost,
          p.velocity,
          p.min,
          status(p)[0],
        ]),
      ]);
      toast("Inventory exported");
      break;
    case "export-activity":
      csv("stockiq-stock-movements.csv", [
        [
          "Timestamp",
          "SKU",
          "Product",
          "Event",
          "Before",
          "After",
          "Change",
          "Reference",
        ],
        ...state.activity.map((x) => [
          x.time,
          x.sku,
          x.product,
          x.type,
          x.before,
          x.after,
          x.delta,
          x.reference,
        ]),
      ]);
      toast("Stock movement report exported");
      break;
    case "export-report":
      csv("stockiq-sales-report.csv", [
        ["Invoice", "Date", "Customer", "Payment", "Total"],
        ...state.sales.map((s) => [
          s.id,
          s.date,
          s.customer,
          s.method,
          s.total,
        ]),
      ]);
      toast("Sales report exported");
      break;
  }
}
document.addEventListener("click", (e) => {
  let nav = e.target.closest("[data-page]");
  if (nav) {
    go(nav.dataset.page);
    return;
  }
  let b = e.target.closest("[data-action]");
  if (b && !b.disabled) {
    action(b.dataset.action, b.dataset.id);
    return;
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "inventorySearch") {
    filters.search = e.target.value;
    inventoryRows();
  }
  if (e.target.id === "billingSearch") {
    billingSearch = e.target.value;
    catalogRows();
  }
  if (e.target.id === "modalSearch") searchResults(e.target.value);
  if (e.target.dataset.draftQty) {
    let id = e.target.dataset.draftQty;
    selectedDraft[id].qty = Math.max(
      0,
      Math.min(99999, Math.floor(+e.target.value || 0)),
    );
    draftSummary();
  }
});
document.addEventListener("change", (e) => {
  let id = e.target.id;
  if (id === "catFilter") {
    filters.cat = e.target.value;
    inventoryRows();
  }
  if (id === "statusFilter") {
    filters.status = e.target.value;
    inventoryRows();
  }
  if (id === "sortFilter") {
    filters.sort = e.target.value;
    inventoryRows();
  }
  if (id === "anaPeriod") {
    analyticsPeriod = +e.target.value;
    render(page);
  }
  if (id === "anaMode") {
    analyticsMode = e.target.value;
    render(page);
  }
  if (id === "xSku") {
    priceSku = e.target.value;
    render(page);
  }
  if (id === "xPriceFilter") {
    priceFilter = e.target.value;
    render(page);
  }
  if (id === "period") {
    period = e.target.value;
    render(page);
  }
  if (e.target.dataset.draftCheck) {
    selectedDraft[e.target.dataset.draftCheck].enabled = e.target.checked;
    draftSummary();
  }
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "productForm") action("save-product");
  if (e.target.id === "adjustForm") action("save-adjust");
  if (e.target.id === "xRecordForm") action("x-save-record");
  if (e.target.id === "xSettingsForm") action("x-save-settings");
  if (e.target.id === "xImportForm") action("x-import-save");
});
$("#menuToggle").addEventListener("click", () =>
  $("#sidebar").classList.toggle("open"),
);
$("#globalSearch").addEventListener("click", showSearch);
$("#notifications").addEventListener("click", notificationModal);
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    showSearch();
  }
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
route();
updateClock();
setInterval(updateClock, 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateClock();
});
