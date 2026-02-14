// Invoice Module

document.addEventListener('DOMContentLoaded', () => {
    initializeInvoice();
});

function initializeInvoice() {
    // Check if on invoice page
    if (document.getElementById('invoiceContent')) {
        loadOrderData();
        setupPrintButton();
        setupPDFButton();
        setupReview();
    }
}

function loadOrderData() {
    const order = JSON.parse(localStorage.getItem('currentOrder'));
    
    if (!order) {
        showToast('No order found', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return;
    }

    // Display order details
    displayOrderDetails(order);
}

function displayOrderDetails(order) {
    // Order ID and Date
    document.getElementById('orderId').innerHTML = `Order #: <span>${order.id}</span>`;
    document.getElementById('orderDate').innerHTML = `Date: <span>${new Date(order.date).toLocaleDateString()}</span>`;

    // Address
    if (order.address) {
        document.getElementById('billingName').textContent = order.address.fullname || 'N/A';
        document.getElementById('billingAddress').textContent = order.address.addressline1 || 'N/A';
        document.getElementById('billingCity').textContent = order.address.city || 'N/A';
        document.getElementById('billingPhone').textContent = order.address.phonenumber || 'N/A';
        
        // Same for shipping (using same address for now)
        document.getElementById('shippingName').textContent = order.address.fullname || 'N/A';
        document.getElementById('shippingAddress').textContent = order.address.addressline1 || 'N/A';
        document.getElementById('shippingCity').textContent = order.address.city || 'N/A';
        document.getElementById('shippingPhone').textContent = order.address.phonenumber || 'N/A';
    }

    // Order items
    const itemsBody = document.getElementById('invoiceItems');
    if (itemsBody && order.items) {
        itemsBody.innerHTML = order.items.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>$${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
        `).join('');
    }

    // Summary
    document.getElementById('invoiceSubtotal').textContent = `$${order.subtotal?.toFixed(2) || '0.00'}`;
    document.getElementById('invoiceShipping').textContent = `$${order.shipping?.toFixed(2) || '0.00'}`;
    document.getElementById('invoiceTax').textContent = `$${order.tax?.toFixed(2) || '0.00'}`;
    document.getElementById('invoiceTotal').textContent = `$${order.total?.toFixed(2) || '0.00'}`;

    // Payment method
    const paymentMethod = document.getElementById('paymentMethod');
    if (paymentMethod) {
        let methodText = '';
        switch(order.paymentMethod) {
            case 'card':
                methodText = 'Credit Card';
                break;
            case 'upi':
                methodText = 'UPI';
                break;
            case 'cod':
                methodText = 'Cash on Delivery';
                break;
            default:
                methodText = order.paymentMethod;
        }
        paymentMethod.textContent = methodText;
    }
}

function setupPrintButton() {
    const printBtn = document.querySelector('.print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
}

function setupPDFButton() {
    const pdfBtn = document.getElementById('downloadPDF');
    if (pdfBtn && typeof html2pdf !== 'undefined') {
        pdfBtn.addEventListener('click', () => {
            const element = document.getElementById('invoiceContent');
            const opt = {
                margin:       1,
                filename:     `invoice-${Date.now()}.pdf`,
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2 },
                jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
            };
            
            html2pdf().set(opt).from(element).save();
            showToast('PDF downloaded successfully!', 'success');
        });
    }
}

function setupReview() {
    const stars = document.querySelectorAll('.star-rating i');
    const submitBtn = document.getElementById('submitReview');
    let selectedRating = 0;

    // Star rating interaction
    stars.forEach(star => {
        star.addEventListener('mouseover', function() {
            const rating = this.dataset.rating;
            highlightStars(rating);
        });

        star.addEventListener('mouseout', () => {
            highlightStars(selectedRating);
        });

        star.addEventListener('click', function() {
            selectedRating = this.dataset.rating;
            highlightStars(selectedRating);
        });
    });

    // Submit review
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const reviewText = document.getElementById('reviewText').value;
            
            if (selectedRating === 0) {
                showToast('Please select a rating', 'warning');
                return;
            }

            if (!reviewText.trim()) {
                showToast('Please write a review', 'warning');
                return;
            }

            // Save review
            saveReview(selectedRating, reviewText);
            
            showToast('Thank you for your review!', 'success');
            
            // Reset form
            selectedRating = 0;
            highlightStars(0);
            document.getElementById('reviewText').value = '';
        });
    }
}

function highlightStars(rating) {
    const stars = document.querySelectorAll('.star-rating i');
    stars.forEach(star => {
        const starRating = star.dataset.rating;
        if (starRating <= rating) {
            star.className = 'fas fa-star active';
        } else {
            star.className = 'far fa-star';
        }
    });
}

function saveReview(rating, text) {
    const order = JSON.parse(localStorage.getItem('currentOrder'));
    const user = getCurrentUser();
    
    const review = {
        orderId: order?.id,
        userId: user?.id,
        userName: user?.name || 'Anonymous',
        rating: rating,
        text: text,
        date: new Date().toISOString()
    };

    // Get existing reviews
    const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
    reviews.push(review);
    localStorage.setItem('reviews', JSON.stringify(reviews));
}