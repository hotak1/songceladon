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
    image: "https://openaccess-cdn.clevelandart.org/1957.46/1957.46_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1957.40/1957.40_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/2020.181/2020.181_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1930.325/1930.325_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1957.48/1957.48_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1930.311/1930.311_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1961.92/1961.92_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1956.697/1956.697_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1944.190/1944.190_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1948.220/1948.220_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1921.644/1921.644_web.jpg",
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
    image: "https://openaccess-cdn.clevelandart.org/1985.109/1985.109_web.jpg",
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

// Stripe initialization
const stripeKey = 'pk_test_51UgI9ZLt7WQohJAwSPTJqqSEP5XbQDcZViTGUdDaHvWz0bRijtdJrjmNAvHDF3V5QvZu4QH1vpoorj09qbufG6sj00tCOiUfgL';
let stripe = null;
let elements = null;
let cardElement = null;

function initStripe() {
  if (typeof Stripe === 'undefined') {
    setTimeout(initStripe, 200);
    return;
  }
  if (!stripe) {
    try {
      stripe = Stripe(stripeKey);
      elements = stripe.elements();
      cardElement = elements.create('card', {
        hidePostalCode: false,
        style: {
          base: {
            color: '#1a1a1a',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontSmoothing: 'antialiased',
            fontSize: '16px',
            lineHeight: '24px',
            '::placeholder': {
              color: '#a0a0a0'
            }
          },
          invalid: {
            color: '#e74c3c',
            iconColor: '#e74c3c'
          }
        }
      });
      const cardMountPoint = document.getElementById('card-element');
      if (cardMountPoint) {
        cardElement.mount('#card-element');
        cardElement.on('change', (event) => {
          const displayError = document.getElementById('card-errors');
          if (displayError) {
            displayError.textContent = event.error ? event.error.message : '';
          }
        });
      }
    } catch (err) {
      console.error('Stripe initialization failed:', err);
    }
  }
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

  if (!cardElement) {
    setTimeout(initStripe, 50);
  }
}

function closeModal() {
  document.getElementById('checkoutModal')?.classList.remove('active');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS);
  updateCartUI();
  initStripe();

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

  // Order submission
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const paySubmitBtn = document.getElementById('paySubmitBtn');
      if (paySubmitBtn) {
        paySubmitBtn.disabled = true;
        paySubmitBtn.textContent = 'Processing Payment...';
      }

      const orderRef = 'SC-' + Math.floor(100000 + Math.random() * 900000);
      const custName = document.getElementById('custName')?.value || 'Valued Collector';
      const custEmail = document.getElementById('custEmail')?.value || '';
      const custAddr = document.getElementById('custAddr')?.value || '';
      const totalUSD = cart.reduce((sum, i) => sum + i.priceUSD * i.qty, 0);
      const totalGBP = cart.reduce((sum, i) => sum + i.priceGBP * i.qty, 0);
      const formattedTotal = formatPrice(totalUSD, totalGBP);

      // Create Payment Token via Stripe SDK
      if (stripe && cardElement) {
        const {token, error} = await stripe.createToken(cardElement, {
          name: custName,
          address_line1: custAddr
        });

        if (error) {
          const errorElement = document.getElementById('card-errors');
          if (errorElement) errorElement.textContent = error.message;
          if (paySubmitBtn) {
            paySubmitBtn.disabled = false;
            paySubmitBtn.textContent = '🔒 Pay Now & Place Order';
          }
          return;
        }
      }

      closeModal();

      // Show professional in-site order confirmation
      const successModal = document.getElementById('successModal');
      if (successModal) {
        document.getElementById('orderSuccessRef').textContent = `Order Reference: ${orderRef}`;
        document.getElementById('successName').textContent = custName;
        document.getElementById('successEmail').textContent = custEmail;
        document.getElementById('successTotal').textContent = formattedTotal;
        document.getElementById('successMethod').textContent = 'Stripe 256-bit Encrypted Card Payment';
        successModal.classList.add('active');
      }

      // Reset cart & form
      cart = [];
      updateCartUI();
      orderForm.reset();
      if (cardElement) cardElement.clear();
      if (paySubmitBtn) {
        paySubmitBtn.disabled = false;
        paySubmitBtn.textContent = '🔒 Pay Now & Place Order';
      }
    });
  }

  // Close success modal
  document.getElementById('closeSuccessBtn')?.addEventListener('click', () => {
    document.getElementById('successModal')?.classList.remove('active');
  });
});
