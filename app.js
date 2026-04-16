/* ==========================================
   LUXE — E-Commerce Application Logic
   ========================================== */

// ========== PRODUCT DATA ==========
const products = [
  {
    id: 1, name: "Wireless Noise-Cancelling Headphones", category: "electronics",
    price: 249.99, oldPrice: 349.99, badge: "sale",
    rating: 4.8, reviews: 342,
    image: "https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and Hi-Res audio support. Perfect for immersive listening.",
    specs: { Brand: "LUXE Audio", Connectivity: "Bluetooth 5.3", Battery: "30 hours", Weight: "250g" }
  },
  {
    id: 2, name: "Smart Watch Pro", category: "electronics",
    price: 399.99, oldPrice: null, badge: "new",
    rating: 4.9, reviews: 128,
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Advanced smartwatch with AMOLED display, health monitoring, GPS, and 5-day battery life. Your fitness companion.",
    specs: { Brand: "LUXE Tech", Display: "1.4\" AMOLED", Battery: "5 days", Water: "5ATM" }
  },
  {
    id: 3, name: "Minimal Wireless Earbuds", category: "electronics",
    price: 129.99, oldPrice: 179.99, badge: "sale",
    rating: 4.7, reviews: 567,
    image: "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Ultra-compact earbuds with crystal-clear sound, touch controls, and a sleek charging case. 24-hour total playtime.",
    specs: { Brand: "LUXE Audio", Type: "In-ear", Battery: "8h + 16h case", ANC: "Yes" }
  },
  {
    id: 4, name: "Premium Leather Backpack", category: "fashion",
    price: 189.99, oldPrice: null, badge: "new",
    rating: 4.6, reviews: 89,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Handcrafted full-grain leather backpack with padded laptop compartment and anti-theft pocket. Timeless design.",
    specs: { Material: "Full-grain leather", Capacity: "22L", Laptop: "Up to 15\"", Pockets: "6" }
  },
  {
    id: 5, name: "Designer Sunglasses", category: "accessories",
    price: 159.99, oldPrice: 199.99, badge: "hot",
    rating: 4.5, reviews: 213,
    image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "UV400 polarized lenses in a lightweight titanium frame. Comes with premium hardshell case.",
    specs: { Frame: "Titanium", Lens: "Polarized UV400", Weight: "28g", Style: "Aviator" }
  },
  {
    id: 6, name: "Minimalist Desk Lamp", category: "home",
    price: 79.99, oldPrice: null, badge: null,
    rating: 4.4, reviews: 156,
    image: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Modern LED desk lamp with adjustable brightness, color temperature control, and wireless charging base.",
    specs: { Light: "LED", Brightness: "5 levels", Color: "3 modes", Charging: "Qi wireless" }
  },
  {
    id: 7, name: "Ceramic Pour-Over Set", category: "home",
    price: 54.99, oldPrice: 69.99, badge: "sale",
    rating: 4.8, reviews: 94,
    image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Handmade ceramic pour-over coffee dripper with thermal carafe. Brew the perfect cup every morning.",
    specs: { Material: "Ceramic + Glass", Capacity: "600ml", Filter: "Stainless mesh", Dishwasher: "Yes" }
  },
  {
    id: 8, name: "Canvas Sneakers", category: "fashion",
    price: 89.99, oldPrice: null, badge: null,
    rating: 4.3, reviews: 278,
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Sustainably made canvas sneakers with memory-foam insole and recycled rubber sole. Comfort meets style.",
    specs: { Material: "Organic canvas", Sole: "Recycled rubber", Insole: "Memory foam", Sizes: "6-13" }
  },
  {
    id: 9, name: "Portable Bluetooth Speaker", category: "electronics",
    price: 69.99, oldPrice: 99.99, badge: "sale",
    rating: 4.6, reviews: 431,
    image: "https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Waterproof portable speaker with 360° sound, 20-hour battery, and built-in microphone for calls.",
    specs: { Power: "20W", Battery: "20 hours", Waterproof: "IPX7", Weight: "540g" }
  },
  {
    id: 10, name: "Linen Throw Blanket", category: "home",
    price: 119.99, oldPrice: null, badge: "new",
    rating: 4.7, reviews: 67,
    image: "https://images.pexels.com/photos/6032280/pexels-photo-6032280.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Stonewashed French linen throw blanket. Luxuriously soft, breathable, and perfect for any season.",
    specs: { Material: "100% French linen", Size: "150 x 200cm", Care: "Machine wash", Weight: "800g" }
  },
  {
    id: 11, name: "Titanium Watch Band", category: "accessories",
    price: 49.99, oldPrice: null, badge: null,
    rating: 4.2, reviews: 145,
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Premium titanium watch band compatible with most smart watches. Adjustable butterfly clasp.",
    specs: { Material: "Grade 5 Titanium", Width: "20/22mm", Clasp: "Butterfly", Weight: "45g" }
  },
  {
    id: 12, name: "Merino Wool Scarf", category: "fashion",
    price: 65.99, oldPrice: 85.99, badge: "sale",
    rating: 4.9, reviews: 52,
    image: "https://images.pexels.com/photos/45982/pexels-photo-45982.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Super-soft merino wool scarf. Lightweight, warm, and naturally moisture-wicking.",
    specs: { Material: "100% Merino wool", Size: "180 x 30cm", Weight: "120g", Care: "Hand wash" }
  }
];

