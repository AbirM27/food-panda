let cart = [];
let wishlist = [];
let orders = [];
let currentLocation = "Not Set";

function saveData() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("location", currentLocation);
}

function loadData() {

    let savedCart = localStorage.getItem("cart");
    let savedWishlist = localStorage.getItem("wishlist");
    let savedOrders = localStorage.getItem("orders");
    let savedLocation = localStorage.getItem("location");

    cart = savedCart ? JSON.parse(savedCart) : [];
    wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
    orders = savedOrders ? JSON.parse(savedOrders) : [];
    currentLocation = savedLocation ? savedLocation : "Not Set";
}

function generateID() {
    return "ID" + Date.now();
}

function findItem(array, id) {
    return array.find(item => item.id === id);
}

function removeItem(array, id) {
    return array.filter(item => item.id !== id);
}

function updateCartCount() {

    let count = 0;

    cart.forEach(item => {
        count += item.qty;
    });

    document.getElementById("cartCount").innerText = count;
}

function updateWishlistCount() {
    document.getElementById("wishlistCount").innerText = wishlist.length;
}

function initApp() {
    loadData();
    updateCartCount();
    updateWishlistCount();
}

document.addEventListener("DOMContentLoaded", initApp);

function addToCart(name, price, image) {

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: generateID(),
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }

    saveData();
    updateCartCount();
}

function increaseQty(id) {

    let item = findItem(cart, id);

    if (item) {
        item.qty += 1;
    }

    saveData();
    updateCartCount();
}

function decreaseQty(id) {

    let item = findItem(cart, id);

    if (item) {

        item.qty -= 1;

        if (item.qty <= 0) {
            cart = removeItem(cart, id);
        }
    }

    saveData();
    updateCartCount();
}

function removeFromCart(id) {

    cart = removeItem(cart, id);

    saveData();
    updateCartCount();
}

function toggleWishlist(name, price, image) {

    let existing = wishlist.find(item => item.name === name);

    if (existing) {
        wishlist = wishlist.filter(item => item.name !== name);
    } else {
        wishlist.push({
            id: generateID(),
            name: name,
            price: price,
            image: image
        });
    }

    saveData();
    updateWishlistCount();
}

function getCartTotal() {

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
    });

    return total;
}
function renderCart() {

    let cartTable = document.getElementById("cartItems");

    if (!cartTable) return;

    cartTable.innerHTML = "";

    cart.forEach(item => {

        cartTable.innerHTML += `
        <div class="cart-item">

            <img src="${item.image}" alt="food">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>৳${item.price}</p>

                <div class="quantity-box">

                    <button onclick="decreaseQty('${item.id}')">-</button>

                    <span>${item.qty}</span>

                    <button onclick="increaseQty('${item.id}')">+</button>

                </div>

                <div class="remove-item" onclick="removeFromCart('${item.id}')">
                    Remove
                </div>

            </div>

        </div>
        `;

    });

    updateTotal();
}

function updateTotal() {

    let subtotal = getCartTotal();

    let delivery = 60;

    let discount = subtotal > 1000 ? 100 : 0;

    let grandTotal = subtotal + delivery - discount;

    let subEl = document.getElementById("subtotal");
    let delEl = document.getElementById("deliveryFee");
    let disEl = document.getElementById("discount");
    let grandEl = document.getElementById("grandTotal");

    if (subEl) subEl.innerText = "৳" + subtotal;
    if (delEl) delEl.innerText = "৳" + delivery;
    if (disEl) disEl.innerText = "৳" + discount;
    if (grandEl) grandEl.innerText = "৳" + grandTotal;
}

function renderWishlist() {

    let container = document.getElementById("wishlistContainer");

    if (!container) return;

    container.innerHTML = "";

    wishlist.forEach(item => {

        container.innerHTML += `
        <div class="food-card">

            <img src="${item.image}" alt="food">

            <h3>${item.name}</h3>

            <h4>৳${item.price}</h4>

        </div>
        `;

    });
}

