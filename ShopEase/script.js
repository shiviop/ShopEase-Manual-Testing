
"use strict";

// ========================================
// 1. PRODUCT DATA
// ========================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        description: "Enjoy high-quality sound with comfortable wireless headphones. Perfect for music, calls and everyday entertainment."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 2299,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
        description: "A stylish smartwatch for tracking daily activity and managing notifications."
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 1799,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        description: "Lightweight running shoes designed for comfortable everyday movement."
    },
    {
        id: 4,
        name: "Casual T-Shirt",
        category: "Fashion",
        price: 699,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        description: "A comfortable casual T-shirt suitable for everyday wear."
    },
    {
        id: 5,
        name: "Coffee Maker",
        category: "Home",
        price: 2499,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
        description: "Make your favourite coffee at home with this convenient coffee maker."
    },
    {
        id: 6,
        name: "Table Lamp",
        category: "Home",
        price: 999,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        description: "A modern table lamp for your bedroom, office or study table."
    },
    {
        id: 7,
        name: "Travel Backpack",
        category: "Accessories",
        price: 1299,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        description: "A spacious backpack suitable for travelling, college and daily use."
    },
    {
        id: 8,
        name: "Sunglasses",
        category: "Accessories",
        price: 899,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        description: "Stylish sunglasses designed to complement your everyday look."
    }
];


// ========================================
// 2. APPLICATION DATA
// ========================================

let cart = [];
let users = [];
let activeCategory = "All";
let searchQuery = "";
let currentUser = null;


// ========================================
// 3. HELPER FUNCTIONS
// ========================================

const $ = id => document.getElementById(id);

const formatPrice = amount =>
    "₹" + amount.toLocaleString("en-IN");

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "form-message " + type;
}

function openModal(id) {
    $(id).classList.add("show");
}

function closeModal(id) {
    $(id).classList.remove("show");
}


// ========================================
// 4. PRODUCT DISPLAY
// ========================================

function displayProducts() {

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesSearch;
    });

    const grid = $("productGrid");

    grid.innerHTML = "";

    filteredProducts.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">
            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <button class="add-btn" data-id="${product.id}">
                    Add to Cart
                </button>

                <button class="details-btn" data-id="${product.id}">
                    View Details
                </button>

            </div>
        `;

        grid.appendChild(card);
    });

    $("productCount").textContent =
        `${filteredProducts.length} Products`;

    $("noProducts").hidden =
        filteredProducts.length !== 0;
}

displayProducts();


// ========================================
// 5. SEARCH FUNCTIONALITY
// ========================================

function searchProducts() {

    searchQuery = $("searchInput").value.trim().toLowerCase();

    displayProducts();
}

$("searchInput").addEventListener("input", searchProducts);

$("searchBtn").addEventListener("click", searchProducts);


// ========================================
// 6. CATEGORY FILTER
// ========================================

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        activeCategory = this.dataset.category;

        displayProducts();
    });
});


// ========================================
// 7. ADD TO CART
// ========================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}


// ========================================
// 8. UPDATE CART
// ========================================

function updateCart() {

    const cartItems = $("cartItems");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalAmount = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    $("cartCount").textContent = totalQuantity;

    $("cartTotal").textContent = formatPrice(totalAmount);

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<div class="empty-cart">Your cart is empty.</div>';

        return;
    }

    cart.forEach(item => {

        const row = document.createElement("div");

        row.className = "cart-item";

        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">

                    <button data-action="decrease"
                            data-id="${item.id}">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="increase"
                            data-id="${item.id}">+</button>

                </div>

                <button class="remove-btn" data-id="${item.id}">
                    Remove
                </button>

            </div>
        `;

        cartItems.appendChild(row);
    });
}

updateCart();


// ========================================
// 9. PRODUCT AND CART BUTTONS
// ========================================

