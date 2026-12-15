
const products = [
    { id: 1, name: "Hamburguesa clásica", category: "Hamburguesas", price: 350, emoji: "🍔", description: "Carne, queso, lechuga y salsa especial." },
    { id: 2, name: "Hamburguesa doble", category: "Hamburguesas", price: 480, emoji: "🍔", description: "Doble carne y doble queso." },
    { id: 3, name: "Pizza pepperoni", category: "Pizzas", price: 650, emoji: "🍕", description: "Pizza con queso y pepperoni." },
    { id: 4, name: "Pizza de queso", category: "Pizzas", price: 550, emoji: "🍕", description: "Queso mozzarella y salsa de tomate." },
    { id: 5, name: "Pollo frito", category: "Pollo", price: 420, emoji: "🍗", description: "Pollo crujiente recién preparado." },
    { id: 6, name: "Alitas BBQ", category: "Pollo", price: 390, emoji: "🍗", description: "Alitas con salsa BBQ." }
];

let cart = [];

function money(amount) {
    return "RD$ " + amount.toLocaleString("es-DO");
}

function renderProducts(category = "Todos") {
    const grid = document.getElementById("product-grid");

    const filtered = category === "Todos"
        ? products
        : products.filter(product => product.category === category);

    grid.innerHTML = filtered.map(product => `
        <article class="product">
            <div class="food-image">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">${money(product.price)}</div>
            <button class="add-button" onclick="addToCart(${product.id})">
                + Agregar al carrito
            </button>
        </article>
    `).join("");
}

function filterProducts(category, button) {
    document.querySelectorAll(".filter").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");
    renderProducts(category);
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function removeFromCart(id) {
    const item = cart.find(product => product.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

function updateCart() {
    const container = document.getElementById("cart-items");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = money(total);

    if (cart.length === 0) {
        container.innerHTML = "<p>Tu carrito está vacío. ¡Agrega algo delicioso!</p>";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.emoji} ${item.name}</strong>
                <p>${item.quantity} x ${money(item.price)}</p>
            </div>
            <div>
                <strong>${money(item.price * item.quantity)}</strong>
                <br>
                <button onclick="removeFromCart(${item.id})">−</button>
            </div>
        </div>
    `).join("");
}

function toggleCart() {
    document.getElementById("cart-panel").classList.add("open");
    document.getElementById("cart-overlay").classList.add("open");
}

function closeCart() {
    document.getElementById("cart-panel").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("open");
}

function checkout() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega productos antes de confirmar.");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderNumber = Math.floor(1000 + Math.random() * 9000);

    alert(
        "¡Pedido confirmado!\n\n" +
        "Número de pedido: #" + orderNumber + "\n" +
        "Total: " + money(total) + "\n\n" +
        "Gracias por comprar en DeliveryExpress."
    );

    cart = [];
    updateCart();
    closeCart();
}

renderProducts();
updateCart();
