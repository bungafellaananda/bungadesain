const WA_NUMBER = "6282269190930";
let cart = [];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const cartBtn = $("#cartBtn");
const cartDrawer = $("#cartDrawer");
const closeCart = $("#closeCart");
const overlay = $("#overlay");
const cartItems = $("#cartItems");
const cartTotal = $("#cartTotal");
const cartCount = $("#cartCount");
const checkoutBtn = $("#checkoutBtn");

function formatPrice(n) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

function updateCartUI() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p style='text-align:center;color:#777;padding:40px 0;'>Tas masih kosong</p>";
  } else {
    cart.forEach((item, i) => {
      total += item.price * item.qty;
      count += item.qty;
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div>
          <strong>${item.name}</strong><br>
          <small>${formatPrice(item.price)} × ${item.qty}</small>
        </div>
        <button data-index="${i}" class="remove-btn" style="background:none;border:none;color:#c00;cursor:pointer;">Hapus</button>
      `;
      cartItems.appendChild(div);
    });
  }

  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = count;
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}
function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);

$$(".add-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const existing = cart.find(i => i.name === name);
    if (existing) existing.qty++;
    else cart.push({ name, price, qty: 1 });
    updateCartUI();
    openCart();
  });
});

cartItems.addEventListener("click", e => {
  if (e.target.classList.contains("remove-btn")) {
    const idx = Number(e.target.dataset.index);
    cart.splice(idx, 1);
    updateCartUI();
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return alert("Tas masih kosong");
  let text = "Halo kak, aku mau pesan:\n";
  cart.forEach(item => {
    text += `- ${item.name} × ${item.qty} (${formatPrice(item.price)})\n`;
  });
  text += `\nTotal: ${cartTotal.textContent}`;
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
});

updateCartUI();