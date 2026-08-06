/* =========================================================
   RENDER MODULE
   Builds DOM from data — no hardcoded product cards in HTML.
   ========================================================= */

function starString(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts(products) {
  const grid = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");
  grid.innerHTML = "";

  if (products.length === 0) {
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;

  const frag = document.createDocumentFragment();

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;

    card.innerHTML = `
      <div class="product-image">
        ${product.onSale ? '<span class="badge">On Sale</span>' : ""}
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <button class="add-cart-btn" data-add="${product.id}" aria-label="Add ${product.name} to cart">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 016 0v2"/><path d="M9 12v3M15 12v3"/>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-stars">${starString(product.rating)}</div>
        <p class="product-price">
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
          ${formatPrice(product.price)}
        </p>
      </div>
    `;

    frag.appendChild(card);
  });

  grid.appendChild(frag);
}

function renderBlog(posts) {
  const grid = document.getElementById("blogGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const frag = document.createDocumentFragment();
  posts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "blog-card";
    card.innerHTML = `
      <img src="${post.image}" alt="${post.title}" loading="lazy" />
      <p class="blog-meta">${post.date} &nbsp;|&nbsp; ${post.time}</p>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      <div class="blog-tags">
        ${post.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
    `;
    frag.appendChild(card);
  });
  grid.appendChild(frag);
}

function renderCartDrawer() {
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  container.innerHTML = "";

  if (Cart.items.length === 0) {
    container.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
  } else {
    const frag = document.createDocumentFragment();
    Cart.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p class="cart-item-price">${formatPrice(item.price)} x ${item.qty}</p>
          <div class="cart-item-qty">
            <button data-qty-down="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button data-qty-up="${item.id}" aria-label="Increase quantity">+</button>
            <button class="cart-item-remove" data-remove="${item.id}">Remove</button>
          </div>
        </div>
      `;
      frag.appendChild(row);
    });
    container.appendChild(frag);
  }

  totalEl.textContent = formatPrice(Cart.total());
}

function renderCartCount() {
  document.getElementById("cartCount").textContent = Cart.count();
}
