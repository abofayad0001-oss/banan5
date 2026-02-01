const els = {
  orderItems: document.getElementById("orderItems"),
  orderTotal: document.getElementById("orderTotal"),
  checkoutCount: document.getElementById("checkoutCount"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutHint: document.getElementById("checkoutHint"),
  clearBtn: document.getElementById("clearBtn"),
  year: document.getElementById("year"),
};

function formatPrice(n) {
  return new Intl.NumberFormat("ar-EG").format(n);
}

function loadCart() {
  try {
    const raw = localStorage.getItem("banan_cart");
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("banan_cart", JSON.stringify(cart));
}

function loadSettings() {
  try {
    const raw = localStorage.getItem("banan_settings");
    if (!raw) return { whatsapp: "" };
    const parsed = JSON.parse(raw);
    return { whatsapp: String(parsed?.whatsapp || "") };
  } catch {
    return { whatsapp: "" };
  }
}

function normalizeWhatsapp(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length >= 10) {
    return "2" + digits;
  }
  return digits;
}

function cartCount(cart) {
  return cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
}

function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function render(cart) {
  els.checkoutCount.textContent = String(cartCount(cart));
  els.orderTotal.textContent = formatPrice(cartTotal(cart));

  if (cart.length === 0) {
    els.orderItems.innerHTML = `<p class="hint">السلة فاضية. ارجع اختار منتجات من صفحة المنتجات.</p>`;
    return;
  }

  els.orderItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item__top">
        <div>
          <div class="cart-item__name">${escapeHtml(item.name)}</div>
          <div class="cart-item__sub">${formatPrice(item.price)} ج.م للقطعة</div>
        </div>
        <span class="tag">${escapeHtml(item.qty)}</span>
      </div>
      <div class="cart-item__controls">
        <div class="price">${formatPrice(item.qty * item.price)} <span class="currency">ج.م</span></div>
      </div>
    </div>
  `).join("");
}

function buildOrderText(cart, customer) {
  const lines = [];
  lines.push("طلب جديد من متجر بنان");
  lines.push("--------------------");
  lines.push(`الاسم: ${customer.name}`);
  lines.push(`الموبايل: ${customer.phone}`);
  lines.push(`العنوان: ${customer.address}`);
  if (customer.notes) lines.push(`ملاحظات: ${customer.notes}`);
  lines.push("--------------------");
  cart.forEach((it) => {
    lines.push(`${it.qty} × ${it.name} = ${formatPrice(it.qty * it.price)} ج.م`);
  });
  lines.push("--------------------");
  lines.push(`الإجمالي: ${formatPrice(cartTotal(cart))} ج.م`);
  return lines.join("\n");
}

function submit(e) {
  e.preventDefault();
  const cart = loadCart();
  if (cart.length === 0) {
    els.checkoutHint.textContent = "السلة فاضية.";
    return;
  }

  const fd = new FormData(els.checkoutForm);
  const name = String(fd.get("name") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  const address = String(fd.get("address") || "").trim();
  const notes = String(fd.get("notes") || "").trim();

  if (!name || !phone || !address) {
    els.checkoutHint.textContent = "من فضلك املا الاسم والموبايل والعنوان.";
    return;
  }

  const settings = loadSettings();
  const wa = normalizeWhatsapp(settings.whatsapp);
  if (!wa) {
    els.checkoutHint.textContent = "رقم واتساب غير مضبوط. ارجع لوحة التحكم وحدده.";
    return;
  }

  const text = buildOrderText(cart, { name, phone, address, notes });
  const url = `https://wa.me/${encodeURIComponent(wa)}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  els.checkoutHint.textContent = "تم فتح واتساب لإرسال الطلب.";
}

function init() {
  els.year.textContent = String(new Date().getFullYear());
  const cart = loadCart();
  render(cart);

  els.checkoutForm.addEventListener("submit", submit);
  els.clearBtn.addEventListener("click", () => {
    saveCart([]);
    render([]);
    els.checkoutHint.textContent = "تم تفريغ السلة.";
  });
}

init();
