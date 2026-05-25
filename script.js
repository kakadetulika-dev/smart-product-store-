// ============================
// PRODUCT DATA (20+ Products)
// ============================
const products = [
    { id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", brand: "SoundMax", price: 89.99, originalPrice: 149.99, rating: 4.5, reviews: 1245, stock: 15, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", badge: "bestseller", popular: 98, dateAdded: "2026-04-15", description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality." },
    { id: 2, name: "Smart Fitness Watch Pro", category: "Electronics", brand: "TechFit", price: 199.99, originalPrice: 299.99, rating: 4.7, reviews: 892, stock: 8, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", badge: "new", popular: 95, dateAdded: "2026-05-01", description: "Advanced fitness tracking, heart rate monitor, GPS, and smartphone notifications. Water resistant up to 50m." },
    { id: 3, name: "Designer Leather Jacket", category: "Fashion", brand: "UrbanStyle", price: 159.99, originalPrice: 249.99, rating: 4.3, reviews: 432, stock: 22, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", popular: 75, dateAdded: "2026-03-10", description: "Genuine leather jacket with classic design. Perfect for any occasion. Available in multiple sizes." },
    { id: 4, name: "Organic Face Serum", category: "Beauty", brand: "GlowSkin", price: 34.99, originalPrice: 49.99, rating: 4.8, reviews: 2103, stock: 50, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400", badge: "bestseller", popular: 99, dateAdded: "2026-02-20", description: "Vitamin C-rich face serum that brightens skin and reduces wrinkles. Made with 100% organic ingredients." },
    { id: 5, name: "The Art of Programming", category: "Books", brand: "TechPress", price: 24.99, originalPrice: 39.99, rating: 4.6, reviews: 567, stock: 30, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400", popular: 80, dateAdded: "2026-01-15", description: "A comprehensive guide to mastering programming. Covers algorithms, data structures, and best practices." },
    { id: 6, name: "Premium Sunglasses", category: "Accessories", brand: "VisionPro", price: 79.99, originalPrice: 129.99, rating: 4.4, reviews: 678, stock: 18, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", popular: 85, dateAdded: "2026-04-22", description: "UV-protected polarized sunglasses with sleek design. Lightweight and durable frame." },
    { id: 7, name: "Gaming Mechanical Keyboard", category: "Electronics", brand: "GameTech", price: 129.99, originalPrice: 179.99, rating: 4.7, reviews: 1543, stock: 5, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400", badge: "limited", popular: 92, dateAdded: "2026-05-10", description: "RGB backlit mechanical keyboard with hot-swappable switches. Perfect for gaming and typing." },
    { id: 8, name: "Casual Sneakers", category: "Fashion", brand: "RunFast", price: 69.99, originalPrice: 99.99, rating: 4.5, reviews: 891, stock: 35, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", popular: 88, dateAdded: "2026-03-25", description: "Comfortable everyday sneakers with breathable mesh and cushioned sole." },
    { id: 9, name: "Lipstick Collection Set", category: "Beauty", brand: "ColorPop", price: 45.99, originalPrice: 79.99, rating: 4.6, reviews: 1234, stock: 25, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400", badge: "new", popular: 90, dateAdded: "2026-05-15", description: "Set of 5 premium matte lipsticks in trendy shades. Long-lasting and hydrating formula." },
    { id: 10, name: "Mystery of the Lost City", category: "Books", brand: "NovelHouse", price: 14.99, originalPrice: 22.99, rating: 4.3, reviews: 456, stock: 40, image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400", popular: 70, dateAdded: "2026-02-05", description: "An enthralling adventure novel that takes you through ancient civilizations and lost treasures." },
    { id: 11, name: "Leather Wallet", category: "Accessories", brand: "ClassicMan", price: 39.99, originalPrice: 59.99, rating: 4.5, reviews: 789, stock: 0, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", popular: 78, dateAdded: "2026-01-28", description: "Genuine leather bifold wallet with RFID protection. Multiple card slots and bill compartment." },
    { id: 12, name: "4K Action Camera", category: "Electronics", brand: "GoCam", price: 249.99, originalPrice: 349.99, rating: 4.6, reviews: 678, stock: 12, image: "https://images.unsplash.com/photo-1606986628253-49a1b5ed4e7d?w=400", badge: "bestseller", popular: 94, dateAdded: "2026-04-05", description: "Waterproof 4K action camera with image stabilization. Perfect for adventures and underwater shoots." },
    { id: 13, name: "Summer Floral Dress", category: "Fashion", brand: "UrbanStyle", price: 49.99, originalPrice: 89.99, rating: 4.4, reviews: 567, stock: 28, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", popular: 82, dateAdded: "2026-05-12", description: "Lightweight floral dress perfect for summer. Comfortable fit with elegant design." },
    { id: 14, name: "Hair Care Bundle", category: "Beauty", brand: "GlowSkin", price: 59.99, originalPrice: 99.99, rating: 4.7, reviews: 1023, stock: 20, image: "https://images.unsplash.com/photo-1526045478516-99145907023c?w=400", popular: 89, dateAdded: "2026-03-18", description: "Complete hair care set with shampoo, conditioner, and serum. Made with natural ingredients." },
    { id: 15, name: "Atomic Habits", category: "Books", brand: "MindPress", price: 18.99, originalPrice: 29.99, rating: 4.9, reviews: 5678, stock: 60, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400", badge: "bestseller", popular: 99, dateAdded: "2026-01-08", description: "Transform your life with tiny changes. A practical guide to building good habits and breaking bad ones." },
    { id: 16, name: "Smart Backpack", category: "Accessories", brand: "TravelPro", price: 89.99, originalPrice: 139.99, rating: 4.5, reviews: 432, stock: 14, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", badge: "new", popular: 86, dateAdded: "2026-05-08", description: "Waterproof backpack with USB charging port, anti-theft pockets, and laptop compartment." },
    { id: 17, name: "Wireless Earbuds Pro", category: "Electronics", brand: "SoundMax", price: 119.99, originalPrice: 179.99, rating: 4.6, reviews: 2345, stock: 3, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400", badge: "limited", popular: 96, dateAdded: "2026-04-30", description: "True wireless earbuds with active noise cancellation and premium sound quality." },
    { id: 18, name: "Men's Slim Fit Jeans", category: "Fashion", brand: "DenimCo", price: 54.99, originalPrice: 84.99, rating: 4.3, reviews: 789, stock: 45, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400", popular: 76, dateAdded: "2026-02-15", description: "Premium slim fit jeans with stretch fabric. Comfortable for all-day wear." },
    { id: 19, name: "Skincare Routine Kit", category: "Beauty", brand: "ColorPop", price: 79.99, originalPrice: 129.99, rating: 4.7, reviews: 1456, stock: 18, image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400", popular: 91, dateAdded: "2026-03-30", description: "Complete 5-step skincare routine kit with cleanser, toner, serum, moisturizer, and sunscreen." },
    { id: 20, name: "Smartwatch Strap Set", category: "Accessories", brand: "TechFit", price: 19.99, originalPrice: 34.99, rating: 4.2, reviews: 234, stock: 50, image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=400", popular: 68, dateAdded: "2026-04-18", description: "Set of 5 colorful silicone smartwatch straps. Compatible with most smartwatch brands." },
    { id: 21, name: "Bluetooth Portable Speaker", category: "Electronics", brand: "SoundMax", price: 59.99, originalPrice: 99.99, rating: 4.4, reviews: 876, stock: 25, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", popular: 83, dateAdded: "2026-02-28", description: "Portable Bluetooth speaker with 360° sound, 20-hour battery, and waterproof design." },
    { id: 22, name: "The Psychology of Money", category: "Books", brand: "MindPress", price: 16.99, originalPrice: 26.99, rating: 4.8, reviews: 3456, stock: 35, image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400", popular: 93, dateAdded: "2026-01-20", description: "Timeless lessons on wealth, greed, and happiness. A must-read for anyone interested in finance." }
];

// ============================
// STATE MANAGEMENT
// ============================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
let theme = localStorage.getItem('theme') || 'light';
let appliedCoupon = null;
let currentCurrency = 'USD';
let displayedCount = 8;

const currencyRates = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.2 };
const currencySymbols = { USD: '$', EUR: '€', GBP: '£', INR: '₹' };
const coupons = { SAVE10: 0.10, WELCOME20: 0.20, FLASH30: 0.30 };

// ============================
// INITIALIZATION
// ============================
document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    setTimeout(() => {
        document.getElementById('loaderScreen').classList.add('hide');
        document.getElementById('skeletonGrid').style.display = 'none';
        renderProducts();
        renderTrending();
        renderRecommended();
        renderRecentlyViewed();
        updateUI();
    }, 1200);
    
    initFilters();
    initEventListeners();
    initHeroSlider();
    initCountdown();
    document.getElementById('statTotal').textContent = products.length;
});

// ============================
// FORMAT / CURRENCY
// ============================
function formatPrice(usd) {
    const converted = usd * currencyRates[currentCurrency];
    return currencySymbols[currentCurrency] + converted.toFixed(2);
}

// ============================
// RENDER PRODUCTS
// ============================
function getFilteredProducts() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const selectedCategories = Array.from(document.querySelectorAll('#categoryFilter input:checked')).map(i => i.value);
    const selectedBrands = Array.from(document.querySelectorAll('#brandFilter input:checked')).map(i => i.value);
    const priceMax = parseFloat(document.getElementById('priceRange').value);
    const minRating = parseFloat(document.querySelector('input[name="rating"]:checked').value);
    const inStockOnly = document.getElementById('inStockOnly').checked;
    const sort = document.getElementById('sortSelect').value;

    let filtered = products.filter(p => {
        if (search && !p.name.toLowerCase().includes(search) && !p.category.toLowerCase().includes(search)) return false;
        if (selectedCategories.length && !selectedCategories.includes(p.category)) return false;
        if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
        if (p.price > priceMax) return false;
        if (p.rating < minRating) return false;
        if (inStockOnly && p.stock === 0) return false;
        return true;
    });

    switch (sort) {
        case 'price-asc': filtered.sort((a,b) => a.price - b.price); break;
        case 'price-desc': filtered.sort((a,b) => b.price - a.price); break;
        case 'rating': filtered.sort((a,b) => b.rating - a.rating); break;
        case 'popular': filtered.sort((a,b) => b.popular - a.popular); break;
        case 'newest': filtered.sort((a,b) => new Date(b.dateAdded) - new Date(a.dateAdded)); break;
    }
    return filtered;
}

function renderProducts() {
    const filtered = getFilteredProducts();
    const grid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');
    const loadMoreBtn = document.getElementById('loadMore');

    document.getElementById('statFiltered').textContent = filtered.length;

    if (filtered.length === 0) {
        grid.innerHTML = '';
        noProducts.style.display = 'block';
        loadMoreBtn.style.display = 'none';
        return;
    }

    noProducts.style.display = 'none';
    const toShow = filtered.slice(0, displayedCount);
    grid.innerHTML = toShow.map(p => productCardHTML(p)).join('');
    loadMoreBtn.style.display = displayedCount >= filtered.length ? 'none' : 'block';
}

function productCardHTML(p) {
    const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    const inWishlist = wishlist.includes(p.id);
    const stockClass = p.stock === 0 ? 'out-stock' : p.stock < 10 ? 'low-stock' : 'in-stock';
    const stockText = p.stock === 0 ? 'Out of Stock' : p.stock < 10 ? `Only ${p.stock} left!` : 'In Stock';
    
    let badgeHTML = '';
    if (p.badge === 'bestseller') badgeHTML = '<span class="product-badge badge-bestseller">🔥 Best Seller</span>';
    else if (p.badge === 'new') badgeHTML = '<span class="product-badge badge-new">🆕 New</span>';
    else if (p.badge === 'limited') badgeHTML = '<span class="product-badge badge-limited">⚠️ Limited</span>';

    return `
        <div class="product-card" data-id="${p.id}" onclick="openProductModal(${p.id})">
            <div class="product-image">
                ${badgeHTML}
                <button class="wishlist-icon ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlistItem(${p.id})">
                    <i class="fas fa-heart"></i>
                </button>
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                ${discount > 0 ? `<span class="discount-tag">-${discount}%</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${p.category}</span>
                <h3 class="product-name">${p.name}</h3>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))}</span>
                    <span class="count">(${p.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(p.price)}</span>
                    <span class="original-price">${formatPrice(p.originalPrice)}</span>
                </div>
                <div class="stock-status ${stockClass}">${stockText}</div>
                <button class="add-cart-btn" ${p.stock === 0 ? 'disabled' : ''} onclick="event.stopPropagation(); addToCart(${p.id})">
                    <i class="fas fa-cart-plus"></i> ${p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    `;
}

function renderTrending() {
    const trending = [...products].sort((a,b) => b.popular - a.popular).slice(0, 8);
    document.getElementById('trendingScroll').innerHTML = trending.map(p => productCardHTML(p)).join('');
}

function renderRecommended() {
    const recommended = [...products].sort((a,b) => b.rating - a.rating).slice(0, 8);
    document.getElementById('recommendedScroll').innerHTML = recommended.map(p => productCardHTML(p)).join('');
}

function renderRecentlyViewed() {
    const section = document.getElementById('recentlyViewedSection');
    if (recentlyViewed.length === 0) { section.style.display = 'none'; return; }
    section.style.display = 'block';
    const items = recentlyViewed.map(id => products.find(p => p.id === id)).filter(Boolean);
    document.getElementById('recentlyViewedScroll').innerHTML = items.map(p => productCardHTML(p)).join('');
}

// ============================
// FILTERS
// ============================
function initFilters() {
    const categories = [...new Set(products.map(p => p.category))];
    document.getElementById('categoryFilter').innerHTML = categories.map(c => `
        <label><input type="checkbox" value="${c}"> ${c}</label>
    `).join('');

    const brands = [...new Set(products.map(p => p.brand))];
    document.getElementById('brandFilter').innerHTML = brands.map(b => `
        <label><input type="checkbox" value="${b}"> ${b}</label>
    `).join('');

    document.querySelectorAll('#categoryFilter input, #brandFilter input').forEach(el =>
        el.addEventListener('change', () => { displayedCount = 8; renderProducts(); }));

    document.querySelectorAll('input[name="rating"]').forEach(el =>
        el.addEventListener('change', () => { displayedCount = 8; renderProducts(); }));

    document.getElementById('inStockOnly').addEventListener('change', () => { displayedCount = 8; renderProducts(); });

    document.getElementById('priceRange').addEventListener('input', e => {
        document.getElementById('priceValue').textContent = formatPrice(e.target.value);
        displayedCount = 8;
        renderProducts();
    });

    document.getElementById('clearFilters').addEventListener('click', () => {
        document.querySelectorAll('#categoryFilter input, #brandFilter input').forEach(i => i.checked = false);
        document.querySelector('input[name="rating"][value="0"]').checked = true;
        document.getElementById('inStockOnly').checked = false;
        document.getElementById('priceRange').value = 2000;
        document.getElementById('priceValue').textContent = formatPrice(2000);
        document.getElementById('searchInput').value = '';
        displayedCount = 8;
        renderProducts();
        showToast('Filters cleared!', 'success');
    });
}

// ============================
// CART
// ============================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product || product.stock === 0) return;
    const existing = cart.find(c => c.id === id);
    if (existing) {
        if (existing.qty < product.stock) {
            existing.qty++;
            showToast(`Quantity updated: ${product.name}`, 'success');
        } else {
            showToast('Maximum stock reached!', 'warning');
            return;
        }
    } else {
        cart.push({ id, qty: 1 });
        showToast(`Added to cart: ${product.name}`, 'success');
    }
    saveAndUpdate();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveAndUpdate();
    showToast('Item removed from cart', 'error');
}

function updateQty(id, change) {
    const item = cart.find(c => c.id === id);
    const product = products.find(p => p.id === id);
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) return removeFromCart(id);
    if (item.qty > product.stock) { item.qty = product.stock; showToast('Maximum stock reached!', 'warning'); }
    saveAndUpdate();
}

function renderCart() {
    const container = document.getElementById('cartItems');
    if (cart.length === 0) {
        container.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-cart"></i><h3>Your cart is empty</h3><p>Add items to get started!</p></div>`;
        updateCartTotals();
        return;
    }
    container.innerHTML = cart.map(item => {
        const p = products.find(x => x.id === item.id);
        return `
            <div class="cart-item">
                <img src="${p.image}" alt="${p.name}">
                <div class="cart-item-info">
                    <h4>${p.name}</h4>
                    <p>${formatPrice(p.price)}</p>
                    <div class="qty-controls">
                        <button onclick="updateQty(${p.id}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="updateQty(${p.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${p.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    updateCartTotals();
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => {
        const p = products.find(x => x.id === item.id);
        return sum + p.price * item.qty;
    }, 0);
    const savings = cart.reduce((sum, item) => {
        const p = products.find(x => x.id === item.id);
        return sum + (p.originalPrice - p.price) * item.qty;
    }, 0);
    let discount = 0;
    if (appliedCoupon && coupons[appliedCoupon]) discount = subtotal * coupons[appliedCoupon];

    document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
    document.getElementById('cartTotal').textContent = formatPrice(subtotal - discount);

    const discountRow = document.getElementById('discountRow');
    if (discount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('cartDiscount').textContent = '-' + formatPrice(discount);
    } else { discountRow.style.display = 'none'; }

    const savingsRow = document.getElementById('savingsRow');
    if (savings > 0) {
        savingsRow.style.display = 'flex';
        document.getElementById('cartSavings').textContent = formatPrice(savings);
    } else { savingsRow.style.display = 'none'; }
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('sidebarOverlay').classList.toggle('active');
}

// ============================
// WISHLIST
// ============================
function toggleWishlistItem(id) {
    const product = products.find(p => p.id === id);
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(w => w !== id);
        showToast(`Removed from wishlist: ${product.name}`, 'error');
    } else {
        wishlist.push(id);
        showToast(`Added to wishlist: ${product.name}`, 'success');
    }
    saveAndUpdate();
}

function renderWishlist() {
    const container = document.getElementById('wishlistItems');
    if (wishlist.length === 0) {
        container.innerHTML = `<div class="empty-cart"><i class="fas fa-heart"></i><h3>Wishlist is empty</h3><p>Save your favorites here!</p></div>`;
        return;
    }
    container.innerHTML = wishlist.map(id => {
        const p = products.find(x => x.id === id);
        if (!p) return '';
        return `
            <div class="cart-item">
                <img src="${p.image}" alt="${p.name}">
                <div class="cart-item-info">
                    <h4>${p.name}</h4>
                    <p>${formatPrice(p.price)}</p>
                    <div class="qty-controls">
                        <button class="add-cart-btn" style="padding:6px 12px;font-size:12px;width:auto" onclick="addToCart(${p.id})">Add to Cart</button>
                        <button class="remove-btn" onclick="toggleWishlistItem(${p.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function toggleWishlist() {
    document.getElementById('wishlistSidebar').classList.toggle('active');
    document.getElementById('sidebarOverlay').classList.toggle('active');
}

// ============================
// PRODUCT MODAL
// ============================
function openProductModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;

    if (!recentlyViewed.includes(id)) {
        recentlyViewed.unshift(id);
        recentlyViewed = recentlyViewed.slice(0, 6);
        localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
        renderRecentlyViewed();
    }

    const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    const inWishlist = wishlist.includes(p.id);
    const stockText = p.stock === 0 ? '❌ Out of Stock' : p.stock < 10 ? `⚠️ Only ${p.stock} left!` : '✅ In Stock';

    document.getElementById('modalContent').innerHTML = `
        <div class="modal-gallery">
            <img src="${p.image}" alt="${p.name}" id="mainModalImg">
            <div class="modal-thumbs">
                <img src="${p.image}" class="active" onclick="document.getElementById('mainModalImg').src=this.src">
                <img src="${p.image}?v=2" onclick="document.getElementById('mainModalImg').src=this.src">
                <img src="${p.image}?v=3" onclick="document.getElementById('mainModalImg').src=this.src">
            </div>
        </div>
        <div class="modal-details">
            <span class="product-category">${p.category} • ${p.brand}</span>
            <h2>${p.name}</h2>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))}</span>
                <span class="count">${p.rating} (${p.reviews} reviews)</span>
            </div>
            <div class="modal-price">${formatPrice(p.price)} <span style="font-size:16px;color:var(--text-light);text-decoration:line-through;font-weight:400;margin-left:8px">${formatPrice(p.originalPrice)}</span> <span style="font-size:14px;color:var(--success);font-weight:600;margin-left:8px">${discount}% OFF</span></div>
            <p class="description">${p.description}</p>
            <p style="font-weight:600;color:${p.stock === 0 ? 'var(--danger)' : 'var(--success)'}">${stockText}</p>
            <ul class="modal-features">
                <li>Free shipping on orders over $50</li>
                <li>30-day return policy</li>
                <li>1-year warranty included</li>
                <li>Secure checkout guaranteed</li>
            </ul>
            <div style="display:flex;gap:10px;margin-top:20px">
                <button class="add-cart-btn" style="flex:1" ${p.stock === 0 ? 'disabled' : ''} onclick="addToCart(${p.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
                <button class="icon-btn" onclick="toggleWishlistItem(${p.id})" style="width:50px;height:50px">
                    <i class="fas fa-heart" style="color:${inWishlist ? 'var(--danger)' : 'inherit'}"></i>
                </button>
            </div>
        </div>
    `;
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

// ============================
// COUPONS
// ============================
function applyCoupon() {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    if (!code) { showToast('Enter a coupon code', 'warning'); return; }
    if (coupons[code]) {
        appliedCoupon = code;
        showToast(`Coupon applied: ${(coupons[code] * 100)}% off! 🎉`, 'success');
        updateCartTotals();
    } else {
        showToast('Invalid coupon code', 'error');
    }
}

// ============================
// CHECKOUT
// ============================
function openCheckout() {
    if (cart.length === 0) { showToast('Your cart is empty!', 'warning'); return; }
    const summary = document.getElementById('checkoutSummary');
    const subtotal = cart.reduce((s, i) => s + products.find(p => p.id === i.id).price * i.qty, 0);
    const discount = appliedCoupon ? subtotal * coupons[appliedCoupon] : 0;
    summary.innerHTML = cart.map(item => {
        const p = products.find(x => x.id === item.id);
        return `<div class="summary-row"><span>${p.name} × ${item.qty}</span><span>${formatPrice(p.price * item.qty)}</span></div>`;
    }).join('') + `
        <div class="summary-row" style="border-top:1px solid var(--border);margin-top:10px;padding-top:10px"><span>Subtotal:</span><span>${formatPrice(subtotal)}</span></div>
        ${discount > 0 ? `<div class="summary-row" style="color:var(--success)"><span>Discount:</span><span>-${formatPrice(discount)}</span></div>` : ''}
        <div class="summary-row total"><span>Total:</span><span>${formatPrice(subtotal - discount)}</span></div>
    `;
    document.getElementById('checkoutOverlay').classList.add('active');
}

function closeCheckout() {
    document.getElementById('checkoutOverlay').classList.remove('active');
}

function placeOrder() {
    const location = document.getElementById('locationSelect').value;
    if (!location) { showToast('Please select delivery location', 'warning'); return; }
    showToast('🎉 Order placed successfully! Check your email for confirmation.', 'success');
    cart = [];
    appliedCoupon = null;
    saveAndUpdate();
    setTimeout(() => { closeCheckout(); toggleCart(); }, 1500);
}

// ============================
// HERO SLIDER
// ============================
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('sliderDots');
    let currentSlide = 0;

    dotsContainer.innerHTML = Array.from(slides).map((_, i) => `<span class="${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></span>`).join('');

    window.goToSlide = (i) => {
        slides[currentSlide].classList.remove('active');
        dotsContainer.children[currentSlide].classList.remove('active');
        currentSlide = i;
        slides[currentSlide].classList.add('active');
        dotsContainer.children[currentSlide].classList.add('active');
    };

    setInterval(() => goToSlide((currentSlide + 1) % slides.length), 5000);
}

function scrollToProducts() {
    document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
}

// ============================
// COUNTDOWN
// ============================
function initCountdown() {
    let timeLeft = 6 * 3600 + 23 * 60 + 45;
    setInterval(() => {
        if (timeLeft <= 0) timeLeft = 24 * 3600;
        const h = String(Math.floor(timeLeft / 3600)).padStart(2, '0');
        const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
        const s = String(timeLeft % 60).padStart(2, '0');
        document.getElementById('hours').textContent = h;
        document.getElementById('minutes').textContent = m;
        document.getElementById('seconds').textContent = s;
        timeLeft--;
    }, 1000);
}

// ============================
// THEME
// ============================
function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    applyTheme();
    showToast(`${theme === 'dark' ? '🌙 Dark' : '☀️ Light'} mode activated`, 'success');
}

// ============================
// VOICE SEARCH
// ============================
function initVoiceSearch() {
    const btn = document.getElementById('voiceBtn');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { btn.style.display = 'none'; return; }
    const recognition = new SR();
    recognition.lang = 'en-US';
    btn.addEventListener('click', () => {
        recognition.start();
        btn.classList.add('listening');
        showToast('🎤 Listening...', 'success');
    });
    recognition.onresult = (e) => {
        const text = e.results[0][0].transcript;
        document.getElementById('searchInput').value = text;
        renderProducts();
        btn.classList.remove('listening');
        showToast(`Searched: "${text}"`, 'success');
    };
    recognition.onerror = () => { btn.classList.remove('listening'); showToast('Voice search failed', 'error'); };
    recognition.onend = () => btn.classList.remove('listening');
}

// ============================
// TOAST
// ============================
function showToast(message, type = 'success') {
    const icons = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-circle' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas fa-${icons[type]}"></i><span>${message}</span>`;
    document.getElementById('toastContainer').appendChild(toast);
    setTimeout(() => { toast.classList.add('fade-out'); setTimeout(() => toast.remove(), 300); }, 3000);
}

// ============================
// UPDATE UI
// ============================
function saveAndUpdate() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateUI();
}

function updateUI() {
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = cartCount;
    document.getElementById('wishlistCount').textContent = wishlist.length;
    document.getElementById('statCart').textContent = cartCount;
    document.getElementById('statWishlist').textContent = wishlist.length;
    renderCart();
    renderWishlist();
    renderProducts();
    renderTrending();
    renderRecommended();
}

// ============================
// EVENT LISTENERS
// ============================
function initEventListeners() {
    document.getElementById('searchInput').addEventListener('input', () => { displayedCount = 8; renderProducts(); });
    document.getElementById('sortSelect').addEventListener('change', renderProducts);
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    document.getElementById('wishlistBtn').addEventListener('click', toggleWishlist);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('applyCoupon').addEventListener('click', applyCoupon);
    document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
    document.getElementById('loadMore').addEventListener('click', () => { displayedCount += 8; renderProducts(); });

    document.getElementById('sidebarOverlay').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.remove('active');
        document.getElementById('wishlistSidebar').classList.remove('active');
        document.getElementById('filters').classList.remove('active');
        document.getElementById('sidebarOverlay').classList.remove('active');
    });

    document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target.id === 'modalOverlay') closeModal(); });
    document.getElementById('checkoutOverlay').addEventListener('click', e => { if (e.target.id === 'checkoutOverlay') closeCheckout(); });

    document.getElementById('filterToggle').addEventListener('click', () => {
        document.getElementById('filters').classList.add('active');
        document.getElementById('sidebarOverlay').classList.add('active');
    });

    document.getElementById('currencySelect').addEventListener('change', (e) => {
        currentCurrency = e.target.value;
        document.getElementById('priceValue').textContent = formatPrice(document.getElementById('priceRange').value);
        updateUI();
        showToast(`Currency changed to ${currentCurrency}`, 'success');
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeModal(); closeCheckout(); }
    });

    initVoiceSearch();
}
