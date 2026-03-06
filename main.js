const products = [
    // REMERAS (Prioridad 1)
    { id: 10, name: "Remera Oversize V1", category: "Remeras", price: "Gs. 180.000", image: "catalogo de kn/remera1.png", desc: "Corte moderno en algodón de alta densidad." },
    { id: 11, name: "Remera Graphic V2", category: "Remeras", price: "Gs. 190.000", image: "catalogo de kn/remera2.png", desc: "Estampado exclusivo con estética disruptiva." },
    { id: 12, name: "Remera Tech V3", category: "Remeras", price: "Gs. 210.000", image: "catalogo de kn/remera12.png", desc: "Tejido técnico transpirable y ligero." },
    { id: 13, name: "Remera Urban V6", category: "Remeras", price: "Gs. 170.000", image: "catalogo de kn/remera6.png", desc: "Diseño clásico con el toque KN PY." },
    { id: 14, name: "Remera Cyber V7", category: "Remeras", price: "Gs. 200.000", image: "catalogo de kn/remera7.png", desc: "Gráficos futuristas de alto impacto." },
    { id: 15, name: "Remera Minimal V8", category: "Remeras", price: "Gs. 165.000", image: "catalogo de kn/remera8.png", desc: "Sencillez y elegancia para el día a día." },

    // PANTALONES (Prioridad 2)
    { id: 16, name: "Pantalón Cargo Noir", category: "Pantalones", price: "Gs. 320.000", image: "catalogo de kn/pantalon.png", desc: "Múltiples bolsillos y ajuste regulable." },
    { id: 17, name: "Pantalón Tech Grey", category: "Pantalones", price: "Gs. 340.000", image: "catalogo de kn/pantalon2.png", desc: "Acabado repelente al agua y diseño táctico." },
    { id: 18, name: "Pantalón Urban Blue", category: "Pantalones", price: "Gs. 310.000", image: "catalogo de kn/pantalon3.png", desc: "Denim premium con corte moderno." },
    { id: 19, name: "Cargo Tact-4", category: "Pantalones", price: "Gs. 350.000", image: "catalogo de kn/panalon4.png", desc: "Máxima utilidad con estética tecwear." },

    // SHORTS (Prioridad 3)
    { id: 20, name: "Short Summer Drop", category: "Shorts", price: "Gs. 150.000", image: "catalogo de kn/short.png", desc: "Comodidad total para el estilo urbano." },
    { id: 21, name: "Short Active V2", category: "Shorts", price: "Gs. 160.000", image: "catalogo de kn/short2.png", desc: "Versatilidad y frescura en cada movimiento." },

    // ZAPATOS (Prioridad 4 - Ahora secundarios)
    { id: 1, name: "Sneaker Alpha-1", category: "Zapatos", price: "Gs. 450.000", image: "catalogo de kn/zapato1.png", desc: "Silueta futurista con suela de alto rendimiento." },
    { id: 2, name: "Sneaker Beta-2", category: "Zapatos", price: "Gs. 480.000", image: "catalogo de kn/zapato2.png", desc: "Detalles reflectivos y ajuste ergonómico." },
    { id: 3, name: "Sneaker Gamma-3", category: "Zapatos", price: "Gs. 520.000", image: "catalogo de kn/zapato3.png", desc: "Diseño minimalista con tecnología de amortiguación." },
    { id: 4, name: "Sneaker Delta-4", category: "Zapatos", price: "Gs. 490.000", image: "catalogo de kn/zapato4.png", desc: "Combinación de texturas y materiales premium." },
    { id: 5, name: "Sneaker Epsilon-5", category: "Zapatos", price: "Gs. 550.000", image: "catalogo de kn/zapato5.png", desc: "Edición limitada con acabados de lujo." },
    { id: 6, name: "Sneaker Zeta-6", category: "Zapatos", price: "Gs. 460.000", image: "catalogo de kn/zapato6.png", desc: "Estilo urbano versátil para el día a día." },
    { id: 7, name: "Sneaker Eta-7", category: "Zapatos", price: "Gs. 475.000", image: "catalogo de kn/zapato7.png", desc: "Ligereza y confort sin comprometer el estilo." },
    { id: 8, name: "Sneaker Theta-8", category: "Zapatos", price: "Gs. 510.000", image: "catalogo de kn/zapato8.png", desc: "Inspiración cyberpunk con detalles neón." },
    { id: 9, name: "Sneaker Iota-9", category: "Zapatos", price: "Gs. 535.000", image: "catalogo de kn/zapato9.png", desc: "La evolución del calzado urbano futurista." }
];

// Cart State
let cart = [];

// DOM Elements
const cartSidebar = document.getElementById('cartSidebar');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalLabel = document.getElementById('cartTotal');
const navLinks = document.getElementById('navLinks');
const mobileMenu = document.getElementById('mobileMenu');
const contactModal = document.getElementById('contactModal');
const contactBtn = document.getElementById('contactBtn');
const closeModal = document.getElementById('closeModal');
const checkoutBtn = document.getElementById('checkoutBtn');
const closeCart = document.getElementById('closeCart');

