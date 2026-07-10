let cart = JSON.parse(localStorage.getItem("impulsaCart")) || [];
let currentQuantity = 1;
let currentProduct = null;

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.cantidad, 0);
  document.getElementById("cartCount").textContent = count;
  localStorage.setItem("impulsaCart", JSON.stringify(cart));
}

function addToCart(p, qty = 1) {
  const found = cart.find(item => item.id === p.id);
  if (found) found.cantidad += qty;
  else cart.push({ id: p.id, nombre: p.nombre, precio: p.precio, img: p.img, vendedor: p.vendedor, cantidad: qty });
  updateCartCount();
  alert(`✅ ${p.nombre} agregado al carrito (${qty}x)`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartCount();
  openCart();
}

function openCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<li>Tu carrito está vacío 🛒</li>";
  } else {
    cart.forEach(item => {
      total += item.precio * item.cantidad;
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toFixed(2)}</span>
        <span class="remove-item" onclick="removeFromCart(${item.id})">✕</span>
      `;
      cartItems.appendChild(li);
    });
  }

  document.getElementById("cartTotal").textContent = total.toFixed(2);
  document.getElementById("cartModal").classList.add("show");
}

document.getElementById("cartBtn").onclick = openCart;
document.getElementById("closeCart").onclick = () =>
  document.getElementById("cartModal").classList.remove("show");

document.getElementById("checkoutBtn").onclick = () => {
  if (cart.length === 0) return alert("El carrito está vacío 🛒");
  if (!currentUser) {
    alert("🔐 Debes iniciar sesión para comprar");
    document.getElementById("cartModal").classList.remove("show");
    document.getElementById("authModal").classList.add("show");
    authMode = "login";
    updateAuthForm();
    return;
  }
  document.getElementById("cartModal").classList.remove("show");
  document.getElementById("paymentModal").classList.add("show");
  updatePaymentDetails();
};

function updatePaymentDetails() {
  const total = cart.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  const method = document.querySelector('input[name="payment"]:checked').value;
  const details = document.getElementById("paymentDetails");

  const instructions = {
    yape: "📱 Escanea el QR o paga al número <strong>999-888-777</strong>",
    plin: "📱 Paga al número <strong>999-888-777</strong>",
    mercadopago: "💙 Serás redirigido a Mercado Pago",
    tarjeta: "💳 Ingresa los datos de tu tarjeta",
    contraentrega: "🚚 Pagas cuando recibas tu pedido"
  };

  details.innerHTML = `
    <p><strong>Total a pagar:</strong> $${total.toFixed(2)}</p>
    <p>${instructions[method]}</p>
  `;
}

document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener("change", updatePaymentDetails);
});

updateCartCount();
