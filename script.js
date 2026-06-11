const products = [
  {
    id: 1,
    name: "Pulse Runner Sneaker",
    category: "Shoes",
    rating: 4.9,
    originalPrice: 220,
    price: 176,
    badge: "20% OFF",
    newest: 16,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Street Low Sneaker",
    category: "Shoes",
    rating: 4.7,
    originalPrice: 198,
    price: 149,
    badge: "25% OFF",
    newest: 15,
    image:
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Carbon Mesh Trainer",
    category: "Shoes",
    rating: 4.8,
    originalPrice: 240,
    price: 192,
    badge: "20% OFF",
    newest: 14,
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Knit High-Top Trainer",
    category: "Shoes",
    rating: 4.6,
    originalPrice: 210,
    price: 168,
    badge: "20% OFF",
    newest: 13,
    image:
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Street Bomber Jacket",
    category: "Clothing",
    rating: 4.9,
    originalPrice: 180,
    price: 135,
    badge: "25% OFF",
    newest: 12,
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Tech Zip Overshirt",
    category: "Clothing",
    rating: 4.8,
    originalPrice: 142,
    price: 114,
    badge: "20% OFF",
    newest: 11,
    image:
      "https://dz3aw12iizk17.cloudfront.net/cache/catalog/Marshall_Artist/marshall_artist_nova_overshirt_monarch_blue_1_870x1110-870x1110.jpg",
  },
  {
    id: 7,
    name: "Studio Co-ord Set",
    category: "Clothing",
    rating: 4.7,
    originalPrice: 165,
    price: 129,
    badge: "22% OFF",
    newest: 10,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "Essential Cotton Tee",
    category: "Clothing",
    rating: 4.5,
    originalPrice: 68,
    price: 49,
    badge: "28% OFF",
    newest: 9,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    name: "Quilted Chain Shoulder Bag",
    category: "Accessories",
    rating: 4.8,
    originalPrice: 120,
    price: 89,
    badge: "26% OFF",
    newest: 8,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    name: "Regent Chronograph Watch",
    category: "Accessories",
    rating: 4.9,
    originalPrice: 260,
    price: 208,
    badge: "20% OFF",
    newest: 7,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    name: "Contour Aviator Sunglasses",
    category: "Accessories",
    rating: 4.6,
    originalPrice: 96,
    price: 74,
    badge: "23% OFF",
    newest: 6,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    name: "Forge Baseball Cap",
    category: "Accessories",
    rating: 4.4,
    originalPrice: 72,
    price: 54,
    badge: "25% OFF",
    newest: 5,
    image:
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 13,
    name: "Noir Knit Sneaker",
    category: "Shoes",
    rating: 4.7,
    originalPrice: 205,
    price: 164,
    badge: "20% OFF",
    newest: 4,
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 14,
    name: "District Cargo Pant",
    category: "Clothing",
    rating: 4.6,
    originalPrice: 132,
    price: 99,
    badge: "25% OFF",
    newest: 3,
    image:
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 15,
    name: "Orbit Crossbody Bag",
    category: "Accessories",
    rating: 4.5,
    originalPrice: 98,
    price: 76,
    badge: "22% OFF",
    newest: 2,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 16,
    name: "Crest Graphic Hoodie",
    category: "Clothing",
    rating: 4.8,
    originalPrice: 124,
    price: 93,
    badge: "25% OFF",
    newest: 1,
    image:
      "https://balenciaga.dam.kering.com/asset/d785f3ea-73d7-4690-8e06-50c968f00252/Large/767877TTVH51041_J.jpg?v=2",
  },
];

const storageKeys = {
  cart: "urbanstore-cart",
  wishlist: "urbanstore-wishlist",
  theme: "urbanstore-theme",
};

const state = {
  cart: loadStorage(storageKeys.cart, []),
  wishlist: loadStorage(storageKeys.wishlist, []),
  theme: loadStorage(storageKeys.theme, "light"),
  filters: {
    search: "",
    category: "All",
    sort: "newest",
  },
};