// ========== STATE ==========
let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist')) || [];
let orders = JSON.parse(localStorage.getItem('luxe_orders')) || [];
let currentDetailQty = 1;
let promoApplied = false;

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedProducts();
  renderAllProducts();
  updateCartBadge();
  updateWishlistBadge();
  renderOrders();

  // Header scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
  });
});

// ========== NAVIGATION ==========
function showPage(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Page-specific renders
  if (page === 'cart') renderCart();
  if (page === 'wishlist') renderWishlist();
  if (page === 'checkout') renderCheckoutSummary();
  if (page === 'profile') renderOrders();
}

function toggleMobileMenu() {
  document.getElementById('mobileNav').classList.toggle('active');
}

function toggleSearch() {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('active');
  if (bar.classList.contains('active')) {
    document.getElementById('searchInput').focus();
  }
}

// ========== PRODUCT RENDERING ==========
function createProductCard(product, showWishlistBtn = true) {
  const inWishlist = wishlist.includes(product.id);
  const starsHtml = getStarsHtml(product.rating);
  const badgeHtml = product.badge
    ? `<span class="product-badge badge-${product.badge}">${product.badge.toUpperCase()}</span>`
    : '';
  const oldPriceHtml = product.oldPrice
    ? `<span class="product-price-old">$${product.oldPrice.toFixed(2)}</span>`
    : '';

  return `
    <div class="product-card" style="animation-delay: ${Math.random() * 0.3}s">
      <div class="product-image" onclick="showProductDetail(${product.id})">
        <img class="product-image-bg" src="${product.image}" alt="${product.name}" loading="lazy">
        ${badgeHtml}
        <div class="product-actions-overlay">
          ${showWishlistBtn ? `<button class="btn-icon" onclick="event.stopPropagation(); toggleWishlist(${product.id})" title="${inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
            <svg width="16" height="16" fill="${inWishlist ? 'var(--accent)' : 'none'}" stroke="${inWishlist ? 'var(--accent)' : 'currentColor'}" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>` : ''}
          <button class="btn-icon" onclick="event.stopPropagation(); addToCart(${product.id})" title="Add to cart">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <div class="product-name" onclick="showProductDetail(${product.id})">${product.name}</div>
        <div class="product-rating">
          <span class="stars">${starsHtml}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">$${product.price.toFixed(2)}</span>
            ${oldPriceHtml}
          </div>
          <button class="btn-icon" onclick="addToCart(${product.id})" title="Add to cart">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

function getStarsHtml(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += i <= Math.floor(rating) ? '&#9733;' : (i - 0.5 <= rating ? '&#9733;' : '&#9734;');
  }
  return html;
}

function renderFeaturedProducts() {
  const featured = products.filter(p => p.badge === 'new' || p.rating >= 4.7).slice(0, 4);
  document.getElementById('featuredProducts').innerHTML = featured.map(p => createProductCard(p)).join('');
}

function renderAllProducts(filtered = null) {
  const list = filtered || products;
  document.getElementById('allProducts').innerHTML = list.length
    ? list.map(p => createProductCard(p)).join('')
    : '<div class="empty-state"><h3>No products found</h3><p>Try adjusting your filters.</p></div>';
  document.getElementById('productCount').textContent = `Showing ${list.length} product${list.length !== 1 ? 's' : ''}`;
}

// ========== FILTERING ==========
function applyFilters() {
  const category = document.querySelector('input[name="category"]:checked').value;
  const price = document.querySelector('input[name="price"]:checked').value;
  const sort = document.getElementById('sortSelect').value;

  let filtered = [...products];

  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (price !== 'all') {
    const [min, max] = price.split('-').map(Number);
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
  }

  switch (sort) {
    case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
    case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
    case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
  }

  renderAllProducts(filtered);
}

function filterByCategory(category) {
  showPage('products');
  document.querySelector(`input[name="category"][value="${category}"]`).checked = true;
  applyFilters();
}

function filterProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!query) { renderAllProducts(); return; }
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
  );
  showPage('products');
  renderAllProducts(filtered);
}

// ========== PRODUCT DETAIL ==========
function showProductDetail(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  currentDetailQty = 1;

  const inWishlist = wishlist.includes(product.id);
  const starsHtml = getStarsHtml(product.rating);
  const specsHtml = Object.entries(product.specs).map(([k, v]) =>
    `<div class="spec-row"><span>${k}</span><span>${v}</span></div>`
  ).join('');

  document.getElementById('productDetail').innerHTML = `
    <div class="detail-image"><img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;border-radius:16px;"></div>
    <div class="detail-info">
      <div class="detail-category">${product.category}</div>
      <h1 class="detail-name">${product.name}</h1>
      <div class="product-rating">
        <span class="stars">${starsHtml}</span>
        <span class="rating-count">${product.rating} (${product.reviews} reviews)</span>
      </div>
      <div class="detail-price">
        $${product.price.toFixed(2)}
        ${product.oldPrice ? `<span class="product-price-old" style="font-size:1rem;">$${product.oldPrice.toFixed(2)}</span>` : ''}
      </div>
      <p class="detail-description">${product.description}</p>
      <div class="detail-specs">${specsHtml}</div>
      <div class="quantity-selector">
        <label>Quantity:</label>
        <div class="qty-controls">
          <button onclick="changeDetailQty(-1)">−</button>
          <span id="detailQty">1</span>
          <button onclick="changeDetailQty(1)">+</button>
        </div>
      </div>
      <div class="detail-actions">
        <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}, currentDetailQty)">Add to Cart</button>
        <button class="btn btn-outline btn-lg" onclick="toggleWishlist(${product.id})">
          <svg width="18" height="18" fill="${inWishlist ? 'var(--accent)' : 'none'}" stroke="${inWishlist ? 'var(--accent)' : 'currentColor'}" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          ${inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
        </button>
      </div>
    </div>
  `;
  showPage('product-detail');
}

function changeDetailQty(delta) {
  currentDetailQty = Math.max(1, Math.min(10, currentDetailQty + delta));
  document.getElementById('detailQty').textContent = currentDetailQty;
}

// ========== CART ==========
function addToCart(productId, qty = 1) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty = Math.min(10, existing.qty + qty);
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart();
  updateCartBadge();
  showToast('Added to cart!');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, Math.min(10, item.qty + delta));
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = count;
  badge.classList.toggle('show', count > 0);
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  const emptyEl = document.getElementById('emptyCart');
  const layoutEl = document.getElementById('cartLayout');
  const countEl = document.getElementById('cartItemCount');

  if (cart.length === 0) {
    layoutEl.style.display = 'none';
    emptyEl.style.display = 'block';
    countEl.textContent = 'Your cart is empty';
    return;
  }

  layoutEl.style.display = 'grid';
  emptyEl.style.display = 'none';
  countEl.textContent = `${cart.reduce((s, i) => s + i.qty, 0)} item(s) in your cart`;

  itemsEl.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <img class="cart-item-image" src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-category">${product.category}</div>
          <div class="cart-item-price">$${(product.price * item.qty).toFixed(2)}</div>
        </div>
        <div class="cart-item-actions">
          <button class="cart-item-remove" onclick="removeFromCart(${product.id})" title="Remove">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          <div class="qty-controls">
            <button onclick="updateCartQty(${product.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${product.id}, 1)">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  updateCartTotals();
}

function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const discount = promoApplied ? subtotal * 0.3 : 0;
  const total = subtotal + shipping + tax - discount;

  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
  document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;

  const discountRow = document.getElementById('discountRow');
  if (promoApplied) {
    discountRow.style.display = 'flex';
    document.getElementById('discountAmount').textContent = `-$${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = 'none';
  }

  document.getElementById('totalPrice').textContent = `$${total.toFixed(2)}`;

  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
}

