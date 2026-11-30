// SONG CELADON - Modern Chinese Celadon eCommerce Store Engine

const PRODUCTS = [
  {
    id: 1,
    name: "Pair of Cong-Shaped Celadon Vases",
    category: "vases",
    catLabel: "Longquan Kiln",
    tag: "Song Dynasty Tribute",
    priceUSD: 420.00,
    priceGBP: 330.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p1.jpg",
    desc: "Southern Song style quadrilateral ritual form glazed in rich plum-green with wood-ash reduction."
  },
  {
    id: 2,
    name: "Ru-Kiln Sky-Blue Brush Washer",
    category: "plates",
    catLabel: "Ru Kiln Tribute",
    tag: "Imperial Five Kilns",
    priceUSD: 280.00,
    priceGBP: 220.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p2.jpg",
    desc: "Legendary 'rain after rain, the sky clears' sky-blue glaze with natural cicada-wing ice crackle."
  },
  {
    id: 3,
    name: "Carved Lotus Petal Celadon Tea Bowl",
    category: "teaware",
    catLabel: "Longquan Kiln",
    tag: "Song Teaware",
    priceUSD: 165.00,
    priceGBP: 130.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p3.jpg",
    desc: "Delicate relief-carved lotus exterior; silky jade surface ideal for loose-leaf Gongfu tea."
  },
  {
    id: 4,
    name: "Southern Song Celadon Wine Ewer",
    category: "vases",
    catLabel: "Southern Song",
    tag: "Master Kiln",
    priceUSD: 390.00,
    priceGBP: 308.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p4.jpg",
    desc: "Curved handle and elegant spout with subtle crackle lines, historically used for warming fine rice wine."
  },
  {
    id: 5,
    name: "Imperial Guan-Kiln Shallow Basin",
    category: "plates",
    catLabel: "Guan Kiln Tribute",
    tag: "Palace Reserve",
    priceUSD: 340.00,
    priceGBP: 268.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p5.jpg",
    desc: "Dark iron foot rim with iconic layered glaze and 'gold thread and iron wire' crackle lines."
  },
  {
    id: 6,
    name: "Yaozhou Olive Celadon Incised Saucer",
    category: "plates",
    catLabel: "Yaozhou Northern Celadon",
    tag: "Hand Incised",
    priceUSD: 185.00,
    priceGBP: 146.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p6.jpg",
    desc: "Crisp intaglio carving under an olive-green glaze typical of northern Song Dynasty craftsmanship."
  },
  {
    id: 7,
    name: "Relief Imperial Dragon Celadon Plate",
    category: "plates",
    catLabel: "Longquan Imperial",
    tag: "Dragon Seal",
    priceUSD: 295.00,
    priceGBP: 232.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p7.jpg",
    desc: "Molded dragon chasing pearl in center medallion under thick unctuous jade glaze."
  },
  {
    id: 8,
    name: "Northern Celadon Deep Conical Tea Bowl",
    category: "teaware",
    catLabel: "Yaozhou Kiln",
    tag: "Connoisseur",
    priceUSD: 155.00,
    priceGBP: 122.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p8.jpg",
    desc: "Flaring rim and conical foot designed for Song tea whisking ritual; natural reduction jade glaze."
  },
  {
    id: 9,
    name: "Amphora Dragon-Handle Celadon Vase",
    category: "vases",
    catLabel: "Early Celestial Celadon",
    tag: "Ceremonial",
    priceUSD: 460.00,
    priceGBP: 362.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p9.jpg",
    desc: "Double dragon handles biting the rim, capturing the transitional grand ceremonial pottery art."
  },
  {
    id: 10,
    name: "Celadon Ewer with Lion-Shaped Finial",
    category: "vases",
    catLabel: "Northern Kiln",
    tag: "Sculptural",
    priceUSD: 380.00,
    priceGBP: 300.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p10.jpg",
    desc: "Hand-sculpted mythological guardian lion crowning the lid, finished in a smooth olive-jade tone."
  },
  {
    id: 11,
    name: "Incised Scroll Floral Celadon Dish",
    category: "plates",
    catLabel: "Southern Kiln",
    tag: "Floral Motif",
    priceUSD: 195.00,
    priceGBP: 154.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p11.jpg",
    desc: "Fluid freehand carved peony and scrollwork beneath a translucent sea-foam green glaze."
  },
  {
    id: 12,
    name: "Spouted Celadon Ritual Teaware Ewer",
    category: "teaware",
    catLabel: "Longquan Kiln",
    tag: "Tea Ceremony",
    priceUSD: 245.00,
    priceGBP: 192.00,
    image: "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p12.jpg",
    desc: "Balanced ergonomic spout for fair-cup tea serving, showing soft jade luster throughout."
  }
];