const elements = {
  body: document.body,
  navToggle: document.getElementById("navToggle"),
  navPanel: document.getElementById("navPanel"),
  themeToggle: document.getElementById("themeToggle"),
  navSearch: document.getElementById("navSearch"),
  productSearch: document.getElementById("productSearch"),
  categoryFilter: document.getElementById("categoryFilter"),
  sortFilter: document.getElementById("sortFilter"),
  productsGrid: document.getElementById("productsGrid"),
  resultsCount: document.getElementById("resultsCount"),
  cartTrigger: document.getElementById("cartTrigger"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartOverlay: document.getElementById("cartOverlay"),
  closeCart: document.getElementById("closeCart"),
  cartItems: document.getElementById("cartItems"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartTotal: document.getElementById("cartTotal"),
  cartCount: document.getElementById("cartCount"),
  emptyCart: document.getElementById("emptyCart"),
  checkoutButton: document.getElementById("checkoutButton"),
  toastContainer: document.getElementById("toastContainer"),
  categoryLinks: document.querySelectorAll("[data-category-link]"),
  revealElements: document.querySelectorAll(".reveal"),
};

initializeTheme();
renderProducts();
renderCart();
setupEventListeners();
setupRevealAnimations();

function loadStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Unable to read localStorage key: ${key}`, error);
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initializeTheme() {
  if (state.theme === "dark") {
    elements.body.classList.add("dark-mode");
  }
}

function setupEventListeners() {
  elements.navToggle.addEventListener("click", toggleMobileNav);
  elements.themeToggle.addEventListener("click", toggleTheme);
  elements.navSearch.addEventListener("input", syncSearchInputs);
  elements.productSearch.addEventListener("input", syncSearchInputs);
  elements.categoryFilter.addEventListener("change", handleCategoryChange);
  elements.sortFilter.addEventListener("change", handleSortChange);
  elements.cartTrigger.addEventListener("click", openCart);
  elements.closeCart.addEventListener("click", closeCart);
  elements.cartOverlay.addEventListener("click", closeCart);
  elements.emptyCart.addEventListener("click", clearCart);
  elements.checkoutButton.addEventListener("click", handleCheckout);
  document.addEventListener("click", handleDocumentClicks);
  document.addEventListener("keydown", handleKeydown);

  elements.categoryLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const selectedCategory = event.currentTarget.dataset.categoryLink;
      elements.categoryFilter.value = selectedCategory;
      state.filters.category = selectedCategory;
      renderProducts();
    });
  });
}

function toggleMobileNav() {
  const isOpen = elements.navPanel.classList.toggle("open");
  elements.navToggle.setAttribute("aria-expanded", String(isOpen));
}

function toggleTheme() {
  elements.body.classList.toggle("dark-mode");
  state.theme = elements.body.classList.contains("dark-mode")
    ? "dark"
    : "light";
  saveStorage(storageKeys.theme, state.theme);
}

function syncSearchInputs(event) {
  const value = event.target.value.trim().toLowerCase();
  state.filters.search = value;
  elements.navSearch.value = event.target.value;
  elements.productSearch.value = event.target.value;
  renderProducts();
}

function handleCategoryChange(event) {
  state.filters.category = event.target.value;
  renderProducts();
}

function handleSortChange(event) {
  state.filters.sort = event.target.value;
  renderProducts();
}

function getFilteredProducts() {
  const filtered = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(state.filters.search) ||
      product.category.toLowerCase().includes(state.filters.search);
    const matchesCategory =
      state.filters.category === "All" ||
      product.category === state.filters.category;

    return matchesSearch && matchesCategory;
  });

  const sortMap = {
    newest: (a, b) => a.newest - b.newest,
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
  };

  return filtered.sort(sortMap[state.filters.sort]);
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  elements.resultsCount.textContent = `Showing ${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"}`;

  if (!filteredProducts.length) {
    elements.productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No matching products found</h3>
        <p>Try another keyword or switch to a different category.</p>
      </div>
    `;
    return;
  }

  elements.productsGrid.innerHTML = filteredProducts
    .map((product) => {
      const isWishlisted = state.wishlist.includes(product.id);
      return `
        <article class="product-card reveal visible">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name}">
            <span class="sale-badge">${product.badge}</span>
            <button class="wishlist-button ${isWishlisted ? "active" : ""}" data-wishlist-id="${product.id}" aria-label="Toggle wishlist for ${product.name}">
              <span class="wishlist-heart"></span>
            </button>
          </div>
          <div class="product-content">
            <p class="product-category">${product.category}</p>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-rating">
              <span class="stars">${renderStars(product.rating)}</span>
              <span>${product.rating.toFixed(1)}</span>
            </div>
            <div class="product-pricing">
              <span class="price-current">${formatCurrency(product.price)}</span>
              <span class="price-original">${formatCurrency(product.originalPrice)}</span>
            </div>
            <div class="product-actions">
              <button class="button button-primary" data-add-id="${product.id}">Add to Cart</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderStars(rating) {
  const rounded = Math.round(rating);
  return "★".repeat(rounded) + "☆".repeat(5 - rounded);
}

function handleDocumentClicks(event) {
  const addButton = event.target.closest("[data-add-id]");
  const wishlistButton = event.target.closest("[data-wishlist-id]");
  const increaseButton = event.target.closest("[data-increase-id]");
  const decreaseButton = event.target.closest("[data-decrease-id]");
  const removeButton = event.target.closest("[data-remove-id]");
  const navLink = event.target.closest(".nav-links a");

  if (addButton) {
    addToCart(Number(addButton.dataset.addId));
  }

  if (wishlistButton) {
    toggleWishlist(Number(wishlistButton.dataset.wishlistId));
  }

  if (increaseButton) {
    updateQuantity(Number(increaseButton.dataset.increaseId), 1);
  }

  if (decreaseButton) {
    updateQuantity(Number(decreaseButton.dataset.decreaseId), -1);
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.removeId));
  }

  if (navLink && elements.navPanel.classList.contains("open")) {
    toggleMobileNav();
  }
}

function addToCart(productId) {
  const existingItem = state.cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ id: productId, quantity: 1 });
  }

  persistCart();
  renderCart();
  showToast(
    "Added to cart",
    `${getProduct(productId).name} is now in your shopping bag.`,
  );
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  persistCart();
  renderCart();
  showToast(
    "Removed from cart",
    `${getProduct(productId).name} was removed from your bag.`,
  );
}

