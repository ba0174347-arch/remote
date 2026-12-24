
const products = [
  {
    id: 1,
    name: "Pulse Ultra Smartwatch",
    category: "Watches",
    price: 199,
    rating: 4.8,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=700",
    description: "Premium smartwatch with health tracking and AMOLED display.",
    specs: { Display: "AMOLED", Battery: "7 days", Waterproof: "IP68" }
  },
  {
    id: 2,
    name: "Silence ANC Max",
    category: "Audio",
    price: 249,
    rating: 4.9,
    reviews: 21,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700",
    description: "Wireless headphones with active noise cancellation.",
    specs: { Type: "Over-ear", Battery: "40 hours", Connection: "Bluetooth" }
  },
  {
    id: 3,
    name: "Buds Air Pro",
    category: "Audio",
    price: 129,
    rating: 4.5,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700",
    description: "Wireless earbuds with comfortable fit and clear sound.",
    specs: { Battery: "24 hours", Connection: "Bluetooth", Charging: "USB-C" }
  },
  {
    id: 4,
    name: "Boom Portable Speaker",
    category: "Audio",
    price: 79,
    rating: 4.7,
    reviews: 16,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
    description: "Portable speaker with powerful sound.",
    specs: { Output: "20W", Battery: "12 hours", Waterproof: "IPX6" }
  },
  {
    id: 5,
    name: "Pulse Active Band",
    category: "Watches",
    price: 149,
    rating: 4.7,
    reviews: 15,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=700",
    description: "Fitness band with activity and sleep tracking.",
    specs: { Display: "AMOLED", Battery: "10 days", Waterproof: "5 ATM" }
  },
  {
    id: 6,
    name: "Nova Ultra 5G",
    category: "Phones",
    price: 899,
    rating: 4.8,
    reviews: 25,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",
    description: "Premium smartphone with a vivid display and powerful camera.",
    specs: { Display: "6.7 inch", Storage: "256 GB", Network: "5G" }
  },
  {
    id: 7,
    name: "Vision Mirrorless",
    category: "Cameras",
    price: 549,
    rating: 4.9,
    reviews: 20,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
    description: "Mirrorless camera for photography and video.",
    specs: { Sensor: "24 MP", Video: "4K", Connectivity: "Wi-Fi" }
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 89,
    rating: 4.8,
    reviews: 19,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=700",
    description: "Mechanical keyboard with comfortable typing feel.",
    specs: { Layout: "75%", Connection: "USB-C", Lighting: "RGB" }
  },
  {
    id: 9,
    name: "Pulse Classic Watch",
    category: "Watches",
    price: 119,
    rating: 4.6,
    reviews: 14,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    description: "Everyday smartwatch with smart notifications.",
    specs: { Display: "1.7 inch", Battery: "5 days", Waterproof: "IP67" }
  },
  {
    id: 10,
    name: "Fit Pro Watch",
    category: "Watches",
    price: 179,
    rating: 4.7,
    reviews: 17,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700",
    description: "Sport watch for workouts and daily activities.",
    specs: { Display: "AMOLED", Battery: "8 days", GPS: "Built-in" }
  },
  {
    id: 11,
    name: "Titan Smart Watch",
    category: "Watches",
    price: 229,
    rating: 4.9,
    reviews: 22,
    image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=700",
    description: "Durable smartwatch with advanced health features.",
    specs: { Display: "AMOLED", Battery: "10 days", Waterproof: "IP68" }
  },
  {
    id: 12,
    name: "Mini Sport Earbuds",
    category: "Audio",
    price: 59,
    rating: 4.4,
    reviews: 11,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=700",
    description: "Wireless earbuds for music and calls.",
    specs: { Battery: "20 hours", Connection: "Bluetooth", Charging: "USB-C" }
  },
  {
    id: 13,
    name: "Studio Headphones",
    category: "Audio",
    price: 189,
    rating: 4.8,
    reviews: 19,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700",
    description: "Studio headphones with balanced sound.",
    specs: { Battery: "35 hours", Driver: "40 mm", Connection: "Bluetooth" }
  },
  {
    id: 14,
    name: "BassBox Speaker",
    category: "Audio",
    price: 99,
    rating: 4.6,
    reviews: 13,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=700",
    description: "Compact wireless speaker with deep bass.",
    specs: { Output: "30W", Battery: "14 hours", Connection: "Bluetooth" }
  },
  {
    id: 15,
    name: "Nova Lite Phone",
    category: "Phones",
    price: 399,
    rating: 4.5,
    reviews: 16,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
    description: "Everyday smartphone with a bright screen.",
    specs: { Display: "6.5 inch", Storage: "128 GB", Network: "5G" }
  },
  {
    id: 16,
    name: "PixelEdge Phone",
    category: "Phones",
    price: 699,
    rating: 4.8,
    reviews: 23,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",
    description: "Premium smartphone for photography and multitasking.",
    specs: { Display: "6.6 inch", Storage: "256 GB", Network: "5G" }
  },
  {
    id: 17,
    name: "Nova Mini Phone",
    category: "Phones",
    price: 299,
    rating: 4.4,
    reviews: 10,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700",
    description: "Compact smartphone for everyday use.",
    specs: { Display: "6.1 inch", Storage: "128 GB", Network: "4G" }
  },
  {
    id: 18,
    name: "Creator 4K Camera",
    category: "Cameras",
    price: 799,
    rating: 4.9,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=700",
    description: "Creator camera for 4K videos and photography.",
    specs: { Video: "4K", Sensor: "APS-C", Connectivity: "Wi-Fi" }
  },
  {
    id: 19,
    name: "Snap Compact Camera",
    category: "Cameras",
    price: 329,
    rating: 4.5,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1510127034890-1e589b88a8f7?w=700",
    description: "Compact camera for travel and everyday photos.",
    specs: { Resolution: "20 MP", Video: "Full HD", Storage: "SD Card" }
  },
  {
    id: 20,
    name: "Ergo Wireless Mouse",
    category: "Accessories",
    price: 39,
    rating: 4.6,
    reviews: 14,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=700",
    description: "Ergonomic mouse for comfortable everyday work.",
    specs: { DPI: "1600", Connection: "Wireless", Buttons: "6" }
  },
  {
    id: 21,
    name: "USB-C Hub 7-in-1",
    category: "Accessories",
    price: 49,
    rating: 4.7,
    reviews: 16,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=700",
    description: "Expand laptop connectivity with a multi-port hub.",
    specs: { Ports: "7-in-1", Video: "4K HDMI", Power: "100W" }
  },
  {
    id: 22,
    name: "PowerBank 20000",
    category: "Accessories",
    price: 59,
    rating: 4.8,
    reviews: 20,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=700",
    description: "High-capacity portable charger.",
    specs: { Capacity: "20000 mAh", Output: "22.5W", Feature: "Fast charge" }
  },
  {
    id: 23,
    name: "Desk LED Light",
    category: "Accessories",
    price: 35,
    rating: 4.4,
    reviews: 9,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
    description: "Modern desk lamp with adjustable brightness.",
    specs: { Brightness: "3 levels", Color: "Warm / Cool", Power: "USB" }
  },
  {
    id: 24,
    name: "Laptop Stand Pro",
    category: "Accessories",
    price: 45,
    rating: 4.6,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=700",
    description: "Adjustable laptop stand for your desk.",
    specs: { Material: "Aluminium", Adjustment: "Multi-angle", Feature: "Foldable" }
  },
  {
    id: 25,
    name: "Travel Tech Organizer",
    category: "Accessories",
    price: 29,
    rating: 4.5,
    reviews: 8,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    description: "Organizer for cables, chargers and accessories.",
    specs: { Material: "Water-resistant fabric", Compartments: "Multiple", Use: "Travel" }
  }
];

