// Cart Module

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeCart();
});

function initializeCart() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    } else {
        cart = [];
    }

    // Update cart badge
    updateCartBadge();

    // If on checkout page, display cart items
    if (document.getElementById('cartItems')) {
        displayCartItems();
    }
}

// Display cart items on checkout page
function displayCartItems() {
    const cartContainer = document.getElementById('cartItems');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        updateCartTotals();
        return;
    }

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" min="1" max="99" 
                           onchange="updateCartQuantity(${item.id}, this.value)">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
                </div>
            </div>
        </div>
    `).join('');

    updateCartTotals();
}

// Update cart totals
function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 10 : 0;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shipping + tax;

    // Update DOM elements
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const grandTotalEl = document.getElementById('grandTotal');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (grandTotalEl) grandTotalEl.textContent = `$${total.toFixed(2)}`;

    return { subtotal, shipping, tax, total };
}

// Clear cart
function clearCart() {
    cart = [];
    saveCart();
    updateCartBadge();
    
    if (document.getElementById('cartItems')) {
        displayCartItems();
    }
    
    showToast('Cart cleared', 'info');
}

// Get cart total
function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Get cart count
function getCartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Apply coupon code
function applyCoupon(code) {
    // Mock coupon codes
    const coupons = {
        'SAVE10': 10,
        'SAVE20': 20,
        'WELCOME5': 5
    };

    const discount = coupons[code.toUpperCase()];
    
    if (discount) {
        showToast(`Coupon applied! ${discount}% discount`, 'success');
        return discount;
    } else {
        showToast('Invalid coupon code', 'error');
        return 0;
    }
}