// Render Products
function renderProducts(category = 'All') {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    const filtered = category === 'All' ? products : products.filter(p => p.category === category);

    grid.innerHTML = filtered.map(p => `
        <div class="card reveal" data-category="${p.category}">
            <div class="card-img">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                <button class="add-to-cart-btn" onclick="addToCart(${p.id})"><i class="fas fa-plus"></i></button>
            </div>
            <div class="card-body">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <span class="category-tag">${p.category}</span>
                    <span style="font-size: 0.5rem; color: var(--text-secondary); opacity: 0.5;">COORD: 25.03 / 121.56</span>
                </div>
                <h3 class="card-title">${p.name}</h3>
                <p class="card-desc">${p.desc}</p>
                <div class="card-footer">
                    <span class="card-price">${p.price}</span>
                    <a href="https://wa.me/595986831133?text=Hola!%20Estoy%20interesado%20en:%20${encodeURIComponent(p.name)}" target="_blank" class="neon-btn sm">WhatsApp</a>
                </div>
            </div>
        </div>
    `).join('');

    initAnimations();
}

// Cart Logic
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    cart.push(product);
    updateCartUI();
    if (cartSidebar) cartSidebar.classList.add('active');
};

window.removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCartUI();
};

function updateCartUI() {
    if (!cartItemsContainer || !cartTotalLabel) return;

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h4>${item.name}</h4>
                <p>${item.price}</p>
            </div>
            <button onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');

    const total = cart.reduce((acc, item) => {
        const value = parseInt(item.price.replace(/[^\d]/g, ''));
        return acc + value;
    }, 0);
    cartTotalLabel.textContent = `Gs. ${total.toLocaleString()}`;
}

// Animations Logic
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Initialize Site
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // Filtering
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            const text = e.target.textContent.trim();
            const mapping = {
                'Remeras': 'Remeras',
                'Pantalones': 'Pantalones',
                'Shorts': 'Shorts',
                'Zapatos': 'Zapatos',
                'Tienda': 'All',
                'Inicio': 'All'
            };
            if (mapping[text]) {
                renderProducts(mapping[text]);
                if (navLinks) navLinks.classList.remove('active');
            }
        });
    });

    // Cart Sidebar Toggle
    if (closeCart) closeCart.addEventListener('click', () => {
        if (cartSidebar) cartSidebar.classList.remove('active');
    });

    // Checkout
    if (checkoutBtn) checkoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cart.length === 0) return alert("El carrito está vacío");
        const names = cart.map(p => p.name).join(', ');
        window.open(`https://wa.me/595986831133?text=Hola!%20Quiero%20finalizar%20mi%20pedido%20de:%20${encodeURIComponent(names)}`, '_blank');
    });

    // Mobile Menu
    if (mobileMenu) mobileMenu.addEventListener('click', () => {
        if (!navLinks) return;
        navLinks.classList.toggle('active');
        const spans = mobileMenu.querySelectorAll('span');
        if (spans.length >= 3) {
            spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
            spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
        }
    });

    // Contact Modal
    if (contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (contactModal) contactModal.classList.add('active');
        });
    }
    if (closeModal) closeModal.addEventListener('click', () => {
        if (contactModal) contactModal.classList.remove('active');
    });
    if (contactModal) contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) contactModal.classList.remove('active');
    });

    // Outfits & Delivery
    const outfitsGrid = document.getElementById('outfitsGrid');
    const deliveryGrid = document.getElementById('deliveryGrid');

    if (outfitsGrid) outfitsGrid.innerHTML = `
        <div class="card reveal">
            <div class="card-img"><img src="catalogo de kn/outfit.png"></div>
            <div class="card-body"><h3>Cyber Full Set V1</h3><p>Hoodie + Cargo + Sneaker</p><span class="card-price">Gs. 950.000</span></div>
        </div>
        <div class="card reveal">
            <div class="card-img"><img src="catalogo de kn/outfit2.png"></div>
            <div class="card-body"><h3>Street Tech Set V2</h3><p>Remera + Cargo + Sneaker</p><span class="card-price">Gs. 780.000</span></div>
        </div>
        <div class="card reveal">
            <div class="card-img"><img src="catalogo de kn/outfit3.png"></div>
            <div class="card-body"><h3>Minimal Urban Set V3</h3><p>Remera + Short + Sneaker</p><span class="card-price">Gs. 650.000</span></div>
        </div>
    `;

    if (deliveryGrid) deliveryGrid.innerHTML = `
        <div class="card reveal">
            <div class="card-img"><img src="catalogo de kn/ropa2.png"></div>
            <div class="card-body"><h3>Entrega Exitosa: Luque</h3><p>@comprador_fiel</p></div>
        </div>
        <div class="card reveal">
            <div class="card-img"><img src="catalogo de kn/ropa3.png"></div>
            <div class="card-body"><h3>Envío a Encarnación</h3><p>@cyber_py</p></div>
        </div>
    `;

    // Hero Buttons Logic
    const heroShopBtn = document.getElementById('heroShopBtn');
    const heroZapatosBtn = document.getElementById('heroZapatosBtn');

    if (heroShopBtn) {
        heroShopBtn.addEventListener('click', () => {
            renderProducts('All');
        });
    }

    if (heroZapatosBtn) {
        heroZapatosBtn.addEventListener('click', () => {
            renderProducts('Zapatos');
        });
    }

    // Smooth Scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            // Close mobile menu
            if (navLinks) navLinks.classList.remove('active');

            // Reset mobile menu items for next time
            const spans = mobileMenu ? mobileMenu.querySelectorAll('span') : [];
            if (spans.length >= 3) {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    initAnimations();
});