const WHATSAPP_NUMBER = "201000000000";

const $ = selector => document.querySelector(selector);

let category = "All";
let searchTerm = "";
let maxPrice = 1000;
let minRating = 0;

let cart = JSON.parse(localStorage.getItem("techoraCart") || "[]");

function money(price) {
  return "$" + price.toFixed(2);
}

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

function filteredProducts() {
  let list = products.filter(product => {
    return (
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(searchTerm) &&
      product.price <= maxPrice &&
      product.rating >= minRating
    );
  });

  const sort = $("#sortSelect").value;

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

function renderProducts() {
  const list = filteredProducts();
  const grid = $("#productGrid");

  grid.innerHTML = "";

  $("#resultCount").textContent =
    `Showing ${list.length} products`;

  $("#emptyState").classList.toggle("hidden", list.length !== 0);

  list.forEach(product => {
    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image" data-view="${product.id}">
        <span class="product-badge">${product.category}</span>
        <img src="${product.image}" alt="${product.name}">
        <button class="quick-view" data-view="${product.id}">
          Quick view
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>

        <div class="product-meta">
          <span class="rating">
            <span>★</span> ${product.rating} (${product.reviews})
          </span>
          <b class="product-price">${money(product.price)}</b>
        </div>

        <div class="product-actions">
          <button class="add-button" data-add="${product.id}">
            Add to cart
          </button>

          <button class="view-button" data-view="${product.id}">
            <span class="material-icons-round">visibility</span>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function setCategory(value) {
  category = value;

  document.querySelectorAll(".category-chip").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.category === value
    );
  });

  renderProducts();
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart();
  notify("Product added to cart!");
}

function saveCart() {
  localStorage.setItem("techoraCart", JSON.stringify(cart));
  renderCart();
}

function cartTotals() {
  const subtotal = cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + product.price * item.qty;
  }, 0);

  const delivery = subtotal === 0 || subtotal >= 100 ? 0 : 8;

  return {
    subtotal,
    delivery,
    total: subtotal + delivery
  };
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.qty, 0);

  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = count;

  const container = $("#cartItems");
  container.innerHTML = "";

  if (!cart.length) {
    container.innerHTML = `
      <p style="text-align:center;padding:50px;color:#999">
        Your cart is empty.
      </p>
    `;
  }

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    const row = document.createElement("div");
    row.className = "cart-line";

    row.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <div class="cart-line-info">
        <b>${product.name}</b>
        <p>${money(product.price)}</p>

        <div class="cart-line-bottom">
          <div class="qty-control">
            <button data-qty="${product.id}" data-delta="-1">-</button>
            <span>${item.qty}</span>
            <button data-qty="${product.id}" data-delta="1">+</button>
          </div>

          <button class="remove-item" data-remove="${product.id}">
            Remove
          </button>
        </div>
      </div>
    `;

    container.appendChild(row);
  });

  const totals = cartTotals();

  $("#cartSubtotal").textContent = money(totals.subtotal);
  $("#cartDelivery").textContent =
    totals.delivery ? money(totals.delivery) : "Free";

  $("#cartTotal").textContent = money(totals.total);
  $("#checkoutTotal").textContent = money(totals.total);
}

function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#overlay").classList.add("show");
}

function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#overlay").classList.remove("show");
}

function showProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  $("#modalContent").innerHTML = `
    <div class="modal-product-layout">
      <img src="${product.image}" alt="${product.name}">

      <div>
        <span class="eyebrow">${product.category}</span>

        <h2>${product.name}</h2>

        <div class="rating">
          ★ ${product.rating} (${product.reviews} reviews)
        </div>

        <div class="modal-price">${money(product.price)}</div>

        <p>${product.description}</p>

        <ul class="spec-list">
          ${Object.entries(product.specs).map(([key, value]) => `
            <li>
              <span>${key}</span>
              <b>${value}</b>
            </li>
          `).join("")}

          <li>
            <span>Delivery</span>
            <b>${product.price >= 100 ? "Free" : "$8"}</b>
          </li>
        </ul>

        <button class="btn dark-btn" data-modal-add="${product.id}">
          Add to cart
        </button>
      </div>
    </div>
  `;

  $("#productModal").classList.add("show");
}

function resetFilters() {
  category = "All";
  searchTerm = "";
  maxPrice = 1000;
  minRating = 0;

  $("#searchInput").value = "";
  $("#priceRange").value = 1000;
  $("#priceValue").textContent = "$1000";
  $("#ratingFilter").value = "0";
  $("#sortSelect").value = "featured";

  document.querySelectorAll(".category-chip").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.category === "All"
    );
  });

  renderProducts();
}

// All button interactions
document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");

  if (add) {
    addToCart(Number(add.dataset.add));
    return;
  }

  const view = event.target.closest("[data-view]");

  if (view) {
    showProduct(Number(view.dataset.view));
    return;
  }

  const categoryButton = event.target.closest("[data-category]");

  if (categoryButton) {
    setCategory(categoryButton.dataset.category);
    return;
  }

  const quantityButton = event.target.closest("[data-qty]");

  if (quantityButton) {
    const id = Number(quantityButton.dataset.qty);
    const item = cart.find(product => product.id === id);

    item.qty += Number(quantityButton.dataset.delta);

    if (item.qty <= 0) {
      cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    return;
  }

  const removeButton = event.target.closest("[data-remove]");

  if (removeButton) {
    cart = cart.filter(
      product => product.id !== Number(removeButton.dataset.remove)
    );

    saveCart();
    return;
  }

  const modalAdd = event.target.closest("[data-modal-add]");

  if (modalAdd) {
    addToCart(Number(modalAdd.dataset.modalAdd));
    $("#productModal").classList.remove("show");
    return;
  }

  if (event.target.closest("#openCart")) openCart();

  if (event.target.closest("#closeCart")) closeCart();

  if (event.target.id === "overlay") closeCart();

  if (event.target.closest("#goCheckout")) {
    if (cart.length) {
      closeCart();
      $("#checkoutModal").classList.add("show");
    }
  }

  if (event.target.closest("[data-close-modal]")) {
    $("#productModal").classList.remove("show");
  }

  if (event.target.closest("[data-close-checkout]")) {
    $("#checkoutModal").classList.remove("show");
  }

  if (event.target.closest("#clearFilters") ||
      event.target.closest("#resetEmpty")) {
    resetFilters();
  }
});

// Search
$("#searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

// Price filter
$("#priceRange").addEventListener("input", event => {
  maxPrice = Number(event.target.value);
  $("#priceValue").textContent = money(maxPrice);
  renderProducts();
});

// Sorting
$("#sortSelect").addEventListener("change", renderProducts);

// Rating
$("#ratingFilter").addEventListener("change", event => {
  minRating = Number(event.target.value);
  renderProducts();
});

// Search icon
$("#searchFocus").addEventListener("click", () => {
  $("#searchInput").focus();
  $("#shop").scrollIntoView({ behavior: "smooth" });
});

// Mobile menu
$("#menuToggle").addEventListener("click", () => {
  $("#navbar").classList.toggle("open");
});

// Checkout
$("#checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) return;

  const formData = new FormData(event.target);
  const totals = cartTotals();

  const order = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `${product.name} x ${item.qty} = ${money(product.price * item.qty)}`;
  }).join("\n");

  const message = `
Hello Techora!

Order:
${order}

Subtotal: ${money(totals.subtotal)}
Delivery: ${totals.delivery ? money(totals.delivery) : "Free"}
Total: ${money(totals.total)}

Name: ${formData.get("name")}
Phone: ${formData.get("phone")}
Address: ${formData.get("address")}
Notes: ${formData.get("notes") || "None"}
`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
});

// Keyboard close
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    $("#productModal").classList.remove("show");
    $("#checkoutModal").classList.remove("show");
  }
});

// Initial render
renderProducts();
renderCart();