function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'LUXE30') {
    promoApplied = true;
    updateCartTotals();
    showToast('Promo code applied! 30% off');
  } else {
    showToast('Invalid promo code');
    document.getElementById('promoInput').style.animation = 'shake 0.4s ease';
    setTimeout(() => document.getElementById('promoInput').style.animation = '', 400);
  }
}

// ========== WISHLIST ==========
function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(productId);
    showToast('Added to wishlist!');
  }
  localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  renderFeaturedProducts();
  renderAllProducts();
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlistBadge');
  badge.textContent = wishlist.length;
  badge.classList.toggle('show', wishlist.length > 0);
}

function renderWishlist() {
  const grid = document.getElementById('wishlistItems');
  const emptyEl = document.getElementById('emptyWishlist');
  const countEl = document.getElementById('wishlistCount');

  const items = products.filter(p => wishlist.includes(p.id));

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyEl.style.display = 'block';
    countEl.textContent = 'Your wishlist is empty';
  } else {
    emptyEl.style.display = 'none';
    countEl.textContent = `${items.length} item(s) saved`;
    grid.innerHTML = items.map(p => createProductCard(p)).join('');
  }
}

// ========== CHECKOUT ==========
function goToStep(step) {
  // Update steps UI
  document.querySelectorAll('.checkout-steps .step').forEach(el => {
    const s = parseInt(el.dataset.step);
    el.classList.remove('active', 'completed');
    if (s === step) el.classList.add('active');
    else if (s < step) el.classList.add('completed');
  });

  // Show/hide forms
  document.getElementById('step-shipping').style.display = step === 1 ? 'block' : 'none';
  document.getElementById('step-payment').style.display = step === 2 ? 'block' : 'none';
  document.getElementById('step-review').style.display = step === 3 ? 'block' : 'none';

  if (step === 3) populateReview();
}

