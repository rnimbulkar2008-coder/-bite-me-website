const products = [
  {id:1,name:"Classic Chocolate Cupcake",price:99},
  {id:2,name:"Strawberry Dream Cupcake",price:119},
  {id:3,name:"Chocolate Ganache Tart",price:149},
  {id:4,name:"Fresh Fruit Tart",price:139},
  {id:5,name:"Classic Fudgy Brownie",price:99},
  {id:6,name:"Walnut Brownie",price:129}
];
let cart = [];
const $ = (id) => document.getElementById(id);
const money = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2100);
}
function addToCart(id) {
  const product = products.find(item => item.id === Number(id));
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({...product, quantity:1});
  renderCart();
  showToast(`${product.name} added to your bag ♡`);
}
function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === Number(id));
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== Number(id));
  renderCart();
}
function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity,0);
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(total);
  $("cartItems").innerHTML = cart.length ? cart.map(item => `
    <div class="cart-line">
      <div><h3>${item.name}</h3><p>${money(item.price)} each</p>
        <div class="quantity">
          <button type="button" aria-label="Decrease quantity" data-change="-1" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button type="button" aria-label="Increase quantity" data-change="1" data-id="${item.id}">+</button>
        </div>
      </div><strong>${money(item.price * item.quantity)}</strong>
    </div>`).join("") : '<p class="empty-cart">Your bag is looking a little empty. Add a treat ♡</p>';
  $("checkoutButton").disabled = cart.length === 0;
  $("checkoutButton").style.opacity = cart.length ? "1" : ".45";
}
function openCart() {
  $("cartPanel").classList.add("open");
  $("cartOverlay").classList.add("show");
  $("cartPanel").setAttribute("aria-hidden","false");
}
function closeCart() {
  $("cartPanel").classList.remove("open");
  $("cartOverlay").classList.remove("show");
  $("cartPanel").setAttribute("aria-hidden","true");
}
document.querySelectorAll(".add-button").forEach(button => button.addEventListener("click", () => addToCart(button.dataset.id)));
$("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-change]");
  if (button) changeQuantity(button.dataset.id, Number(button.dataset.change));
});
$("openCart").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);
$("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart();
  $("checkoutBackdrop").classList.add("show");
  $("orderConfirmation").hidden = true;
  $("checkoutForm").hidden = false;
});
$("closeCheckout").addEventListener("click", () => $("checkoutBackdrop").classList.remove("show"));
$("checkoutBackdrop").addEventListener("click", event => {
  if (event.target === $("checkoutBackdrop")) $("checkoutBackdrop").classList.remove("show");
});
$("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("customerName").value.trim();
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  const lines = cart.map(item => `${item.name} × ${item.quantity}`).join("<br>");
  $("checkoutForm").hidden = true;
  $("orderConfirmation").innerHTML = `<strong>Thank you, ${escapeHtml(name)}! ♡</strong>Your demo order has been created.<br><br>${lines}<br><br><b>Order total: ${money(total)}</b><br><br>This is a college project demonstration. No real order or payment was sent.`;
  $("orderConfirmation").hidden = false;
  cart = [];
  renderCart();
});
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const category = button.dataset.filter;
  document.querySelectorAll(".product-card").forEach(card => {
    card.hidden = category !== "all" && card.dataset.category !== category;
  });
}));
$("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  $("contactNotice").textContent = "Thanks for reaching out! This demo form does not send messages to a server.";
  $("contactForm").reset();
});
$("menuToggle").addEventListener("click", () => {
  const nav = $("mainNav");
  const open = nav.classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  $("mainNav").classList.remove("open");
  $("menuToggle").setAttribute("aria-expanded","false");
}));
$("year").textContent = new Date().getFullYear();
renderCart();
