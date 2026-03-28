const products = [
    { id: 1, name: "Goku Super Saiyan 4", category: "dragonball", price: 59, image: "./images/1) Goku SSJ4.png" },
    { id: 2, name: "Majin Buu", category: "dragonball", price: 46, image: "./images/2) Majin Buu.webp" },
    { id: 3, name: "Piccolo", category: "dragonball", price: 40, image: "./images/3) Piccolo.webp" },
    { id: 4, name: "Broly Legendario", category: "dragonball", price: 200, image: "./images/4) Broly.webp" },
    { id: 5, name: "Gogeta SSJ4", category: "dragonball", price: 150, image: "./images/5) Gogeta ssj4.jpg" },
    { id: 6, name: "Vegeta Blue", category: "dragonball", price: 200, image: "./images/6) Vegeta Blue.jpg" },
    { id: 7, name: "Gohan", category: "dragonball", price: 55, image: "./images/7) Gohan.jpg" },
    { id: 8, name: "Trunks del Futuro", category: "dragonball", price: 59, image: "./images/8) Trunks.webp" },
    { id: 9, name: "Jiren", category: "dragonball", price: 68, image: "./images/9) Jiren.webp" },
    { id: 10, name: "Naruto Uzumaki", category: "naruto", price: 49, image: "./images/10) Naruto Uzumaki.webp" },
    { id: 11, name: "Sasuke Uchiha", category: "naruto", price: 59, image: "./images/11) Sasuke Uchiha.webp" },
    { id: 12, name: "Itachi Uchiha", category: "naruto", price: 59, image: "./images/12) Itachi Uchiha.webp" },
    { id: 13, name: "Rock Lee", category: "naruto", price: 69, image: "./images/13) Rock Lee.webp" },
    { id: 14, name: "Orochimaru", category: "naruto", price: 59, image: "./images/14) Orochimaru.webp" },
    { id: 15, name: "Kakashi Hatake", category: "naruto", price: 55, image: "./images/15) Kakashi.jpg" },
    { id: 16, name: "Gaara del Desierto", category: "naruto", price: 69, image: "./images/16) Gaara.jpg" },
    { id: 17, name: "Jiraiya", category: "naruto", price: 89, image: "./images/17) Jiraiya.webp" },
    { id: 18, name: "Tsunade", category: "naruto", price: 49, image: "./images/18) Sakura.jpg" },
    { id: 19, name: "Spider-Man", category: "marvel", price: 69, image: "./images/19) Spiderman.webp" },
    { id: 20, name: "Iron Man", category: "marvel", price: 59, image: "./images/20) Iron Man.webp" },
    { id: 21, name: "Capitán América", category: "marvel", price: 69, image: "./images/21) Capitan America.webp" },
    { id: 22, name: "Venom", category: "marvel", price: 99, image: "./images/22) Venom.webp" },
    { id: 23, name: "Hulk", category: "marvel", price: 89, image: "./images/23) Hulk.jpg" },
    { id: 24, name: "Thor", category: "marvel", price: 60, image: "./images/24) Thor.webp" },
    { id: 25, name: "Scarlet Witch", category: "marvel", price: 69, image: "./images/25) Scarlet Witch.webp" },
    { id: 26, name: "Duende Verde", category: "marvel", price: 70, image: "./images/26) Duende Verde.webp" },
    { id: 27, name: "Deadpool", category: "marvel", price: 79, image: "./images/27) Deadpool.webp" }
];

let cart = [];
let favorites = [];
let currentProduct = null;
let currentFilter = 'all';

//Secciones
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section).classList.remove('hidden');

    if (section === 'shop') renderProducts(currentFilter);
    if (section === 'favorites') renderFavorites();
    if (section === 'cart') renderCart();
}

//Filtros
function filterCategory(category) {
    currentFilter = category;
    showSection('shop');
    updateActiveFilter();
}

function updateActiveFilter() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        const text = btn.textContent.trim();
        if (currentFilter === 'all' && text === 'Todos') btn.classList.add('active');
        else if (currentFilter === 'dragonball' && text.includes('Dragon Ball')) btn.classList.add('active');
        else if (currentFilter === 'naruto' && text.includes('Naruto')) btn.classList.add('active');
        else if (currentFilter === 'marvel' && text.includes('Marvel')) btn.classList.add('active');
    });
}

