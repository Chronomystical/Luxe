// script.js
let cartCount = 0;

const PRODUCTS = [
    { id: "sweater", name: "Oatmeal Cashmere Sweater", price: 385, emoji: "🧶", tag: "Bestseller" },
    { id: "bag", name: "Cognac Crossbody Bag", price: 540, emoji: "👜", tag: "New" },
    { id: "coat", name: "Camel Wool Coat", price: 890, emoji: "🧥", tag: "Limited" },
    { id: "blouse", name: "Ivory Silk Blouse", price: 295, emoji: "👕" },
    { id: "trousers", name: "Charcoal Tailored Trousers", price: 320, emoji: "👖" },
    { id: "boots", name: "Taupe Suede Boots", price: 465, emoji: "👢", tag: "New" }
];

const FEED = [
    { emoji: "🧥", handle: "@luxefashion", time: "2h", text: "The camel coat is back in stock..." },
    { emoji: "👗", handle: "@luxefashion", time: "1d", text: "Sneak peek at our resort capsule..." },
    { emoji: "👜", handle: "@luxefashion", time: "3d", text: "Six months in, this is the carry-everything bag..." }
];

// Render Products
function renderProducts() {
    const container = document.getElementById('products-grid');
    container.innerHTML = '';
    
    PRODUCTS.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <span>${product.emoji}</span>
                \( {product.tag ? `<div class="tag"> \){product.tag}</div>` : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">\[ {product.price}</p>
                <button class="add-to-cart" onclick="addToCart('${product.name}')">Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Render Feed
function renderFeed() {
    const container = document.getElementById('feed-grid');
    container.innerHTML = '';
    
    FEED.forEach(item => {
        const card = document.createElement('div');
        card.className = 'feed-card';
        card.innerHTML = `
            <div style="font-size: 3.5rem; margin-bottom: 20px;">${item.emoji}</div>
            <p style="color: var(--accent); font-family: 'Jost', sans-serif; font-size: 0.8rem;">
                ${item.handle} • ${item.time}
            </p>
            <p style="margin-top: 12px; line-height: 1.7;">${item.text}</p>
        `;
        container.appendChild(card);
    });
}

// Add to Cart
function addToCart(productName) {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
    
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
        background: var(--dark); color: white; padding: 14px 28px; border-radius: 6px;
        font-family: 'Jost', sans-serif; z-index: 2000; white-space: nowrap;
    `;
    toast.textContent = `Added to cart — ${productName}`;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 2500);
}

// Search functionality (on-page + overlay)
function handleSearch(e) {
    if (e.key === "Enter") {
        const query = document.getElementById('search-input').value.toLowerCase().trim();
        if (!query) return;
        
        // Simple client-side search simulation
        const resultsHTML = PRODUCTS
            .filter(p => p.name.toLowerCase().includes(query))
            .map(p => `<div style="padding:12px 0; border-bottom:1px solid #ddd">${p.name} — \]{p.price}</div>`)
            .join('');
        
        document.getElementById('search-results').innerHTML = resultsHTML || '<p>No results found.</p>';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderFeed();
    
    // Search overlay
    const searchBtn = document.getElementById('search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearch = document.getElementById('close-search');
    
    searchBtn.addEventListener('click', () => {
        searchOverlay.style.display = 'flex';
        document.getElementById('search-input').focus();
    });
    
    closeSearch.addEventListener('click', () => {
        searchOverlay.style.display = 'none';
    });
    
    // Mobile menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    mobileBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Newsletter form
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thank you for joining The List!");
    });
    
    // Keyboard accessibility - ESC to close search
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") {
            searchOverlay.style.display = 'none';
        }
    });
});