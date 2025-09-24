let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    document.querySelectorAll("#cart-count").forEach(span => {
        span.textContent = cart.length;
    });
}

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

function loadCartItems() {
    const cartItemsDiv = document.getElementById("cart-items");
    cartItemsDiv.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.innerHTML = `${item.name} - $${item.price} <button onclick="removeItem(${index})">Remove</button>`;
        cartItemsDiv.appendChild(div);
    });
    document.getElementById("total").textContent = "Total: $" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

function checkout() {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Checkout successful!");
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

// Initialize
updateCartCount();
if(document.getElementById("cart-items")) {
    loadCartItems();
}
