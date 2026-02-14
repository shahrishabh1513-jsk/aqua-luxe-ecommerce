// Complete Products Module - All in One File

// Global products data
const products = [
    {
        id: 1,
        name: "Modern Chrome Faucet",
        price: 199.99,
        originalPrice: 249.99,
        category: "faucets",
        image: "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400",
        rating: 4.5,
        reviews: 128,
        description: "High-quality chrome faucet with modern design. Features ceramic disc cartridge for drip-free performance and easy installation. Perfect for contemporary bathrooms.",
        inStock: true,
        sku: "FCT-001",
        colors: ["Chrome", "Brushed Nickel", "Matte Black"],
        images: [
            "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400",
            "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400",
            "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400"
        ]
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
        description: "Luxury rain shower head with multiple settings. Features self-cleaning nozzles and anti-clog design. Creates a relaxing rainfall experience.",
        inStock: true,
        sku: "SHR-001",
        colors: ["Chrome", "Brushed Nickel"],
        images: [
            "https://images.unsplash.com/photo-1620628459187-9b3d41e0a344?w=400",
            "https://images.unsplash.com/photo-1620628459187-9b3d41e0a344?w=400",
            "https://images.unsplash.com/photo-1620628459187-9b3d41e0a344?w=400"
        ]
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
        description: "Smart mirror with LED lighting and anti-fog technology. Features touch controls, color temperature adjustment, and built-in defogger.",
        inStock: true,
        sku: "MIR-001",
        colors: ["Silver", "Black"],
        images: [
            "https://images.unsplash.com/photo-1620628459750-552666997cf9?w=400",
            "https://images.unsplash.com/photo-1620628459750-552666997cf9?w=400",
            "https://images.unsplash.com/photo-1620628459750-552666997cf9?w=400"
        ]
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
        description: "Modern wall-mounted bathroom cabinet with soft-close hinges. Features adjustable shelves and moisture-resistant finish.",
        inStock: true,
        sku: "STR-001",
        colors: ["White", "Oak", "Walnut"],
        images: [
            "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=400",
            "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=400",
            "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=400"
        ]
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
        description: "Touchless automatic soap dispenser with infrared sensor. Adjustable soap amount and sleek modern design.",
        inStock: true,
        sku: "DSP-001",
        colors: ["White", "Black", "Stainless"],
        images: [
            "https://images.unsplash.com/photo-1584622781562-1d987f7333c1?w=400",
            "https://images.unsplash.com/photo-1584622781562-1d987f7333c1?w=400",
            "https://images.unsplash.com/photo-1584622781562-1d987f7333c1?w=400"
        ]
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
        description: "Electric heated towel rack with thermostat control. Keeps towels warm and dry while adding luxury to your bathroom.",
        inStock: true,
        sku: "TWL-001",
        colors: ["Chrome", "Brushed Nickel", "Matte Black"],
        images: [
            "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400",
            "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400",
            "https://images.unsplash.com/photo-1584622650111-993b426ec4dc?w=400"
        ]
    }
];

// DOM Elements
let productsGrid;
let filterSidebar;
let searchInput;
let sortSelect;
let priceMinInput;
let priceMaxInput;
let minPriceSpan;
let maxPriceSpan;
let categoryCheckboxes;
let applyFiltersBtn;

// Initialize Products Page
document.addEventListener('DOMContentLoaded', () => {
    initializeProducts();
});

