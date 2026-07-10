let reviews = JSON.parse(localStorage.getItem("impulsaReviews")) || [];
let selectedStars = 0;
let currentProductId = null;

function setupStarSelector() {
  const stars = document.querySelectorAll("#starSelector span");
  stars.forEach(star => {
    star.onclick = () => {
      selectedStars = parseInt(star.dataset.star);
      stars.forEach((s, i) => {
        s.textContent = i < selectedStars ? "★" : "☆";
        s.classList.toggle("filled", i < selectedStars);
      });
    };
    star.onmouseenter = () => {
      const val = parseInt(star.dataset.star);
      stars.forEach((s, i) => {
        s.textContent = i < val ? "★" : "☆";
      });
    };
  });
  document.getElementById("starSelector").onmouseleave = () => {
    stars.forEach((s, i) => {
      s.textContent = i < selectedStars ? "★" : "☆";
    });
  };
}

function getProductReviews(productId) {
  return reviews.filter(r => r.productId === productId);
}

function renderReviews(productId) {
  const list = document.getElementById("reviewsList");
  const productReviews = getProductReviews(productId);
  document.getElementById("reviewCount").textContent = productReviews.length;

  if (productReviews.length === 0) {
    list.innerHTML = "<p style='color:#888;'>Aún no hay reseñas. ¡Sé el primero! ✍️</p>";
    return;
  }

  list.innerHTML = "";
  productReviews.forEach(r => {
    const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    const div = document.createElement("div");
    div.className = "review";
    div.innerHTML = `
      <div class="review-user">${r.user} <span class="review-stars">${stars}</span></div>
      <p>${r.text}</p>
      <span class="review-date">${r.date}</span>
    `;
    list.appendChild(div);
  });
}

function getAverageRating(productId) {
  const productReviews = getProductReviews(productId);
  if (productReviews.length === 0) return null;
  const sum = productReviews.reduce((a, r) => a + r.rating, 0);
  return (sum / productReviews.length).toFixed(1);
}

document.getElementById("submitReview").onclick = () => {
  if (!currentUser) return alert("🔐 Inicia sesión para dejar una reseña");
  if (selectedStars === 0) return alert("⭐ Selecciona una calificación");
  const text = document.getElementById("reviewText").value.trim();
  if (!text) return alert("✍️ Escribe un comentario");

  reviews.push({
    productId: currentProductId,
    user: currentUser.nombre,
    rating: selectedStars,
    text,
    date: new Date().toLocaleDateString("es-PE")
  });

  localStorage.setItem("impulsaReviews", JSON.stringify(reviews));
  document.getElementById("reviewText").value = "";
  selectedStars = 0;
  setupStarSelector();
  renderReviews(currentProductId);
  alert("✅ ¡Reseña publicada!");
};

setupStarSelector();
