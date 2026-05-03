// Product Data
const products = [
    {
        id: 1,
        name: "Premium Multivitamins",
        category: "wellness",
        price: 24.99,
        tag: "Best Seller",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 2,
        name: "Hydrating Facial Serum",
        category: "skincare",
        price: 35.00,
        tag: "New Arrival",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 3,
        name: "Pain Relief Gel",
        category: "otc",
        price: 12.50,
        tag: "Effective",
        image: "https://images.unsplash.com/photo-1550573105-05860d62d46e?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 4,
        name: "Organic Baby Lotion",
        category: "baby",
        price: 18.99,
        tag: "Gentle",
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 5,
        name: "Whey Protein Isolate",
        category: "nutrition",
        price: 45.00,
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1593094859910-841f000d7382?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 6,
        name: "Antiseptic Liquid",
        category: "personal",
        price: 8.99,
        tag: "First Aid",
        image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=400"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('mediswift_cart')) || [];

// UI Elements
const featuredGrid = document.getElementById('featured-products');
const cartTrigger = document.getElementById('cart-trigger');
const cartClose = document.getElementById('cart-close');
const cartDrawer = document.getElementById('cart-drawer');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElements = document.querySelectorAll('.cart-count');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (featuredGrid) renderFeaturedProducts();
    updateCartUI();
    
    // Setup listeners
    if (cartTrigger) {
        cartTrigger.addEventListener('click', openCart);
    }
    if (cartClose) {
        cartClose.addEventListener('click', closeCart);
    }
    if (overlay) {
        overlay.addEventListener('click', closeCart);
    }
});

// Render Featured Products
function renderFeaturedProducts() {
    featuredGrid.innerHTML = products.slice(0, 3).map(product => `
        <div class="product-card">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <span class="product-tag">${product.tag}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn btn-primary add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    openCart();
    
    // Animation effect
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added!";
    btn.style.background = "var(--success)";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "var(--primary)";
    }, 2000);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('mediswift_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.innerText = totalItems);
    
    // Update drawer items
    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted); margin-top: 50px;">Your cart is empty</p>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div style="display: flex; gap: 15px; margin-bottom: 20px; align-items: center; border-bottom: 1px solid #f7fafc; padding-bottom: 15px;">
                    <img src="${item.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                    <div style="flex: 1;">
                        <h4 style="font-size: 0.9rem; margin-bottom: 5px;">${item.name}</h4>
                        <div style="color: var(--primary); font-weight: 700;">$${(item.price * item.quantity).toFixed(2)}</div>
                        <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
                            <button onclick="updateQuantity(${item.id}, -1)" style="border: 1px solid #ddd; background: none; border-radius: 4px; padding: 2px 8px; cursor: pointer;">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" style="border: 1px solid #ddd; background: none; border-radius: 4px; padding: 2px 8px; cursor: pointer;">+</button>
                        </div>
                    </div>
                    <i class="fas fa-trash" onclick="removeFromCart(${item.id})" style="color: var(--danger); cursor: pointer; font-size: 0.8rem;"></i>
                </div>
            `).join('');
        }
        
        // Update total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalElement.innerText = `$${total.toFixed(2)}`;
    }
}

function openCart() {
    cartDrawer.classList.add('open');
    overlay.classList.add('active');
}

function closeCart() {
    cartDrawer.classList.remove('open');
    overlay.classList.remove('active');
}

// Product Filtering logic (for shop.html)
function filterProducts(category) {
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    const shopGrid = document.getElementById('shop-products');
    if (shopGrid) {
        shopGrid.innerHTML = filtered.map(product => `
            <div class="product-card">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <span class="product-tag">${product.tag}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="btn btn-primary add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }
}