function renderFoods() {

    let container = document.getElementById("foodContainer");

    if (!container) return;

    let foods = [
        { name: "Burger", price: 250, image: "assets/images/burger.png" },
        { name: "Pizza", price: 550, image: "assets/images/pizza.png" },
        { name: "Biryani", price: 380, image: "assets/images/biryani.png" }
    ];

    container.innerHTML = "";

    foods.forEach(food => {

        container.innerHTML += `
        <div class="food-card">

            <img src="${food.image}" alt="food">

            <h3>${food.name}</h3>

            <p>Delicious ${food.name}</p>

            <h4>৳${food.price}</h4>

            <button onclick="addToCart('${food.name}', ${food.price}, '${food.image}')">
                Add To Cart
            </button>

            <button onclick="toggleWishlist('${food.name}', ${food.price}, '${food.image}')">
                ❤️
            </button>

        </div>
        `;

    });
}

function refreshUI() {
    renderCart();
    renderWishlist();
    renderFoods();
}
function searchFoods() {

    let input = document.getElementById("searchFood");

    if (!input) return;

    let keyword = input.value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        let name = card.querySelector("h3").innerText.toLowerCase();

        if (name.includes(keyword)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

function filterCategory() {

    let filter = document.getElementById("categoryFilter");

    if (!filter) return;

    let value = filter.value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        let name = card.querySelector("h3").innerText.toLowerCase();

        if (value === "all" || name.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

function openLocationModal() {

    let modal = document.getElementById("locationModal");

    if (modal) {
        modal.classList.add("active");
    }
}

function closeLocationModal() {

    let modal = document.getElementById("locationModal");

    if (modal) {
        modal.classList.remove("active");
    }
}

function saveLocation() {

    let input = document.getElementById("locationInput");

    if (input && input.value.trim() !== "") {
        currentLocation = input.value;
        saveData();
        showToast("Location Saved ✔");
        closeLocationModal();
    }
}

function showToast(message) {

    let toast = document.getElementById("toastNotification");

    if (!toast) return;

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {
        showToast("Cart is empty!");
        return;
    }

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let address = document.getElementById("deliveryLocation").value;
    let payment = document.getElementById("paymentMethod").value;

    let order = {
        id: generateID(),
        name,
        phone,
        address,
        payment,
        items: cart,
        total: getCartTotal(),
        date: new Date().toLocaleString()
    };

    orders.push(order);
    cart = [];

    saveData();

    updateCartCount();
    renderCart();

    showToast("Order Placed Successfully 🎉");
}

document.addEventListener("DOMContentLoaded", function () {

    initApp();

    renderFoods();
    renderCart();
    renderWishlist();

    let searchInput = document.getElementById("searchFood");
    let categoryFilter = document.getElementById("categoryFilter");

    if (searchInput) {
        searchInput.addEventListener("keyup", searchFoods);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterCategory);
    }

    let cartBtn = document.getElementById("cartBtn");
    let closeCart = document.getElementById("closeCart");

    if (cartBtn) {
        cartBtn.addEventListener("click", function () {
            document.getElementById("cartSidebar").classList.add("active");
        });
    }

    if (closeCart) {
        closeCart.addEventListener("click", function () {
            document.getElementById("cartSidebar").classList.remove("active");
        });
    }

    let locationBtn = document.getElementById("locationBtn");

    if (locationBtn) {
        locationBtn.addEventListener("click", openLocationModal);
    }

    let saveLocationBtn = document.getElementById("saveLocation");

    if (saveLocationBtn) {
        saveLocationBtn.addEventListener("click", saveLocation);
    }

    let checkoutForm = document.getElementById("checkoutForm");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", placeOrder);
    }

    let wishlistBtn = document.getElementById("wishlistBtn");

    if (wishlistBtn) {
        wishlistBtn.addEventListener("click", function () {
            renderWishlist();
            showToast("Wishlist Updated ❤️");
        });
    }

});