//Redenrizar productos
function renderProducts(category = 'all') {
    const container = document.getElementById('products');
    container.innerHTML = '';

    let filteredProducts = products;
    if (category !== 'all') {
        filteredProducts = products.filter(p => p.category === category);
    }

    if (filteredProducts.length === 0) {
        container.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 60px; font-size: 18px;">No se encontraron productos en esta categoría.</p>`;
        return;
    }

    filteredProducts.forEach(product => {
        const isFavorite = favorites.some(f => f.id === product.id);
        
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${product.image}" onclick="showProductDetail(${product.id})" alt="${product.name}">
            <h3 onclick="showProductDetail(${product.id})">${product.name}</h3>
            <p>S/ ${product.price}</p>
            
            <div class="product-buttons">
                <button class="btn-primary" onclick="event.stopImmediatePropagation(); addToCart(${product.id});">
                    🛒 Añadir al Carrito
                </button>
                <button onclick="event.stopImmediatePropagation(); toggleFavorite(${product.id});" 
                        class="btn-favorite ${isFavorite ? 'active' : ''}">
                    ${isFavorite ? '❤️' : '♡'}
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}

function showProductDetail(id) {
    currentProduct = products.find(p => p.id === id);
    if (!currentProduct) return;

    document.getElementById('modal-image').src = currentProduct.image;
    document.getElementById('modal-name').textContent = currentProduct.name;
    
    const catText = currentProduct.category === 'dragonball' ? '🐉 Dragon Ball' :
                    currentProduct.category === 'naruto' ? '🍥 Naruto' : '🦸 Marvel';
    document.getElementById('modal-category').textContent = catText;
    
    document.getElementById('modal-price').textContent = `S/ ${currentProduct.price}`;

    document.getElementById('product-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function addCurrentToCart() {
    if (currentProduct) addToCart(currentProduct.id);
    closeModal();
}

//carrito
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    showToast(`${product.name} agregado 🛒`);
    openCartSidebar();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding:80px; font-size:18px; color:#666;">Tu carrito está vacío 😕</p>`;
        document.getElementById('cart-total').textContent = "0";
        return;
    }

    cart.forEach((item, i) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>S/ ${item.price} c/u</p>
            <p><strong>Cantidad: ${item.quantity}</strong></p>
            <p style="color:#e67e22; font-weight:bold;">Subtotal: S/ ${subtotal}</p>
            
            <div class="quantity-controls">
                <button onclick="changeQuantity(${i}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${i}, 1)">+</button>
                <button onclick="removeFromCart(${i})" class="btn-delete">Eliminar</button>
            </div>
        `;
        container.appendChild(div);
    });

    document.getElementById('cart-total').textContent = total;
}

//  sidebar carrito
function openCartSidebar() {
    document.getElementById('cart-sidebar').classList.add('open');
    document.getElementById('cart-overlay').classList.add('show');
    renderSidebarCart();
}

function closeCartSidebar() {
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('show');
}

function renderSidebarCart() {
    const container = document.getElementById('sidebar-cart-items');
    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding:40px; color:#666;">Tu carrito está vacío</p>`;
        document.getElementById('sidebar-cart-total').textContent = "0";
        document.getElementById('sidebar-cart-count').textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const div = document.createElement('div');
        div.className = 'sidebar-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="sidebar-item-info">
                <h4>${item.name}</h4>
                <p>S/ ${item.price} c/u</p>
                <p><strong>Subtotal: S/ ${subtotal}</strong></p>
                
                <div class="quantity-controls" style="margin-top:10px;">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <button onclick="removeFromCart(${index})" style="margin-left:15px; color:red; background:none; border:none; font-weight:bold;">Eliminar</button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });

    document.getElementById('sidebar-cart-total').textContent = total;
    document.getElementById('sidebar-cart-count').textContent = cart.reduce((a, b) => a + b.quantity, 0);
}

// funciones auxiliares
function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    renderSidebarCart();
    renderCart();
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderSidebarCart();
    renderCart();
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function goToCart() {
    if (confirm("¿Estás seguro de que quieres vaciar todo el carrito 🤔?")) {
        cart = [];
        renderSidebarCart();
        renderCart();
        updateCartCount();
        closeCartSidebar();
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (confirm(`¿Deseas completar la compra por S/${total}?\n\n¡Gracias por tu compra!`)) {
        alert("✅ ¡Compra realizada con éxito 🥳🤗!");
        cart = [];
        renderSidebarCart();
        renderCart();
        updateCartCount();
        closeCartSidebar();
    }
}

function clearCart() {
    if (confirm("¿Quieres vaciar todo el carrito?")) {
        cart = [];
        renderCart();
        renderSidebarCart();
        updateCartCount();
    }
}

//favoritos
function toggleFavorite(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const index = favorites.findIndex(f => f.id === id);
    if (index === -1) {
        favorites.push(product);
    } else {
        favorites.splice(index, 1);
    }

    document.getElementById('fav-count').textContent = favorites.length;
    renderProducts(currentFilter);
    renderFavorites();
}

function renderFavorites() {
    const container = document.getElementById('favorites-list');
    container.innerHTML = '';

    if (favorites.length === 0) {
        container.innerHTML = `
            <p style="text-align:center; padding:80px; font-size:18px; color:#666;">
                Aún no tienes favoritos😕.<br><br>
                <button onclick="showSection('shop')" class="btn-primary">Ir a la Tienda</button>
            </p>`;
        return;
    }

    favorites.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${product.image}" onclick="showProductDetail(${product.id})" alt="${product.name}">
            <h3 onclick="showProductDetail(${product.id})">${product.name}</h3>
            <p>S/ ${product.price}</p>
            
            <div class="product-buttons">
                <button class="btn-primary" onclick="event.stopImmediatePropagation(); addToCart(${product.id});">
                    🛒 Añadir al Carrito
                </button>
                <button onclick="event.stopImmediatePropagation(); toggleFavorite(${product.id});" 
                        class="btn-favorite active">❤️ Eliminar</button>
            </div>
        `;
        container.appendChild(div);
    });
}

//registro
function showRegister() {
    document.getElementById('register-modal').style.display = 'flex';
}

function hideRegister() {
    document.getElementById('register-modal').style.display = 'none';
}

function register() {
    const name = document.getElementById('name').value.trim();
    if (name) {
        alert(`¡Bienvenido, ${name}!`);
        hideRegister();
    }
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

//inicio
showSection('home');