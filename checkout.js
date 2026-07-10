document.getElementById("closePayment").onclick = () =>
  document.getElementById("paymentModal").classList.remove("show");

document.getElementById("confirmPay").onclick = () => {
  const method = document.querySelector('input[name="payment"]:checked').value;
  const methodNames = {
    yape: "Yape",
    plin: "Plin",
    mercadopago: "Mercado Pago",
    tarjeta: "Tarjeta",
    contraentrega: "Contra entrega"
  };

  const orderId = "IMP-" + Date.now().toString().slice(-8);
  document.getElementById("orderId").textContent = orderId;

  // Guardar pedido
  const orders = JSON.parse(localStorage.getItem("impulsaOrders")) || [];
  orders.push({
    id: orderId,
    user: currentUser.nombre,
    email: currentUser.email,
    items: cart,
    total: cart.reduce((s, i) => s + i.precio * i.cantidad, 0),
    payment: methodNames[method],
    date: new Date().toLocaleString("es-PE")
  });
  localStorage.setItem("impulsaOrders", JSON.stringify(orders));

  document.getElementById("paymentModal").classList.remove("show");
  document.getElementById("successModal").classList.add("show");

  cart = [];
  updateCartCount();
};

document.getElementById("closeSuccess").onclick = () =>
  document.getElementById("successModal").classList.remove("show");
