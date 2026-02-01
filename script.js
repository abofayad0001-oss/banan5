const DEFAULT_PRODUCTS = [
  { id: 1, name: "كوتشي Banan Runner - أزرق", price: 950, size: "38-46", category: "رياضي", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=70" },
  { id: 2, name: "كوتشي Banan Street - أبيض", price: 890, size: "38-46", category: "سنيكرز", image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=1200&q=70" },
  { id: 3, name: "كوتشي Banan Flex - أسود", price: 920, size: "38-46", category: "كاجوال", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=70" },
  { id: 4, name: "كوتشي Banan Pro - كحلي", price: 990, size: "39-46", category: "رياضي", image: "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?auto=format&fit=crop&w=1200&q=70" },
  { id: 5, name: "كوتشي Banan Air - أبيض/أسود", price: 975, size: "38-46", category: "سنيكرز", image: "https://images.unsplash.com/photo-1626379616459-b2ce1d9decbc?auto=format&fit=crop&w=1200&q=70" },
  { id: 6, name: "كوتشي Banan Sport - أحمر", price: 940, size: "38-46", category: "رياضي", image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=1200&q=70" },
  { id: 7, name: "كوتشي Banan Daily - أبيض", price: 880, size: "38-45", category: "كاجوال", image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=1200&q=70" },
  { id: 8, name: "كوتشي Banan Street 2 - رمادي", price: 910, size: "38-46", category: "سنيكرز", image: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=1200&q=70" },
  { id: 9, name: "كوتشي Banan RunX - أسود", price: 995, size: "39-46", category: "رياضي", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&q=70" },
  { id: 10, name: "كوتشي Banan Glide - أبيض/رمادي", price: 970, size: "38-46", category: "كاجوال", image: "https://images.unsplash.com/photo-1465453869711-7e174808ace9?auto=format&fit=crop&w=1200&q=70" },
  { id: 11, name: "كوتشي Banan Classic - أبيض", price: 900, size: "38-46", category: "سنيكرز", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=70" },
  { id: 12, name: "كوتشي Banan Prime - أسود مطفي", price: 1020, size: "39-46", category: "سنيكرز", image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=1200&q=70" },
  { id: 13, name: "كوتشي Banan Edge - أسود/أبيض", price: 1000, size: "39-46", category: "رياضي", image: "https://images.unsplash.com/photo-1586525198428-225f6f12cff5?auto=format&fit=crop&w=1200&q=70" },
  { id: 14, name: "كوتشي Banan Urban - كحلي", price: 960, size: "38-46", category: "كاجوال", image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=70" },
  { id: 15, name: "كوتشي Banan Wave - أزرق فاتح", price: 955, size: "38-46", category: "رياضي", image: "https://images.unsplash.com/photo-1549298916-f52d724204b4?auto=format&fit=crop&w=1200&q=70" },
  { id: 16, name: "كوتشي Banan Sprint - أبيض", price: 935, size: "38-46", category: "رياضي", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=70" },
  { id: 17, name: "كوتشي Banan Street 3 - أسود", price: 905, size: "38-46", category: "سنيكرز", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=70" },
  { id: 18, name: "كوتشي Banan Lite - رمادي فاتح", price: 875, size: "38-46", category: "كاجوال", image: "https://images.unsplash.com/photo-1528701800489-20be3c80a13c?auto=format&fit=crop&w=1200&q=70" },
  { id: 19, name: "كوتشي Banan Classic 2 - أبيض/أسود", price: 965, size: "38-46", category: "سنيكرز", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=70" },
  { id: 20, name: "كوتشي Banan Urban 2 - كحلي", price: 985, size: "38-46", category: "كاجوال", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&q=70" }
];

let products = [];
let editingProductId = null;

const els = {
  productsGrid: document.getElementById("productsGrid"),
  searchInput: document.getElementById("searchInput"),
  sortSelect: document.getElementById("sortSelect"),

  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  closeCartBackdrop: document.getElementById("closeCartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  openAdminBtn: document.getElementById("openAdminBtn"),
  closeAdminBtn: document.getElementById("closeAdminBtn"),
  closeAdminBackdrop: document.getElementById("closeAdminBackdrop"),
  adminDrawer: document.getElementById("adminDrawer"),

  adminForm: document.getElementById("adminForm"),
  adminHint: document.getElementById("adminHint"),
  adminProducts: document.getElementById("adminProducts"),
  adminCount: document.getElementById("adminCount"),
  adminResetBtn: document.getElementById("adminResetBtn"),

  cartItems: document.getElementById("cartItems"),
  cartTotal: document.getElementById("cartTotal"),
  cartCount: document.getElementById("cartCount"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  checkoutHint: document.getElementById("checkoutHint"),

  contactForm: document.getElementById("contactForm"),
  contactHint: document.getElementById("contactHint"),

  year: document.getElementById("year"),
};

let cart = loadCart();

function isLikelyServer() {
  return location.protocol.startsWith("http");
}

async function apiGetProducts() {
  const res = await fetch("api/products.php", { cache: "no-store" });
  if (!res.ok) throw new Error("products_get_failed");
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

async function apiAddProduct(payload) {
  const res = await fetch("api/products.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || "products_post_failed");
  return data;
}

async function apiDeleteProduct(id) {
  const res = await fetch("api/products.php", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || "products_delete_failed");
  return true;
}

async function apiUploadImage(file) {
  const fd = new FormData();
  fd.append("image", file);
  const res = await fetch("api/upload.php", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || "upload_failed");
  if (!data?.url) throw new Error("upload_no_url");
  return String(data.url);
}

function normalizeProducts(list) {
  const cleaned = (Array.isArray(list) ? list : []).map((p) => ({
    id: Number(p?.id) || 0,
    name: String(p?.name || "").trim(),
    price: Number(p?.price) || 0,
    size: String(p?.size || "").trim(),
    category: String(p?.category || "").trim(),
    image: p?.image ? String(p.image) : null,
  }));
  return cleaned.filter((p) => p.id > 0 && p.name && p.price > 0);
}

async function loadProducts() {
  if (isLikelyServer()) {
    try {
      const list = await apiGetProducts();
      const normalized = normalizeProducts(list);
      if (normalized.length > 0) return normalized;
      return structuredClone(DEFAULT_PRODUCTS);
    } catch {
      return structuredClone(DEFAULT_PRODUCTS);
    }
  }
  return structuredClone(DEFAULT_PRODUCTS);
}

function loadSettings() {
  try {
    const raw = localStorage.getItem("banan_settings");
    if (!raw) return { whatsapp: "", pin: "" };
    const parsed = JSON.parse(raw);
    return {
      whatsapp: String(parsed?.whatsapp || ""),
      pin: String(parsed?.pin || ""),
    };
  } catch {
    return { whatsapp: "", pin: "" };
  }
}

function saveSettings(settings) {
  localStorage.setItem("banan_settings", JSON.stringify(settings));
}

let settings = loadSettings();
settings.whatsapp = settings.whatsapp || "201124043956";
saveSettings(settings);

function formatPrice(n) {
  return new Intl.NumberFormat("ar-EG").format(n);
}

function saveCart() {
  localStorage.setItem("banan_cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    const raw = localStorage.getItem("banan_cart");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function cartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
}

function openCart() {
  els.cartDrawer.classList.add("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  renderCart();
}

function closeCart() {
  els.cartDrawer.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
}

function openAdmin() {
  els.adminDrawer.classList.add("is-open");
  els.adminDrawer.setAttribute("aria-hidden", "false");
  renderAdminList();
  els.adminHint.textContent = "";
}

function closeAdmin() {
  els.adminDrawer.classList.remove("is-open");
  els.adminDrawer.setAttribute("aria-hidden", "true");
  closeEditModal();
}

function openEditModal(id) {
  const p = products.find(x => Number(x.id) === Number(id));
  if (!p) return;
  editingProductId = Number(p.id);
  els.editProductSummary.innerHTML = `
    <span class="edit-product-summary__name">${escapeHtml(p.name)}</span>
    <span class="edit-product-summary__sub">${formatPrice(p.price)} ج.م • ${escapeHtml(p.category)} • ${escapeHtml(p.size)}</span>
  `;
  els.editModal.classList.add("is-open");
  els.editModal.setAttribute("aria-hidden", "false");
}

function closeEditModal() {
  els.editModal.classList.remove("is-open");
  els.editModal.setAttribute("aria-hidden", "true");
  editingProductId = null;
}

function addToCart(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;

  const existing = cart.find(x => x.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  }
  saveCart();
  syncCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(x => x.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== productId);
  }
  saveCart();
  syncCartUI();
  renderCart();
}

function removeItem(productId) {
  cart = cart.filter(x => x.id !== productId);
  saveCart();
  syncCartUI();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  syncCartUI();
  renderCart();
}

function syncCartUI() {
  els.cartCount.textContent = String(cartCount());
  els.cartTotal.textContent = formatPrice(cartTotal());
}

function renderProducts() {
  const q = (els.searchInput.value || "").trim().toLowerCase();
  const sort = els.sortSelect.value;

  let list = products.filter(p => String(p.name || "").toLowerCase().includes(q));

  if (sort === "priceAsc") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "priceDesc") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "nameAsc") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "ar"));

  els.productsGrid.innerHTML = list.map(p => `
    <article class="card">
      ${p.image ? `<img class="card__img card__img--real" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />` : `<div class="card__img" aria-hidden="true"></div>`}
      <div class="card__body">
        <h3 class="card__title">${escapeHtml(p.name)}</h3>
        <div class="card__meta">
          <div class="price">${formatPrice(p.price)} <span class="currency">ج.م</span></div>
          <div class="tag">${escapeHtml(p.category)} • مقاس ${escapeHtml(p.size)}</div>
        </div>
      </div>
      <div class="card__actions">
        <button class="btn btn--primary" type="button" data-add="${p.id}">أضف للسلة</button>
        <button class="btn" type="button" data-buy="${p.id}">اشتري الآن</button>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  if (cart.length === 0) {
    els.cartItems.innerHTML = `<p class="hint">السلة فاضية. اختار منتج واضغط "أضف للسلة".</p>`;
    els.checkoutHint.textContent = "";
    syncCartUI();
    return;
  }

  els.cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item__top">
        <div>
          <div class="cart-item__name">${escapeHtml(item.name)}</div>
          <div class="cart-item__sub">${formatPrice(item.price)} ج.م للقطعة</div>
        </div>
        <button class="btn remove" type="button" data-remove="${item.id}">حذف</button>
      </div>

      <div class="cart-item__controls">
        <div class="qty">
          <button type="button" aria-label="تقليل" data-qty="${item.id}" data-delta="-1">-</button>
          <span>${item.qty}</span>
          <button type="button" aria-label="زيادة" data-qty="${item.id}" data-delta="1">+</button>
        </div>
        <div class="price">${formatPrice(item.qty * item.price)} <span class="currency">ج.م</span></div>
      </div>
    </div>
  `).join("");

  els.checkoutHint.textContent = "";
  syncCartUI();
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function onGridClick(e) {
  const addId = e.target?.getAttribute?.("data-add");
  const buyId = e.target?.getAttribute?.("data-buy");
  if (addId) {
    addToCart(Number(addId));
    return;
  }
  if (buyId) {
    addToCart(Number(buyId));
    openCart();
  }
}

function onCartClick(e) {
  const removeId = e.target?.getAttribute?.("data-remove");
  if (removeId) {
    removeItem(Number(removeId));
    return;
  }

  const qtyId = e.target?.getAttribute?.("data-qty");
  const delta = e.target?.getAttribute?.("data-delta");
  if (qtyId && delta) {
    changeQty(Number(qtyId), Number(delta));
  }
}

function normalizeWhatsapp(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length >= 10) return "2" + digits;
  return digits;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read_failed"));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });
}

function nextProductId() {
  const maxId = products.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0);
  return maxId + 1;
}

function renderAdminList() {
  els.adminCount.textContent = String(products.length);
  els.adminProducts.innerHTML = products.map(p => `
    <div class="admin-row">
      ${p.image ? `<img class="admin-row__thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />` : `<div class="card__img" aria-hidden="true"></div>`}
      <div class="admin-row__top">
        <div>
          <div class="admin-row__name">${escapeHtml(p.name)}</div>
          <div class="admin-row__sub">${formatPrice(p.price)} ج.م • ${escapeHtml(p.category)} • ${escapeHtml(p.size)}</div>
        </div>
        <span class="tag">#${escapeHtml(p.id)}</span>
      </div>
      <div class="admin-row__actions">
        <button class="btn" type="button" data-admin-edit="${p.id}">تعديل</button>
        <button class="btn remove" type="button" data-admin-del="${p.id}">حذف</button>
      </div>
    </div>
  `).join("");
}

async function onAdminSubmit(e) {
  e.preventDefault();
  const fd = new FormData(els.adminForm);
  const pin = String(fd.get("pin") || "").trim();
  const whatsapp = normalizeWhatsapp(fd.get("whatsapp"));
  const name = String(fd.get("name") || "").trim();
  const price = Number(fd.get("price") || 0);
  const category = String(fd.get("category") || "").trim();
  const size = String(fd.get("size") || "").trim();
  const file = fd.get("image");

  if (!pin || !whatsapp || !name || !price || !category || !size) {
    els.adminHint.textContent = "من فضلك املا كل البيانات.";
    return;
  }

  if (settings.pin && pin !== settings.pin) {
    els.adminHint.textContent = "رمز الدخول غير صحيح.";
    return;
  }

  if (!settings.pin) {
    settings.pin = pin;
  }
  settings.whatsapp = whatsapp;
  saveSettings(settings);

  try {
    let imageUrl = null;
    if (file instanceof File && file.size > 0) {
      if (!isLikelyServer()) {
        els.adminHint.textContent = "ارفع الموقع على localhost (XAMPP) علشان رفع الصور يشتغل.";
        return;
      }
      imageUrl = await apiUploadImage(file);
    }

    const created = await apiAddProduct({ name, price, category, size, image: imageUrl });
    products = normalizeProducts([created, ...products]);
    renderProducts();
    renderAdminList();
    els.adminHint.textContent = "تم الحفظ.";
    els.adminForm.reset();
  } catch {
    els.adminHint.textContent = "تعذر حفظ المنتج. تأكد إنك فاتح على localhost.";
  }
}

function onAdminProductsClick(e) {
  const editId = e.target?.getAttribute?.("data-admin-edit");
  if (editId) {
    openEditModal(Number(editId));
    return;
  }

  const delId = e.target?.getAttribute?.("data-admin-del");
  if (!delId) return;
  const id = Number(delId);
  if (!isLikelyServer()) {
    els.adminHint.textContent = "الحذف محتاج تشغيل على localhost.";
    return;
  }
  apiDeleteProduct(id)
    .then(() => {
      products = products.filter(p => Number(p.id) !== id);
      renderProducts();
      renderAdminList();
      els.adminHint.textContent = "تم الحذف.";
    })
    .catch(() => {
      els.adminHint.textContent = "تعذر الحذف.";
    });
}

function onEditModalDelete() {
  if (editingProductId == null) return;
  if (!isLikelyServer()) {
    els.adminHint.textContent = "الحذف محتاج تشغيل على localhost.";
    return;
  }
  const id = editingProductId;
  apiDeleteProduct(id)
    .then(() => {
      products = products.filter(p => Number(p.id) !== id);
      closeEditModal();
      renderProducts();
      renderAdminList();
      els.adminHint.textContent = "تم الحذف.";
    })
    .catch(() => {
      els.adminHint.textContent = "تعذر الحذف.";
    });
}

function adminResetDefaults() {
  els.adminHint.textContent = "استخدم ملف data/products.json لتحديد المنتجات الافتراضية.";
}

function submitContact(e) {
  e.preventDefault();
  const fd = new FormData(els.contactForm);
  const name = String(fd.get("name") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  const message = String(fd.get("message") || "").trim();

  if (!name || !phone || !message) {
    els.contactHint.textContent = "من فضلك املا البيانات كلها.";
    return;
  }
  els.contactHint.textContent = "تم الإرسال (تجريبي). هنرد عليك قريبًا.";
  els.contactForm.reset();
}

async function init() {
  els.year.textContent = String(new Date().getFullYear());

  try {
    products = await loadProducts();
  } catch {
    products = structuredClone(DEFAULT_PRODUCTS);
  }
  renderProducts();
  syncCartUI();

  els.searchInput.addEventListener("input", renderProducts);
  els.sortSelect.addEventListener("change", renderProducts);
  els.productsGrid.addEventListener("click", onGridClick);

  els.openCartBtn.addEventListener("click", openCart);
  els.closeCartBtn.addEventListener("click", closeCart);
  els.closeCartBackdrop.addEventListener("click", closeCart);

  els.openAdminBtn.addEventListener("click", (e) => { e.preventDefault(); openAdmin(); });
  els.closeAdminBtn.addEventListener("click", closeAdmin);
  els.closeAdminBackdrop.addEventListener("click", closeAdmin);
  els.adminForm.addEventListener("submit", onAdminSubmit);
  els.adminProducts.addEventListener("click", onAdminProductsClick);
  els.adminResetBtn.addEventListener("click", adminResetDefaults);

  els.closeEditModalBtn.addEventListener("click", closeEditModal);
  els.closeEditModalBackdrop.addEventListener("click", closeEditModal);
  els.editModalCloseBtn.addEventListener("click", closeEditModal);
  els.editModalDeleteBtn.addEventListener("click", onEditModalDelete);

  els.cartItems.addEventListener("click", onCartClick);
  els.clearCartBtn.addEventListener("click", clearCart);
  // checkoutBtn is a link to checkout.html

  els.contactForm.addEventListener("submit", submitContact);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeEditModal(); closeCart(); closeAdmin(); }
  });
}

init();
