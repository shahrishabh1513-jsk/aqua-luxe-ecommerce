// Main JavaScript File

// Global Variables
let currentUser = null;
let cart = [];
let products = [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadProducts();
    updateCartBadge();
    checkAuthStatus();
    initializeEventListeners();
    initializeScrollReveal();
});

// Initialize App
function initializeApp() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    // Check for saved user
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }

    // Initialize featured products if on home page
    if (document.getElementById('featuredProducts')) {
        displayFeaturedProducts();
    }
}

// Load Products (mock data)
function loadProducts() {
    products = [
        {
            id: 1,
            name: "Modern Chrome Faucet",
            price: 199.99,
            originalPrice: 249.99,
            category: "faucets",
            image: "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400",
            rating: 4.5,
            reviews: 128,
            description: "High-quality chrome faucet with modern design",
            inStock: true,
            sku: "FCT-001"
        },
        {
            id: 2,
            name: "Rain Shower Head",
            price: 299.99,
            originalPrice: 349.99,
            category: "showers",
            image: "https://images.unsplash.com/photo-1620628459187-9b3d41e0a344?w=400",
            rating: 5,
            reviews: 89,
            description: "Luxury rain shower head with multiple settings",
            inStock: true,
            sku: "SHR-001"
        },
        {
            id: 3,
            name: "LED Anti-fog Mirror",
            price: 399.99,
            originalPrice: 499.99,
            category: "mirrors",
            image: "https://images.unsplash.com/photo-1620628459750-552666997cf9?w=400",
            rating: 4,
            reviews: 56,
            description: "Smart mirror with LED lighting and anti-fog technology",
            inStock: true,
            sku: "MIR-001"
        },
        {
            id: 4,
            name: "Wall Mounted Cabinet",
            price: 159.99,
            originalPrice: 189.99,
            category: "storage",
            image: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=400",
            rating: 4.5,
            reviews: 34,
            description: "Modern wall-mounted bathroom cabinet",
            inStock: true,
            sku: "STR-001"
        },
        {
            id: 5,
            name: "Automatic Soap Dispenser",
            price: 49.99,
            originalPrice: 69.99,
            category: "dispensers",
            image: "https://images.unsplash.com/photo-1584622781562-1d987f7333c1?w=400",
            rating: 4,
            reviews: 212,
            description: "Touchless automatic soap dispenser",
            inStock: true,
            sku: "DSP-001"
        },
        {
            id: 6,
            name: "Heated Towel Rack",
            price: 229.99,
            originalPrice: 279.99,
            category: "towel-holders",
            image: "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400",
            rating: 4.5,
            reviews: 67,
            description: "Electric heated towel rack",
            inStock: true,
            sku: "TWL-001"
        }
    ];
}

// Display Featured Products
function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = products.slice(0, 4); // Show first 4 products
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

// Create Product Card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="action-btn" onclick="quickView(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${getStarRating(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
            </div>
        </div>
    `;
}

// Get Star Rating HTML
function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartBadge();
    showToast('Product added to cart!', 'success');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    showToast('Product removed from cart', 'info');
}

// Update Cart Quantity
function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartBadge();
        }
    }
}

// Save Cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart Badge
function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    badges.forEach(badge => {
        badge.textContent = totalItems;
    });
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${getToastIcon(type)}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 3000);
}

// Get Toast Icon
function getToastIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Check Authentication Status
function checkAuthStatus() {
    const authBtn = document.getElementById('authBtn');
    if (!authBtn) return;

    if (currentUser) {
        authBtn.textContent = 'My Account';
        authBtn.href = '#';
    } else {
        authBtn.textContent = 'Login';
        authBtn.href = 'login.html';
    }
}

// Update UI for Logged In User
function updateUIForLoggedInUser() {
    // Add user-specific UI updates here
    checkAuthStatus();
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Mobile Menu Toggle
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileMenu) {
        mobileMenu.addEventListener('click', toggleMobileMenu);
    }

    // Cart Icon Click
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            window.location.href = 'checkout.html';
        });
    }
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Initialize Scroll Reveal
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.category-card, .product-card, .feature').forEach(el => {
        observer.observe(el);
    });
}

// Quick View
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <div class="modal-body">
                <img src="${product.image}" alt="${product.name}">
                <div class="modal-info">
                    <h2>${product.name}</h2>
                    <div class="price">$${product.price.toFixed(2)}</div>
                    <p>${product.description}</p>
                    <button onclick="addToCart(${product.id})" class="add-to-cart-btn">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Add to Wishlist
function addToWishlist(productId) {
    showToast('Added to wishlist!', 'success');
}