function updateQuantity(productId, delta) {
  const item = state.cart.find((cartItem) => cartItem.id === productId);
  if (!item) {
    return;
  }

  item.quantity += delta;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  persistCart();
  renderCart();
}

function clearCart() {
  if (!state.cart.length) {
    return;
  }

  state.cart = [];
  persistCart();
  renderCart();
  showToast("Cart cleared", "Your shopping bag is now empty.");
}

function handleCheckout() {
  showToast(
    "Checkout ready",
    "This demo storefront is ready for your next integration step.",
  );
}

function toggleWishlist(productId) {
  const isWishlisted = state.wishlist.includes(productId);

  state.wishlist = isWishlisted
    ? state.wishlist.filter((id) => id !== productId)
    : [...state.wishlist, productId];

  saveStorage(storageKeys.wishlist, state.wishlist);
  renderProducts();
}

function persistCart() {
  saveStorage(storageKeys.cart, state.cart);
}

function renderCart() {
  const detailedCart = state.cart.map((item) => ({
    ...item,
    product: getProduct(item.id),
  }));

  const subtotal = detailedCart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const totalItems = detailedCart.reduce((sum, item) => sum + item.quantity, 0);

  elements.cartCount.textContent = totalItems;
  elements.cartSubtotal.textContent = formatCurrency(subtotal);
  elements.cartTotal.textContent = formatCurrency(subtotal);

  if (!detailedCart.length) {
    elements.cartItems.innerHTML = `
      <div class="cart-empty">
        <h3>Your cart is empty</h3>
        <p>Add products to see them appear in this drawer.</p>
      </div>
    `;
    return;
  }

  elements.cartItems.innerHTML = detailedCart
    .map(
      ({ product, quantity }) => `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p class="cart-item-meta">${product.category}</p>
          <p class="cart-item-meta">${formatCurrency(product.price)}</p>
          <div class="cart-item-bottom">
            <div class="quantity-controls">
              <button aria-label="Decrease quantity" data-decrease-id="${product.id}">-</button>
              <span>${quantity}</span>
              <button aria-label="Increase quantity" data-increase-id="${product.id}">+</button>
            </div>
            <button class="remove-item" data-remove-id="${product.id}">Remove</button>
          </div>
        </div>
      </article>
    `,
    )
    .join("");
}

function openCart() {
  elements.cartDrawer.classList.add("open");
  elements.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
}

function getProduct(productId) {
  return products.find((product) => product.id === productId);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function showToast(title, message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<strong>${title}</strong><span>${message}</span>`;
  elements.toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("hide");
    toast.addEventListener("animationend", () => toast.remove(), {
      once: true,
    });
  }, 2600);
}

function handleKeydown(event) {
  if (event.key === "Escape") {
    closeCart();
    if (elements.navPanel.classList.contains("open")) {
      toggleMobileNav();
    }
  }
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 },
  );

  elements.revealElements.forEach((element) => observer.observe(element));
}