function initializeProducts() {
    // Get DOM elements
    productsGrid = document.getElementById('productsGrid');
    filterSidebar = document.querySelector('.filter-sidebar');
    searchInput = document.getElementById('searchInput');
    sortSelect = document.getElementById('sort');
    priceMinInput = document.getElementById('priceMin');
    priceMaxInput = document.getElementById('priceMax');
    minPriceSpan = document.getElementById('minPrice');
    maxPriceSpan = document.getElementById('maxPrice');
    applyFiltersBtn = document.querySelector('.apply-filters');
    categoryCheckboxes = document.querySelectorAll('.category-filters input');

    // Check if on products page
    if (productsGrid) {
        displayProducts();
        setupFilters();
        setupSearch();
        setupSort();
        setupMobileFilter();
    }
    
    // Check if on product details page
    if (document.querySelector('.product-details-container')) {
        loadProductDetails();
        setupImageGallery();
        setupQuantitySelector();
        setupAddToCart();
        setupColorOptions();
    }

    // Check if on home page with featured products
    if (document.getElementById('featuredProducts')) {
        displayFeaturedProducts();
    }
}

// ==================== PRODUCTS PAGE FUNCTIONS ====================

function displayProducts() {
    if (!productsGrid) return;

    const filteredProducts = filterProducts();
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button onclick="resetFilters()" class="reset-filters-btn">Reset Filters</button>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    attachProductCardEvents();
}

function createProductCard(product) {
    const discount = product.originalPrice ? 
        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-badge ${discount > 0 ? 'sale' : 'new'}">
                ${discount > 0 ? `${discount}% OFF` : 'NEW'}
            </div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-actions">
                    <button class="action-btn quick-view-btn" onclick="event.stopPropagation(); quickView(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="action-btn wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price-container">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? 
                        `<span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-rating">
                    ${getStarRating(product.rating)}
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <p class="product-category">${product.category}</p>
            </div>
        </div>
    `;
}

function attachProductCardEvents() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't navigate if clicking on buttons
            if (e.target.closest('.action-btn')) return;
            
            const productId = card.dataset.id;
            window.location.href = `product-details.html?id=${productId}`;
        });
    });
}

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

function filterProducts() {
    let filtered = [...products];

    // Category filter
    const selectedCategories = Array.from(categoryCheckboxes || [])
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    // Price filter
    const minPrice = priceMinInput ? parseInt(priceMinInput.value) || 0 : 0;
    const maxPrice = priceMaxInput ? parseInt(priceMaxInput.value) || 1000 : 1000;
    
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

    // Search filter
    if (searchInput && searchInput.value.trim()) {
        const searchTerm = searchInput.value.toLowerCase().trim();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }

    return filtered;
}

function setupFilters() {
    // Price range display
    if (priceMinInput && minPriceSpan) {
        priceMinInput.addEventListener('input', () => {
            minPriceSpan.textContent = priceMinInput.value;
        });
    }

    if (priceMaxInput && maxPriceSpan) {
        priceMaxInput.addEventListener('input', () => {
            maxPriceSpan.textContent = priceMaxInput.value;
        });
    }

    // Apply filters button
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', () => {
            displayProducts();
            showToast('Filters applied', 'success');
        });
    }

    // Category checkboxes
    if (categoryCheckboxes) {
        categoryCheckboxes.forEach(cb => {
            cb.addEventListener('change', () => {
                // Optional: auto-apply filters on checkbox change
                // displayProducts();
            });
        });
    }
}

function setupSearch() {
    if (searchInput) {
        searchInput.addEventListener('input', debounce(() => {
            displayProducts();
        }, 300));

        // Add search clear button
        const searchContainer = searchInput.parentElement;
        const clearBtn = document.createElement('i');
        clearBtn.className = 'fas fa-times search-clear';
        clearBtn.style.display = 'none';
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            clearBtn.style.display = 'none';
            displayProducts();
        });
        
        searchContainer.appendChild(clearBtn);

        searchInput.addEventListener('input', () => {
            clearBtn.style.display = searchInput.value ? 'block' : 'none';
        });
    }
}

function setupSort() {
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const filtered = filterProducts();
            const sorted = sortProducts(filtered, sortSelect.value);
            if (productsGrid) {
                productsGrid.innerHTML = sorted.map(product => createProductCard(product)).join('');
                attachProductCardEvents();
            }
        });
    }
}

