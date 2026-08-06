/* =========================================================
   APP — wires up all the interactive behaviour
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- initial state ---------- */
  let currentCategory = "all";
  let currentSearch = "";

  Cart.load();
  renderCartCount();
  renderCartDrawer();
  renderBlog(BLOG_POSTS);

  applyFilters();

  /* =========================================================
     PRODUCT FILTERING + SEARCH
     ========================================================= */
  function applyFilters() {
    let result = PRODUCTS.filter((p) => {
      const matchesCategory =
        currentCategory === "all" || p.categories.includes(currentCategory);
      const matchesSearch = p.name
        .toLowerCase()
        .includes(currentSearch.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
    renderProducts(result);
  }

  const categoryFilters = document.getElementById("categoryFilters");
  categoryFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;
    document
      .querySelectorAll(".cat-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    applyFilters();
  });

  // clicking category "view more" links in the showcase section also filters
  document.querySelectorAll("[data-showcase]").forEach((card) => {
    card.querySelector(".view-more")?.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = card.dataset.showcase === "chair" ? "all" : card.dataset.showcase;
      const targetBtn = document.querySelector(
        `.cat-btn[data-category="${cat}"]`
      );
      if (targetBtn) {
        targetBtn.click();
      }
      document
        .getElementById("shop")
        .scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value;
    applyFilters();
  });

  /* =========================================================
     SEARCH PANEL TOGGLE
     ========================================================= */
  const searchPanel = document.getElementById("searchPanel");
  const searchToggle = document.getElementById("searchToggle");
  const searchClose = document.getElementById("searchClose");

  searchToggle.addEventListener("click", () => {
    searchPanel.classList.toggle("open");
    if (searchPanel.classList.contains("open")) {
      setTimeout(() => searchInput.focus(), 150);
    }
  });
  searchClose.addEventListener("click", () => {
    searchPanel.classList.remove("open");
  });

  /* =========================================================
     MOBILE NAV
     ========================================================= */
  const mobileToggle = document.getElementById("mobileToggle");
  const mainNav = document.getElementById("mainNav");
  mobileToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
  document.querySelectorAll(".has-dropdown > a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        link.parentElement.classList.toggle("expanded");
      }
    });
  });

  /* =========================================================
     ADD TO CART (event delegation on product grid)
     ========================================================= */
  const productGrid = document.getElementById("productGrid");
  productGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const id = btn.dataset.add;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    Cart.add(product, 1);
    renderCartCount();
    renderCartDrawer();
    showToast(`${product.name} added to cart`);
    // little bounce feedback
    btn.style.transform = "scale(0.85)";
    setTimeout(() => (btn.style.transform = ""), 150);
  });

  /* =========================================================
     CART DRAWER interactions
     ========================================================= */
  const cartDrawer = document.getElementById("cartDrawer");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartBtn = document.getElementById("cartBtn");
  const cartClose = document.getElementById("cartClose");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const cartItemsContainer = document.getElementById("cartItems");

  function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
  }
  function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
  }

  cartBtn.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  clearCartBtn.addEventListener("click", () => {
    Cart.clear();
    renderCartCount();
    renderCartDrawer();
  });

  cartItemsContainer.addEventListener("click", (e) => {
    const upBtn = e.target.closest("[data-qty-up]");
    const downBtn = e.target.closest("[data-qty-down]");
    const removeBtn = e.target.closest("[data-remove]");

    if (upBtn) {
      const item = Cart.items.find((i) => i.id === upBtn.dataset.qtyUp);
      if (item) Cart.updateQty(item.id, item.qty + 1);
    } else if (downBtn) {
      const item = Cart.items.find((i) => i.id === downBtn.dataset.qtyDown);
      if (item) Cart.updateQty(item.id, item.qty - 1);
    } else if (removeBtn) {
      Cart.remove(removeBtn.dataset.remove);
    } else {
      return;
    }
    renderCartCount();
    renderCartDrawer();
  });

  /* =========================================================
     LOVE / WISHLIST BUTTON (simple visual toggle)
     ========================================================= */
  const loveBtn = document.getElementById("loveBtn");
  loveBtn.addEventListener("click", () => {
    loveBtn.classList.toggle("active-love");
    showToast(
      loveBtn.classList.contains("active-love")
        ? "Added to wishlist"
        : "Removed from wishlist"
    );
  });

  /* =========================================================
     TOAST
     ========================================================= */
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  /* =========================================================
     REVIEW SLIDER
     ========================================================= */
  const reviewText = document.getElementById("reviewText");
  const reviewAuthor = document.getElementById("reviewAuthor");
  const reviewDots = document.getElementById("reviewDots");
  let reviewIndex = 0;

  function renderReview(index) {
    const review = REVIEWS[index];
    reviewText.textContent = `"${review.text}"`;
    reviewAuthor.textContent = `- ${review.author} -`;
    [...reviewDots.children].forEach((dot, i) =>
      dot.classList.toggle("active", i === index)
    );
  }

  REVIEWS.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.addEventListener("click", () => {
      reviewIndex = i;
      renderReview(reviewIndex);
      resetReviewAutoplay();
    });
    reviewDots.appendChild(dot);
  });
  renderReview(reviewIndex);

  let reviewAutoplay;
  function resetReviewAutoplay() {
    clearInterval(reviewAutoplay);
    reviewAutoplay = setInterval(() => {
      reviewIndex = (reviewIndex + 1) % REVIEWS.length;
      renderReview(reviewIndex);
    }, 5000);
  }
  resetReviewAutoplay();

  /* =========================================================
     ACTIVE NAV LINK ON SCROLL (nice-to-have)
     ========================================================= */
  const sections = ["home", "shop", "blog", "about"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll(".main-nav > ul > li > a");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    let currentId = sections[0]?.id;
    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) currentId = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });
});
