// Checkout Module

document.addEventListener('DOMContentLoaded', () => {
    initializeCheckout();
});

function initializeCheckout() {
    // Check if on checkout page
    if (document.querySelector('.checkout-container')) {
        setupPaymentMethods();
        setupCoupon();
        setupPlaceOrder();
        updateCartTotals();
    }
}

function setupPaymentMethods() {
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('cardDetails');
    const upiDetails = document.getElementById('upiDetails');

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            // Hide all payment details
            if (cardDetails) cardDetails.style.display = 'none';
            if (upiDetails) upiDetails.style.display = 'none';

            // Show selected payment details
            if (this.value === 'card' && cardDetails) {
                cardDetails.style.display = 'block';
            } else if (this.value === 'upi' && upiDetails) {
                upiDetails.style.display = 'block';
            }
        });
    });
}

function setupCoupon() {
    const applyBtn = document.getElementById('applyCoupon');
    const couponInput = document.getElementById('couponCode');

    if (applyBtn && couponInput) {
        applyBtn.addEventListener('click', () => {
            const code = couponInput.value.trim();
            if (code) {
                const discount = applyCoupon(code);
                if (discount > 0) {
                    applyDiscount(discount);
                }
            }
        });
    }
}

function applyDiscount(discountPercent) {
    const { subtotal, shipping, tax } = updateCartTotals();
    const discount = subtotal * (discountPercent / 100);
    const total = subtotal - discount + shipping + tax;

    // Update display with discount
    const grandTotalEl = document.getElementById('grandTotal');
    if (grandTotalEl) {
        grandTotalEl.textContent = `$${total.toFixed(2)}`;
    }

    // Store discount for order processing
    localStorage.setItem('appliedDiscount', JSON.stringify({
        percent: discountPercent,
        amount: discount
    }));
}

function setupPlaceOrder() {
    const placeOrderBtn = document.getElementById('placeOrder');
    
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', handlePlaceOrder);
    }
}

function handlePlaceOrder() {
    // Validate address form
    const addressForm = document.getElementById('addressForm');
    if (!validateAddressForm(addressForm)) {
        showToast('Please fill in all required address fields', 'error');
        return;
    }

    // Validate payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked');
    if (!paymentMethod) {
        showToast('Please select a payment method', 'error');
        return;
    }

    // Validate payment details
    if (!validatePaymentDetails(paymentMethod.value)) {
        return;
    }

    // Show loading animation
    showLoading();

    // Simulate order processing
    setTimeout(() => {
        hideLoading();
        showSuccess();
        
        // Generate order and redirect to invoice
        const order = generateOrder();
        localStorage.setItem('currentOrder', JSON.stringify(order));
        
        // Clear cart
        clearCart();
        
        // Redirect to invoice
        setTimeout(() => {
            window.location.href = 'invoice.html';
        }, 2000);
    }, 2000);
}

function validateAddressForm(form) {
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required]');
    for (let input of inputs) {
        if (!input.value.trim()) {
            input.style.borderColor = 'var(--error)';
            return false;
        }
        input.style.borderColor = '#ddd';
    }
    return true;
}

function validatePaymentDetails(method) {
    if (method === 'card') {
        const cardNumber = document.querySelector('.card-details input[placeholder="Card Number"]');
        const expiry = document.querySelector('.card-details input[placeholder="MM/YY"]');
        const cvv = document.querySelector('.card-details input[placeholder="CVV"]');

        if (!cardNumber?.value || !expiry?.value || !cvv?.value) {
            showToast('Please fill in all card details', 'error');
            return false;
        }

        // Basic card validation
        if (cardNumber.value.replace(/\s/g, '').length < 16) {
            showToast('Invalid card number', 'error');
            return false;
        }
    } else if (method === 'upi') {
        const upiId = document.querySelector('.upi-details input');
        if (!upiId?.value) {
            showToast('Please enter UPI ID', 'error');
            return false;
        }
    }

    return true;
}

function generateOrder() {
    const { subtotal, shipping, tax, total } = updateCartTotals();
    const discount = JSON.parse(localStorage.getItem('appliedDiscount')) || { amount: 0 };
    
    // Get address data
    const address = getAddressData();
    
    // Get payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    return {
        id: 'LUXE-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        date: new Date().toISOString(),
        items: [...cart],
        subtotal: subtotal,
        shipping: shipping,
        tax: tax,
        discount: discount.amount,
        total: total - discount.amount,
        address: address,
        paymentMethod: paymentMethod,
        status: 'confirmed'
    };
}

function getAddressData() {
    const inputs = document.querySelectorAll('#addressForm input');
    const address = {};
    
    inputs.forEach(input => {
        const placeholder = input.placeholder.toLowerCase().replace(/\s+/g, '');
        address[placeholder] = input.value;
    });

    return address;
}

function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function showSuccess() {
    const overlay = document.getElementById('successOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
        
        // Auto hide after animation
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 2000);
    }
}