function sortProducts(productsArray, sortBy) {
    const sorted = [...productsArray];
    
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}

function resetFilters() {
    // Reset category checkboxes
    if (categoryCheckboxes) {
        categoryCheckboxes.forEach(cb => cb.checked = false);
    }

    // Reset price range
    if (priceMinInput) {
        priceMinInput.value = 0;
        if (minPriceSpan) minPriceSpan.textContent = '0';
    }
    
    if (priceMaxInput) {
        priceMaxInput.value = 1000;
        if (maxPriceSpan) maxPriceSpan.textContent = '1000';
    }

    // Reset search
    if (searchInput) {
        searchInput.value = '';
        const clearBtn = document.querySelector('.search-clear');
        if (clearBtn) clearBtn.style.display = 'none';
    }

    // Reset sort
    if (sortSelect) {
        sortSelect.value = 'default';
    }

    displayProducts();
    showToast('Filters reset', 'info');
}

function setupMobileFilter() {
    // Add mobile filter toggle button
    if (window.innerWidth <= 991 && filterSidebar) {
        const filterToggle = document.createElement('button');
        filterToggle.className = 'mobile-filter-toggle';
        filterToggle.innerHTML = '<i class="fas fa-filter"></i> Filters';
        
        const productsHeader = document.querySelector('.products-header');
        if (productsHeader) {
            productsHeader.insertBefore(filterToggle, productsHeader.firstChild);
        }

        filterToggle.addEventListener('click', () => {
            filterSidebar.classList.toggle('active');
            
            // Add overlay
            let overlay = document.querySelector('.filter-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.className = 'filter-overlay';
                document.body.appendChild(overlay);
            }
            
            overlay.classList.toggle('active');
            
            overlay.addEventListener('click', () => {
                filterSidebar.classList.remove('active');
                overlay.classList.remove('active');
            });
        });
    }
}

// ==================== PRODUCT DETAILS PAGE FUNCTIONS ====================

function loadProductDetails() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1;
    
    const product = products.find(p => p.id === productId) || products[0];
    
    if (product) {
        displayProductDetails(product);
        loadRelatedProducts(product.category, product.id);
        loadReviews(product.id);
    }
}

function displayProductDetails(product) {
    // Basic info
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productPrice').textContent = `$${product.price.toFixed(2)}`;
    
    if (product.originalPrice) {
        document.getElementById('originalPrice').textContent = `$${product.originalPrice.toFixed(2)}`;
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        document.getElementById('discount').textContent = `${discount}% OFF`;
    } else {
        document.querySelector('.original-price').style.display = 'none';
        document.querySelector('.discount').style.display = 'none';
    }
    
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productSKU').textContent = product.sku;
    document.getElementById('productCategory').textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
    
    // Stock status
    const stockStatus = document.getElementById('stockStatus');
    if (product.inStock) {
        stockStatus.textContent = 'In Stock';
        stockStatus.className = 'in-stock';
    } else {
        stockStatus.textContent = 'Out of Stock';
        stockStatus.className = 'out-stock';
    }

    // Main image
    const mainImage = document.getElementById('mainProductImage');
    if (mainImage) {
        mainImage.src = product.image;
        mainImage.alt = product.name;
    }

    // Rating stars
    const starsContainer = document.getElementById('productStars');
    if (starsContainer) {
        starsContainer.innerHTML = getStarRating(product.rating);
    }

    document.getElementById('ratingCount').textContent = `(${product.reviews} reviews)`;

    // Load thumbnails
    loadThumbnails(product);
    
    // Load color options
    loadColorOptions(product);
}

function loadThumbnails(product) {
    const thumbnailSlider = document.getElementById('thumbnailSlider');
    if (!thumbnailSlider) return;

    const images = product.images || [product.image, product.image, product.image];
    
    thumbnailSlider.innerHTML = images.map((img, index) => `
        <img src="${img}" alt="Thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" 
             onclick="changeMainImage(this)">
    `).join('');
}