let cart = [];
let currentCurrency = 'USD'; // 'USD' or 'GBP'

// Format Price
function formatPrice(usd, gbp) {
  if (currentCurrency === 'GBP') {
    return '£' + gbp.toFixed(2);
  }
  return '$' + usd.toFixed(2);
}

// Render Products
function renderProducts(list) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = '';

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="product-thumb" loading="lazy">
      <div class="product-content">
        <div class="product-meta">
          <span class="product-cat">${item.catLabel}</span>
          <span class="product-tag">${item.tag}</span>
        </div>
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.desc}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(item.priceUSD, item.priceGBP)}</span>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Add to Cart
function addToCart(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...prod, qty: 1 });
  }

  updateCartUI();
  openCart();
}

// Remove from Cart
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

// Update Cart UI
function updateCartUI() {
  const countBadge = document.getElementById('cartCount');
  const itemsContainer = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countBadge) countBadge.textContent = totalCount;

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p class="cart-empty">Your celadon cart is currently empty.</p>';
    if (subtotalEl) subtotalEl.textContent = formatPrice(0, 0);
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  let totalUSD = 0;
  let totalGBP = 0;

  itemsContainer.innerHTML = cart.map(item => {
    const itemTotalUSD = item.priceUSD * item.qty;
    const itemTotalGBP = item.priceGBP * item.qty;
    totalUSD += itemTotalUSD;
    totalGBP += itemTotalGBP;

    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name} (x${item.qty})</div>
          <div class="cart-item-price">${formatPrice(itemTotalUSD, itemTotalGBP)}</div>
        </div>
        <button class="cart-remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  }).join('');

  if (subtotalEl) subtotalEl.textContent = formatPrice(totalUSD, totalGBP);
  if (checkoutBtn) checkoutBtn.disabled = false;
}

// Open/Close Cart
function openCart() {
  document.getElementById('cartOverlay')?.classList.add('active');
  document.getElementById('cartDrawer')?.classList.add('active');
}

function closeCart() {
  document.getElementById('cartOverlay')?.classList.remove('active');
  document.getElementById('cartDrawer')?.classList.remove('active');
}

// Modal
function openModal() {
  closeCart();
  const modal = document.getElementById('checkoutModal');
  const modalTotal = document.getElementById('modalTotal');
  if (modal) modal.classList.add('active');

  let totalUSD = cart.reduce((sum, i) => sum + i.priceUSD * i.qty, 0);
  let totalGBP = cart.reduce((sum, i) => sum + i.priceGBP * i.qty, 0);
  if (modalTotal) modalTotal.textContent = formatPrice(totalUSD, totalGBP);
}

function closeModal() {
  document.getElementById('checkoutModal')?.classList.remove('active');
}

// Clean URL & Section Smooth Scroll
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
  if (window.location.hash || window.location.href.includes('#')) {
    history.replaceState(null, null, window.location.pathname + window.location.search);
  }
}