function populateReview() {
  const fn = document.getElementById('firstName').value || 'John';
  const ln = document.getElementById('lastName').value || 'Doe';
  const addr = document.getElementById('address').value || '123 Main St';
  const city = document.getElementById('city').value || 'New York';
  const st = document.getElementById('state').value || 'NY';
  const zip = document.getElementById('zip').value || '10001';

  document.getElementById('reviewAddress').innerHTML = `
    <strong>${fn} ${ln}</strong><br>
    ${addr}<br>${city}, ${st} ${zip}
  `;

  const method = document.querySelector('input[name="payment"]:checked').value;
  const methodNames = { card: 'Credit/Debit Card', paypal: 'PayPal', apple: 'Apple Pay' };
  const cardNum = document.getElementById('cardNumber').value;
  document.getElementById('reviewPayment').textContent = method === 'card' && cardNum
    ? `${methodNames[method]} ending in ${cardNum.slice(-4)}`
    : methodNames[method];

  document.getElementById('reviewItems').innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';
    return `<div class="review-item"><span>${product.name} × ${item.qty}</span><span>$${(product.price * item.qty).toFixed(2)}</span></div>`;
  }).join('');

  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const discount = promoApplied ? subtotal * 0.3 : 0;
  const total = subtotal + shipping + tax - discount;
  document.getElementById('reviewTotal').textContent = `$${total.toFixed(2)}`;
}