function changeMainImage(thumbnail) {
    const mainImage = document.getElementById('mainProductImage');
    if (mainImage) {
        mainImage.src = thumbnail.src;
        
        // Update active thumbnail
        document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
        thumbnail.classList.add('active');
    }
}

function loadColorOptions(product) {
    const colorContainer = document.querySelector('.color-options');
    if (!colorContainer || !product.colors) return;

    colorContainer.innerHTML = product.colors.map(color => `
        <span class="color-option" style="background: ${getColorCode(color)}" title="${color}"></span>
    `).join('');

    // Add click event to color options
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function getColorCode(color) {
    const colorMap = {
        'Chrome': '#C0C0C0',
        'Brushed Nickel': '#A9A9A9',
        'Matte Black': '#36454F',
        'White': '#FFFFFF',
        'Black': '#000000',
        'Silver': '#C0C0C0',
        'Oak': '#806517',
        'Walnut': '#5C4033',
        'Stainless': '#C0C0C0'
    };
    return colorMap[color] || '#CCCCCC';
}

function setupImageGallery() {
    const mainImage = document.getElementById('mainProductImage');
    const zoomLens = document.querySelector('.zoom-lens');
    const zoomedImage = document.querySelector('.zoomed-image');

    if (mainImage && zoomLens && zoomedImage) {
        mainImage.addEventListener('mousemove', (e) => {
            const rect = mainImage.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const lensSize = 100;
            
            // Calculate lens position
            let lensX = x - lensSize / 2;
            let lensY = y - lensSize / 2;
            
            // Constrain lens within image bounds
            lensX = Math.max(0, Math.min(lensX, rect.width - lensSize));
            lensY = Math.max(0, Math.min(lensY, rect.height - lensSize));
            
            // Position lens
            zoomLens.style.left = lensX + 'px';
            zoomLens.style.top = lensY + 'px';
            
            // Calculate zoom position
            const zoomX = (lensX / rect.width) * 100;
            const zoomY = (lensY / rect.height) * 100;
            
            // Update zoomed image
            zoomedImage.style.backgroundImage = `url(${mainImage.src})`;
            zoomedImage.style.backgroundPosition = `${zoomX}% ${zoomY}%`;
            zoomedImage.style.backgroundSize = '200%';
        });

        mainImage.addEventListener('mouseleave', () => {
            zoomLens.style.display = 'none';
            zoomedImage.style.display = 'none';
        });

        mainImage.addEventListener('mouseenter', () => {
            zoomLens.style.display = 'block';
            zoomedImage.style.display = 'block';
        });
    }
}

function setupQuantitySelector() {
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');

    if (decreaseBtn && quantityInput) {
        decreaseBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) - 1;
            if (value < 1) value = 1;
            quantityInput.value = value;
        });
    }

    if (increaseBtn && quantityInput) {
        increaseBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) + 1;
            if (value > 99) value = 99;
            quantityInput.value = value;
        });
    }

    if (quantityInput) {
        quantityInput.addEventListener('change', function() {
            let value = parseInt(this.value);
            if (isNaN(value) || value < 1) value = 1;
            if (value > 99) value = 99;
            this.value = value;
        });
    }
}

function setupAddToCart() {
    const addToCartBtn = document.getElementById('addToCartBtn');
    const buyNowBtn = document.getElementById('buyNowBtn');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const urlParams = new URLSearchParams(window.location.search);
            const productId = parseInt(urlParams.get('id')) || 1;
            const quantity = parseInt(document.getElementById('quantity').value);

            // Add to cart multiple times based on quantity
            for (let i = 0; i < quantity; i++) {
                addToCart(productId);
            }

            // Animate button
            addToCartBtn.innerHTML = '<i class="fas fa-check"></i> Added!';
            setTimeout(() => {
                addToCartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            }, 2000);

            showToast(`${quantity} item(s) added to cart!`, 'success');
        });
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', () => {
            const urlParams = new URLSearchParams(window.location.search);
            const productId = parseInt(urlParams.get('id')) || 1;
            const quantity = parseInt(document.getElementById('quantity').value);

            // Add to cart
            for (let i = 0; i < quantity; i++) {
                addToCart(productId);
            }

            // Redirect to checkout
            window.location.href = 'checkout.html';
        });
    }
}

