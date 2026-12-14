
let cart = [];

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const addButtons = document.querySelectorAll(".add-btn");

// Add food items to cart
addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        updateCart();
    });
});

// Update cart details
const updateCart = () => {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach((item, index) => {
        const itemElement = document.createElement("p");

        itemElement.innerHTML = `
            ${item.name} - ₹${item.price} x ${item.quantity}
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(itemElement);
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCount.textContent = count;
    cartTotal.textContent = total;
};

// Remove cart item
const removeItem = (index) => {
    cart.splice(index, 1);
    updateCart();
};

// Search food items
const searchButton = document.getElementById("search-btn");

searchButton.addEventListener("click", () => {
    const searchValue = document.getElementById("search-input")
        .value.trim().toLowerCase();

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(card => {
        const foodName = card.querySelector("h3")
            .textContent.toLowerCase();

        const description = card.querySelector("p")
            .textContent.toLowerCase();

        if (foodName.includes(searchValue) ||
            description.includes(searchValue)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});

// Place order
document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Please add food items to your cart!");
    } else {
        alert("Your order has been placed successfully!");
        cart = [];
        updateCart();
    }
});