// Immediately strip any hash from URL on load or hashchange
if (window.location.hash || window.location.href.includes('#')) {
  const initialHash = window.location.hash.substring(1);
  history.replaceState(null, null, window.location.pathname + window.location.search);
  if (initialHash) {
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => scrollToSection(initialHash), 100);
    });
  }
}
window.addEventListener('hashchange', () => {
  const h = window.location.hash.substring(1);
  history.replaceState(null, null, window.location.pathname + window.location.search);
  if (h) scrollToSection(h);
});

// Load dynamic products from products.json or fallback
async function loadDynamicProducts() {
  try {
    const res = await fetch('products.json?v=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        PRODUCTS.length = 0;
        data.forEach(item => PRODUCTS.push(item));
      }
    }
  } catch (e) {
    console.warn('Using built-in product catalogue:', e);
  }
}

// Init
document.addEventListener('DOMContentLoaded', async () => {
  await loadDynamicProducts();
  renderProducts(PRODUCTS);
  updateCartUI();

  // Currency select
  const currencySelect = document.getElementById('currencySelect');
  if (currencySelect) {
    currencySelect.addEventListener('change', (e) => {
      currentCurrency = e.target.value;
      const heroPrice = document.getElementById('heroPrice');
      if (heroPrice) {
        heroPrice.textContent = currentCurrency === 'GBP' ? '£330.00' : '$420.00';
      }
      renderProducts(PRODUCTS);
      updateCartUI();
    });
  }

  // Filter tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        renderProducts(PRODUCTS);
      } else {
        renderProducts(PRODUCTS.filter(p => p.category === filter));
      }
    });
  });

  // Cart events
  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);

  // Mobile menu
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('mobile-active');
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('mobile-active');
      });
    });
  }

  // Checkout modal
  document.getElementById('checkoutBtn')?.addEventListener('click', openModal);
  document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);

  // Form submission -> Redirect to PayPal checkout
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const custName = document.getElementById('custName')?.value.trim();
      const custEmail = document.getElementById('custEmail')?.value.trim();
      const custAddr = document.getElementById('custAddr')?.value.trim();

      if (!custName || !custEmail || !custAddr) {
        alert('Please fill in your Full Name, Email, and Delivery Address.');
        return;
      }

      const totalUSD = cart.reduce((sum, i) => sum + i.priceUSD * i.qty, 0);
      const totalGBP = cart.reduce((sum, i) => sum + i.priceGBP * i.qty, 0);
      const isGBP = currentCurrency === 'GBP';
      const amount = isGBP ? totalGBP.toFixed(2) : totalUSD.toFixed(2);
      const currency = isGBP ? 'GBP' : 'USD';
      const itemName = 'SONG CELADON Order (' + cart.map(i => i.name + ' x' + i.qty).join(', ') + ')';

      // Standard PayPal Cart / Buy Now URL
      const paypalUrl = 'https://www.paypal.com/cgi-bin/webscr?' + 
        'cmd=_xclick' + 
        '&business=hotak.patty@gmail.com' + 
        '&item_name=' + encodeURIComponent(itemName) + 
        '&amount=' + amount + 
        '&currency_code=' + currency + 
        '&no_shipping=0' + 
        '&no_note=1' + 
        '&charset=utf-8' + 
        '&return=' + encodeURIComponent('https://songceladon.com/') + 
        '&cancel_return=' + encodeURIComponent('https://songceladon.com/');

      window.location.href = paypalUrl;
    });
  }

  // Smooth scroll without adding # to URL
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').substring(1);
      if (!targetId) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (window.location.hash) history.replaceState(null, null, window.location.pathname);
        return;
      }
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
        if (window.location.hash) history.replaceState(null, null, window.location.pathname);
      }
    });
  });

  // Clean up trailing # if present on load
  if (window.location.hash === '' && window.location.href.endsWith('#')) {
    history.replaceState(null, null, window.location.pathname);
  }

  // Close success modal
  document.getElementById('closeSuccessBtn')?.addEventListener('click', () => {
    document.getElementById('successModal')?.classList.remove('active');
  });
});