function setupColorOptions() {
    // Color options are set up in loadColorOptions
}

function loadRelatedProducts(category, currentProductId) {
    const relatedContainer = document.getElementById('relatedProducts');
    if (!relatedContainer) return;

    const related = products
        .filter(p => p.category === category && p.id !== currentProductId)
        .slice(0, 4);

    if (related.length === 0) {
        relatedContainer.parentElement.style.display = 'none';
        return;
    }

    relatedContainer.innerHTML = related.map(product => createProductCard(product)).join('');
    attachProductCardEvents();
}

function loadReviews(productId) {
    const reviewsContainer = document.getElementById('reviewsContainer');
    if (!reviewsContainer) return;

    // Mock reviews
    const reviews = [
        {
            id: 1,
            user: "John D.",
            rating: 5,
            date: "2024-02-15",
            comment: "Excellent quality! Very satisfied with the purchase.",
            avatar: "JD"
        },
        {
            id: 2,
            user: "Sarah M.",
            rating: 4,
            date: "2024-02-10",
            comment: "Good product, looks great in my bathroom.",
            avatar: "SM"
        },
        {
            id: 3,
            user: "Mike R.",
            rating: 5,
            date: "2024-02-05",
            comment: "Perfect fit and easy to install. Highly recommend!",
            avatar: "MR"
        }
    ];

    reviewsContainer.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="reviewer-avatar">${review.avatar}</div>
                <div class="reviewer-info">
                    <h4>${review.user}</h4>
                    <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
                </div>
            </div>
            <div class="review-rating">
                ${getStarRating(review.rating)}
            </div>
            <p class="review-comment">${review.comment}</p>
        </div>
    `).join('');
}

// ==================== HOME PAGE FUNCTIONS ====================

function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = products.slice(0, 4);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
    attachProductCardEvents();
}

// ==================== CART FUNCTIONS ====================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Get existing cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart badge
    updateCartBadge();
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    document.querySelectorAll('.cart-badge').forEach(badge => {
        badge.textContent = totalItems;
    });
}

// ==================== WISHLIST FUNCTIONS ====================

function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    const index = wishlist.indexOf(productId);
    if (index === -1) {
        wishlist.push(productId);
        showToast('Added to wishlist!', 'success');
    } else {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist', 'info');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// ==================== QUICK VIEW FUNCTIONS ====================

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Remove existing modal
    const existingModal = document.querySelector('.quick-view-modal');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <h2>${product.name}</h2>
                    <div class="modal-price">$${product.price.toFixed(2)}</div>
                    <div class="modal-rating">
                        ${getStarRating(product.rating)}
                        <span>(${product.reviews} reviews)</span>
                    </div>
                    <p class="modal-description">${product.description}</p>
                    <div class="modal-actions">
                        <button onclick="addToCart(${product.id})" class="add-to-cart-btn">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button onclick="window.location.href='product-details.html?id=${product.id}'" class="view-details-btn">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ==================== UTILITY FUNCTIONS ====================

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type] || icons.info}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (container.contains(toast)) {
                container.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize cart badge on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});

// Make functions globally available
window.displayProducts = displayProducts;
window.filterProducts = filterProducts;
window.resetFilters = resetFilters;
window.addToCart = addToCart;
window.toggleWishlist = toggleWishlist;
window.quickView = quickView;
window.changeMainImage = changeMainImage;
window.showToast = showToast;
window.updateCartBadge = updateCartBadge;