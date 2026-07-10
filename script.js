function renderProducts(filter = "todos", search = "") {
  const catalog = document.getElementById("catalog");
  catalog.innerHTML = "";

  const filtered = productos.filter(p => {
    const matchCat = filter === "todos" || p.categoria === filter;
    const matchSearch = p.nombre.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    catalog.innerHTML = "<p style='grid-column:1/-1;text-align:center;padding:40px;'>No se encontraron productos 😔</p>";
    return;
  }

  filtered.forEach(p => {
    const avg = getAverageRating(p.id);
    const ratingText = avg ? `⭐ ${avg}` : "Sin reseñas";

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nombre}" />
      <div class="product-info">
        <h3>${p.nombre}</h3>
        <p class="price">$${p.precio}</p>
        <p class="rating">${ratingText}</p>
      </div>
    `;
    card.onclick = () => openProductModal(p);
    catalog.appendChild(card);
  });
}

function openProductModal(p) {
  currentProduct = p;
  currentProductId = p.id;
  currentQuantity = 1;
  document.getElementById("quantity").textContent = 1;
  document.getElementById("modalImg").src = p.img;
  document.getElementById("modalTitle").textContent = p.nombre;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalPrice").textContent = `$${p.precio}`;
  document.getElementById("modalSeller").textContent = p.vendedor;
  document.getElementById("productModal").classList.add("show");
  renderReviews(p.id);
}

document.getElementById("closeProduct").onclick = () =>
  document.getElementById("productModal").classList.remove("show");

document.getElementById("minusBtn").onclick = () => {
  if (currentQuantity > 1) {
    currentQuantity--;
    document.getElementById("quantity").textContent = currentQuantity;
  }
};

document.getElementById("plusBtn").onclick = () => {
  currentQuantity++;
  document.getElementById("quantity").textContent = currentQuantity;
};

document.getElementById("addToCartBtn").onclick = () => {
  if (currentProduct) {
    addToCart(currentProduct, currentQuantity);
    document.getElementById("productModal").classList.remove("show");
  }
};

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const search = document.getElementById("searchInput").value;
    renderProducts(btn.dataset.cat, search);
  };
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  const activeCat = document.querySelector(".cat-btn.active").dataset.cat;
  renderProducts(activeCat, e.target.value);
});

renderProducts();