$("productGrid").addEventListener("click", function(event) {

    const addButton = event.target.closest(".add-btn");

    const detailsButton = event.target.closest(".details-btn");

    if (addButton) {

        addToCart(Number(addButton.dataset.id));

        addButton.textContent = "Added ✓";

        setTimeout(() => {
            addButton.textContent = "Add to Cart";
        }, 800);
    }

    if (detailsButton) {

        showProductDetails(Number(detailsButton.dataset.id));
    }
});


// CART QUANTITY AND REMOVE

$("cartItems").addEventListener("click", function(event) {

    const button = event.target;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    const item = cart.find(product => product.id === id);

    if (action === "increase" && item) {
        item.quantity++;
    }

    if (action === "decrease" && item) {

        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    if (button.classList.contains("remove-btn")) {

        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
});


// ========================================
// 10. CART OPEN AND CLOSE
// ========================================

function openCart() {
    $("cartDrawer").classList.add("open");
    $("cartOverlay").classList.add("show");
}

function closeCart() {
    $("cartDrawer").classList.remove("open");
    $("cartOverlay").classList.remove("show");
}

$("cartBtn").addEventListener("click", openCart);

$("closeCart").addEventListener("click", closeCart);

$("cartOverlay").addEventListener("click", closeCart);


// ========================================
// 11. PRODUCT DETAILS
// ========================================

function showProductDetails(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    $("productDetails").innerHTML = `
        <span class="eyebrow">PRODUCT INFORMATION</span>

        <img src="${product.image}"
             alt="${product.name}"
             class="detail-image">

        <p class="detail-category">${product.category}</p>

        <h2>${product.name}</h2>

        <p class="detail-price">${formatPrice(product.price)}</p>

        <p class="detail-description">
            ${product.description}
        </p>

        <button class="primary-btn full-btn" id="detailAddButton">
            Add to Cart
        </button>
    `;

    openModal("productModal");

    $("detailAddButton").addEventListener("click", function() {

        addToCart(id);

        this.textContent = "Added Successfully ✓";
    });
}


// ========================================
// 12. AUTHENTICATION MODAL
// ========================================

function setAuthMode(mode) {

    const isLogin = mode === "login";

    $("loginForm").hidden = !isLogin;

    $("registerForm").hidden = isLogin;

    $("loginTab").classList.toggle("active", isLogin);

    $("registerTab").classList.toggle("active", !isLogin);

    $("authTitle").textContent =
        isLogin ? "Welcome Back!" : "Create Account";

    $("authSubtitle").textContent =
        isLogin
        ? "Login to continue shopping."
        : "Join the ShopEase shopping community.";
}

function updateAuthButtons() {
    const isLoggedIn = Boolean(currentUser);

    $("loginBtn").hidden = isLoggedIn;
    $("registerBtn").hidden = isLoggedIn;
    $("logoutBtn").hidden = !isLoggedIn;
}

$("loginBtn").addEventListener("click", () => {
    setAuthMode("login");
    openModal("authModal");
});

$("registerBtn").addEventListener("click", () => {
    setAuthMode("register");
    openModal("authModal");
});

$("logoutBtn").addEventListener("click", () => {
    currentUser = null;
    updateAuthButtons();
});

$("loginTab").addEventListener("click", () => setAuthMode("login"));

$("registerTab").addEventListener("click", () => setAuthMode("register"));


// ========================================
// 13. REGISTRATION VALIDATION
// ========================================

$("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = $("registerName").value.trim();

    const email = $("registerEmail").value.trim().toLowerCase();

    const password = $("registerPassword").value;

    const confirmPassword = $("confirmPassword").value;

    const message = $("registerMessage");

    if (name.length < 2) {
        showMessage(message, "Enter a valid full name.", "error");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage(message, "Enter a valid email address.", "error");
        return;
    }

    if (password.length < 8) {
        showMessage(message, "Password must contain at least 8 characters.", "error");
        return;
    }

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        showMessage(message, "Password must include one uppercase letter and one number.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showMessage(message, "Passwords do not match.", "error");
        return;
    }

    const exists = users.some(user => user.email === email);

    if (exists) {
        showMessage(message, "This email is already registered.", "error");
        return;
    }

    users.push({
        name,
        email,
        password
    });

    showMessage(message, "Registration successful! Please login.", "success");

    this.reset();

    // Switch to login after successful registration
    setTimeout(() => {
        setAuthMode("login");
        $("loginEmail").value = email;
    }, 1000);
});


// ========================================
// 14. LOGIN VALIDATION
// ========================================

$("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = $("loginEmail").value.trim().toLowerCase();

    const password = $("loginPassword").value;

    const message = $("loginMessage");

    const user = users.find(item =>
        item.email === email && item.password === password
    );

    if (!user) {
        showMessage(message, "Invalid email or password.", "error");
        return;
    }

    currentUser = user;
    updateAuthButtons();

    showMessage(message, "Login successful! Welcome " + user.name, "success");

    this.reset();

    setTimeout(() => {
        closeModal("authModal");
    }, 1000);
});
 


