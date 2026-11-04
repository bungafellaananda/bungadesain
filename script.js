const WA_NUMBER = "6282269190930";
let cart = [];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function format(n) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

function updateCart() {
  const el = $("#cartItems");
  el.innerHTML = "";
  let total = 0, count = 0;
  if (cart.length === 0) {
    el.innerHTML = "<p style='text-align:center;color:#888;padding:40px 0;'>Tas masih kosong</p>";
  } else {
    cart.forEach((item, i) => {
      total += item.price * item.qty;
      count += item.qty;
      el.innerHTML += `
        <div class="cart-item">
          <div><strong>${item.name}</strong><br><small>${format(item.price)} × ${item.qty}</small></div>
          <button data-i="${i}" class="rm" style="background:none;border:none;color:#c00;cursor:pointer;">Hapus</button>
        </div>`;
    });
  }
  $("#cartTotal").textContent = format(total);
  $("#cartCount").textContent = count;
}

function openCart() { $("#cartDrawer").classList.add("open"); $("#overlay").classList.add("show"); }
function closeCart() { $("#cartDrawer").classList.remove("open"); $("#overlay").classList.remove("show"); }

$("#cartBtn").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#overlay").onclick = closeCart;

$$(".buy-btn").forEach(btn => {
  btn.onclick = () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const qty = Number(btn.dataset.qty);
    const exist = cart.find(x => x.name === name);
    if (exist) exist.qty += qty;
    else cart.push({ name, price, qty });
    updateCart();
    openCart();
  };
});

$("#cartItems").onclick = e => {
  if (e.target.classList.contains("rm")) {
    cart.splice(Number(e.target.dataset.i), 1);
    updateCart();
  }
};

$("#checkoutBtn").onclick = () => {
  if (!cart.length) return alert("Tas masih kosong");
  let msg = "Halo kak, aku mau pesan:\n";
  cart.forEach(i => msg += `- ${i.name} × ${i.qty} (${format(i.price)})\n`);
  msg += `\nTotal: ${$("#cartTotal").textContent}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
};

updateCart();