function renderCheckoutSummary() {
  goToStep(1);
  const el = document.getElementById('checkoutSummary');
  el.innerHTML = `
    <h3>Order Summary</h3>
    ${cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return '';
      return `
        <div style="display:flex;gap:12px;padding:10px 0;border-bottom:1px solid var(--border-light);">
          <img src="${product.image}" alt="${product.name}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;flex-shrink:0;">
          <div style="flex:1;">
            <div style="font-size:0.85rem;font-weight:600;">${product.name}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);">Qty: ${item.qty}</div>
          </div>
          <div style="font-weight:600;font-size:0.9rem;">$${(product.price * item.qty).toFixed(2)}</div>
        </div>
      `;
    }).join('')}
    <div class="summary-row total" style="margin-top:12px;">
      <span>Total</span>
      <span>${document.getElementById('totalPrice').textContent}</span>
    </div>
  `;
}

function placeOrder() {
  const orderNum = 'LX-' + Date.now().toString(36).toUpperCase();
  const order = {
    id: orderNum,
    date: new Date().toLocaleDateString(),
    items: cart.map(item => {
      const product = products.find(p => p.id === item.id);
      return { name: product.name, qty: item.qty, price: product.price, image: product.image };
    }),
    total: document.getElementById('totalPrice').textContent,
    status: 'Confirmed'
  };
  orders.push(order);
  localStorage.setItem('luxe_orders', JSON.stringify(orders));

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadge();
  promoApplied = false;

  // Show confirmation
  document.getElementById('orderNumber').textContent = orderNum;
  showPage('confirmation');
}

// ========== PAYMENT HELPERS ==========
function switchPayment(method) {
  document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('active'));
  document.querySelector(`input[name="payment"][value="${method}"]`).closest('.payment-option').classList.add('active');
  document.getElementById('cardForm').style.display = method === 'card' ? 'block' : 'none';
}

function formatCardNumber(input) {
  let value = input.value.replace(/\D/g, '');
  value = value.replace(/(\d{4})/g, '$1 ').trim();
  input.value = value.substring(0, 19);
}

function formatExpiry(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length >= 2) value = value.substring(0, 2) + '/' + value.substring(2);
  input.value = value.substring(0, 5);
}

// ========== PROFILE ==========
function showProfileTab(tab) {
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.profile-link').forEach(l => l.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  event.target.closest('.profile-link').classList.add('active');
}

function renderOrders() {
  const list = document.getElementById('ordersList');
  const empty = document.getElementById('emptyOrders');

  if (orders.length === 0) {
    list.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  list.innerHTML = orders.slice().reverse().map(order => `
    <div class="order-card">
      <div class="order-header">
        <span class="order-id">${order.id}</span>
        <span class="order-status status-confirmed">${order.status}</span>
      </div>
      <div class="order-items-preview">
        ${order.items.map(item => `<img class="order-item-thumb" src="${item.image}" alt="${item.name}">`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-size:0.85rem;color:var(--text-muted);">
        <span>${order.date}</span>
        <span class="order-total">${order.total}</span>
      </div>
    </div>
  `).join('');
}

// ========== TOAST ==========
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
