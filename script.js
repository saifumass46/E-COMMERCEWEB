// ===========================
//  LUXE FASHION — script.js
//  Vanilla JS | No frameworks
// ===========================

// ---------- Product Data ----------
const products = [
  {
    id: 1,
    name: "Ivory Silk Wrap Dress",
    price: 3499,
    category: "casual",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80",
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Midnight Velvet Gown",
    price: 7999,
    category: "party",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80",
    badge: "New"
  },
  {
    id: 3,
    name: "Blush Bridal Lace Dress",
    price: 9499,
    category: "wedding",
    image: "https://images.unsplash.com/photo-1519657337289-077653f724ed?w=600&auto=format&fit=crop&q=80",
    badge: "Premium"
  },
  {
    id: 4,
    name: "Floral Sundress",
    price: 1899,
    category: "casual",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
    badge: null
  },
  {
    id: 5,
    name: "Sequin Party Mini",
    price: 4299,
    category: "party",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&auto=format&fit=crop&q=80",
    badge: "Trending"
  },
  {
    id: 6,
    name: "White Lace Bridal Gown",
    price: 8999,
    category: "wedding",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80",
    badge: "Exclusive"
  },
  {
    id: 7,
    name: "Sage Linen Maxi Dress",
    price: 2599,
    category: "casual",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&auto=format&fit=crop&q=80",
    badge: null
  },
  {
    id: 8,
    name: "Rose Gold Cocktail Dress",
    price: 5499,
    category: "party",
    image: "https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=600&auto=format&fit=crop&q=80",
    badge: "New"
  },
  {
    id: 9,
    name: "Off-White Wedding Slip",
    price: 6799,
    category: "wedding",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80",
    badge: null
  },
  {
    id: 10,
    name: "Striped Shirt Dress",
    price: 1599,
    category: "casual",
    image: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&auto=format&fit=crop&q=80",
    badge: null
  },
  {
    id: 11,
    name: "Black Bodycon Dress",
    price: 3799,
    category: "party",
    image: "https://images.unsplash.com/photo-1542295669297-4d352b042bca?w=600&auto=format&fit=crop&q=80",
    badge: "Hot"
  },
  {
    id: 12,
    name: "Tulle Princess Gown",
    price: 9999,
    category: "wedding",
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&auto=format&fit=crop&q=80",
    badge: "Premium"
  }
];

// ---------- State ----------
let cart = JSON.parse(localStorage.getItem("luxeCart")) || [];
let activeFilter = "all";
let maxPrice = 10000;
let searchQuery = "";

// ---------- DOM References ----------
const productsGrid = document.getElementById("productsGrid");
const noResults = document.getElementById("noResults");
const cartCount = document.getElementById("cartCount");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartFooter = document.getElementById("cartFooter");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotal = document.getElementById("cartTotal");
const cartBtn = document.getElementById("cartBtn");
const cartClose = document.getElementById("cartClose");
const checkoutBtn = document.getElementById("checkoutBtn");
const searchInput = document.getElementById("searchInput");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const filterTabs = document.querySelectorAll(".filter-tab");
const navbar = document.getElementById("navbar");
const toast = document.getElementById("toast");

// ---------- Format Price (INR) ----------
function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// ---------- Render Products ----------
function renderProducts() {
  const filtered = products.filter(p => {
    const matchCategory = activeFilter === "all" || p.category === activeFilter;
    const matchPrice = p.price <= maxPrice;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchPrice && matchSearch;
  });

  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  filtered.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${index * 0.06}s`;
    card.innerHTML = `
      <div class="product-image-wrapper">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        />
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <span class="product-category">${capitalize(product.category)}</span>
        <h2 class="product-name">${product.name}</h2>
        <p class="product-price">${formatPrice(product.price)}</p>
        <button
          class="add-to-cart-btn"
          id="btn-${product.id}"
          data-id="${product.id}"
          aria-label="Add ${product.name} to cart"
        >Add to Cart</button>
      </div>
    `;

    card.querySelector(".add-to-cart-btn").addEventListener("click", () => {
      addToCart(product.id);
    });

    productsGrid.appendChild(card);
  });
}

// ---------- Capitalize Helper ----------
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ---------- Add to Cart ----------
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartCount();
  renderCart();
  showToast(`✓ ${product.name} added to cart`);
}

// ---------- Remove from Cart ----------
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartCount();
  renderCart();
}

// ---------- Update Quantity ----------
function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartCount();
  renderCart();
}

// ---------- Render Cart ----------
function renderCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartEmpty.style.display = "flex";
    cartFooter.style.display = "none";
    return;
  }

  cartEmpty.style.display = "none";
  cartFooter.style.display = "block";

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <img
        class="cart-item-img"
        src="${item.image}"
        alt="${item.name}"
        loading="lazy"
      />
      <div class="cart-item-details">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">${formatPrice(item.price)}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove ${item.name} from cart">&times;</button>
    `;

    // Qty buttons
    el.querySelectorAll(".qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        updateQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
      });
    });

    // Remove button
    el.querySelector(".cart-item-remove").addEventListener("click", () => {
      removeFromCart(parseInt(el.querySelector(".cart-item-remove").dataset.id));
    });

    cartItems.appendChild(el);
  });

  cartTotal.textContent = formatPrice(total);
}

// ---------- Update Cart Count Badge ----------
function updateCartCount() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCount.textContent = total;

  // Bump animation
  cartCount.classList.remove("bump");
  void cartCount.offsetWidth; // reflow
  cartCount.classList.add("bump");
  setTimeout(() => cartCount.classList.remove("bump"), 300);
}

// ---------- Save Cart to localStorage ----------
function saveCart() {
  localStorage.setItem("luxeCart", JSON.stringify(cart));
}

// ---------- Open / Close Cart ----------
function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// ---------- Toast Notification ----------
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ---------- Sticky Navbar Shadow ----------
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// ---------- Filter Tabs ----------
filterTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    filterTabs.forEach(t => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeFilter = tab.dataset.filter;
    renderProducts();
  });
});

// ---------- Price Range Filter ----------
priceRange.addEventListener("input", () => {
  maxPrice = parseInt(priceRange.value);
  priceValue.textContent = formatPrice(maxPrice);

  // Update slider gradient fill
  const pct = ((maxPrice - 500) / (10000 - 500)) * 100;
  priceRange.style.background = `linear-gradient(to right, var(--gold) ${pct}%, var(--gray-mid) ${pct}%)`;

  renderProducts();
});

// ---------- Search ----------
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim();
  renderProducts();
});

// ---------- Cart Events ----------
cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Close cart with Escape key
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeCart();
});

// Checkout button
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  closeCart();
  showToast("🎉 Order placed! Thank you for shopping at LUXE FASHION.");
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
});

// ---------- Initialise ----------
(function init() {
  renderProducts();
  renderCart();
  updateCartCount();

  // Set initial slider gradient
  const pct = ((maxPrice - 500) / (10000 - 500)) * 100;
  priceRange.style.background = `linear-gradient(to right, var(--gold) ${pct}%, var(--gray-mid) ${pct}%)`;
})();