// ========================================
// 17. CHECKOUT OPEN AND SUMMARY
// ========================================

function displayCheckoutSummary() {

    const checkoutItems = $("checkoutItems");

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        const row = document.createElement("p");

        row.textContent =
            `${item.name} × ${item.quantity} — ${formatPrice(item.price * item.quantity)}`;

        checkoutItems.appendChild(row);
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    $("checkoutTotal").textContent = formatPrice(total);
}

$("checkoutBtn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    displayCheckoutSummary();

    closeCart();

    $("checkoutForm").reset();

    $("checkoutMessage").textContent = "";

    if (currentUser) {
        $("customerName").value = currentUser.name;
        $("customerEmail").value = currentUser.email;
    }

    openModal("checkoutModal");
});


// ========================================
// 18. CHECKOUT VALIDATION
// ========================================

$("checkoutForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = $("customerName").value.trim();

    const email = $("customerEmail").value.trim();

    const phone = $("customerPhone").value.trim();

    const address = $("customerAddress").value.trim();

    const city = $("customerCity").value.trim();

    const pin = $("customerPin").value.trim();

    const payment = $("paymentMethod").value;

    const message = $("checkoutMessage");

    if (!name || !email || !phone || !address ||
        !city || !pin || !payment) {

        showMessage(message, "Please complete all required fields.", "error");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage(message, "Enter a valid email address.", "error");
        return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
        showMessage(message, "Enter a valid 10-digit Indian mobile number.", "error");
        return;
    }

    if (!/^[0-9]{6}$/.test(pin)) {
        showMessage(message, "PIN code must contain exactly 6 digits.", "error");
        return;
    }

    if (cart.length === 0) {
        showMessage(message, "Your cart is empty.", "error");
        return;
    }

    // Generate a demo order number
    const orderId = "SE" + Date.now().toString().slice(-8);

    $("orderId").textContent = "Order ID: " + orderId;

    // Clear the cart after successful demo checkout
    cart = [];

    updateCart();

    this.reset();

    closeModal("checkoutModal");

    openModal("successModal");
});


// ========================================
// 18. CONTINUE SHOPPING
// ========================================

$("continueShopping").addEventListener("click", function() {

    closeModal("successModal");

    window.location.hash = "products";

    window.scrollTo({
        top: document.getElementById("products").offsetTop,
        behavior: "smooth"
    });
});


// ========================================
// 19. CLOSE ALL MODALS
// ========================================

document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", function() {

        closeModal(this.dataset.close);
    });
});

// Close popup by clicking outside
document.querySelectorAll(".modal-overlay").forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === this) {
            this.classList.remove("show");
        }
    });
});

// Close popup with Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal-overlay.show").forEach(modal => {
            modal.classList.remove("show");
        });

        closeCart();
    }
});


// ========================================
// 20. INITIALIZE WEBSITE
// ========================================

displayProducts();

updateCart();

setAuthMode("login");

console.log("ShopEase website initialized successfully!");

