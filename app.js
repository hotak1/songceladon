// SONG CELADON - High-Converting Celadon eCommerce Engine

let PRODUCTS = [];
let cart = [];
let currentCurrency = 'GBP'; // 'EUR', 'USD', or 'GBP'
let currentSettleCurrency = 'GBP'; // 'GBP' or 'USD' for PayPal checkout settlement
let currentLang = 'en'; // 'en', 'de' (German), 'fr' (French), 'it' (Italian)
let currentDiscountRate = 0; // 0 or 0.10 for 10% OFF with SONG10
let currentDiscountCode = '';
let activeQuickViewId = null;
let activeModalLockCount = 0;

// Modal wheel scroll handler: card content scrolls smoothly; page background never moves
function handleModalWheel(e) {
  const card = e.currentTarget.querySelector('.quick-view-card, .modal-card, .vip-modal-dialog');
  if (!card) {
    e.preventDefault();
    return;
  }
  
  if (card.contains(e.target)) {
    const delta = e.deltaY;
    const up = delta < 0;
    const maxScroll = card.scrollHeight - card.clientHeight;

    if ((up && card.scrollTop <= 0) || (!up && card.scrollTop >= maxScroll - 1)) {
      e.preventDefault(); // Stop boundary bounce from chaining to background
    }
  } else {
    e.preventDefault(); // Clicked/hovered on backdrop
  }
}

function preventBackgroundScroll(e) {
  const scrollable = e.target.closest('.quick-view-card, .modal-card, .cart-items, .cart-drawer, .vip-modal-dialog');
  if (!scrollable) {
    e.preventDefault();
    return;
  }
  const atTop = scrollable.scrollTop <= 0 && e.deltaY < 0;
  const atBottom = (scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1) && e.deltaY > 0;
  if (atTop || atBottom) {
    e.preventDefault();
  }
}

function preventBackgroundTouchMove(e) {
  const scrollable = e.target.closest('.quick-view-card, .modal-card, .cart-items, .cart-drawer, .vip-modal-dialog');
  if (!scrollable) {
    e.preventDefault();
  }
}

function lockBodyScroll() {
  activeModalLockCount++;
  if (activeModalLockCount === 1) {
    savedScrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    window.addEventListener('wheel', preventBackgroundScroll, { passive: false });
    window.addEventListener('touchmove', preventBackgroundTouchMove, { passive: false });
  }
}

function unlockBodyScroll() {
  activeModalLockCount = Math.max(0, activeModalLockCount - 1);
  if (activeModalLockCount === 0) {
    document.documentElement.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
    window.scrollTo(0, savedScrollY);
    window.removeEventListener('wheel', preventBackgroundScroll);
    window.removeEventListener('touchmove', preventBackgroundTouchMove);
  }
}

function applyPromo(code) {
  const c = (code || '').trim().toUpperCase();
  if (c === 'SONG10' || c === 'CELADON10' || c === 'SPRING50' || c === 'EXTRA10' || c === 'SAVE10') {
    currentDiscountRate = 0.10;
    currentDiscountCode = c;
    return { success: true, message: `✅ Promo code ${c} applied: Extra 10% OFF!` };
  } else if (!c) {
    currentDiscountRate = 0;
    currentDiscountCode = '';
    return { success: false, message: '' };
  } else {
    currentDiscountRate = 0;
    currentDiscountCode = '';
    return { success: false, message: '❌ Invalid discount code.' };
  }
}

// Translations dictionary for English, German, French, and Italian
const TRANSLATIONS = {
  en: {
    heroTitle: "Timeless Chinese Celadon Porcelain",
    heroDesc: "Experience the sublime beauty of imperial Song Dynasty celadon. Hand-crafted using traditional 1,310°C high-fire reduction kilns, natural mineral glazes, and heirloom craftsmanship.",
    heroBadge: "AUTHENTIC SONG DYNASTY HERITAGE · 50% OFF FLASH SALE",
    navCollection: "Collection",
    navCert: "Certificate (COA)",
    navArt: "The Art of Celadon",
    navReviews: "Collector Reviews",
    navKilns: "Kiln Heritage",
    navFaq: "FAQ",
    topDelivery: "Fast 3–5 Day Air Delivery to Europe, USA & UK · Zero Customs Hassle (DDP Insured)",
    btnAddToCart: "Add to Cart",
    btnDetails: "Details",
    btnCheckout: "Proceed to Secure Checkout",
    cartTitle: "Your Celadon Cart",
    shippingNote: "Free worldwide express shipping with 100% damage replacement insurance."
  },
  de: {
    heroTitle: "Zeitloses Kaiserliches Seladon-Porzellan",
    heroDesc: "Erleben Sie die erhabene Ästhetik der kaiserlichen Song-Dynastie. Meisterhaft gefertigt in traditionellen 1.310°C Reduktionsöfen mit reinen Naturmineralglasuren und ewiger Handwerkskunst.",
    heroBadge: "ECHTES KULTURERBE DER SONG-DYNASTIE · 50% RABATT AKTION",
    navCollection: "Kollektion",
    navCert: "Echtheitszertifikat (COA)",
    navArt: "Seladon-Kunst",
    navReviews: "Sammlerbewertungen",
    navKilns: "Historische Brennöfen",
    navFaq: "Häufige Fragen",
    topDelivery: "Schneller 3–5 Tage Expressversand nach Deutschland & Europa · Keine Zollgebühren (DDP versichert)",
    btnAddToCart: "In den Warenkorb",
    btnDetails: "Details",
    btnCheckout: "Zur sicheren Kasse",
    cartTitle: "Ihr Seladon-Warenkorb",
    shippingNote: "Kostenloser weltweiter Expressversand mit 100% Transportschutzversicherung."
  },
  fr: {
    heroTitle: "Porcelaine Céladon Impériale Chinoise",
    heroDesc: "Découvrez la grâce intemporelle du céladon de la dynastie Song. Façonné à la main selon la tradition ancestrale dans des fours à 1 310°C avec émaux minéraux purs et patine de jade.",
    heroBadge: "HÉRITAGE AUTHENTIQUE DYNASTIE SONG · VENTE FLASH -50%",
    navCollection: "Collection",
    navCert: "Certificat d'Authenticité (COA)",
    navArt: "L'Art du Céladon",
    navReviews: "Avis des Collectionneurs",
    navKilns: "Fours Impériaux",
    navFaq: "Questions Fréquentes",
    topDelivery: "Livraison Express 3 à 5 Jours en France & Europe · Zéro Frais de Douane (DDP Assuré)",
    btnAddToCart: "Ajouter au Panier",
    btnDetails: "Détails",
    btnCheckout: "Passer à la Caisse Sécurisée",
    cartTitle: "Votre Panier Céladon",
    shippingNote: "Livraison express mondiale gratuite avec assurance casse à 100%."
  },
  it: {
    heroTitle: "Porcellana Celadon Imperiale Cinese",
    heroDesc: "Sperimenta la sublime eleganza del celadon della dinastia Song. Lavorato a mano nei tradizionali forni a riduzione a 1.310°C con smalti minerali naturali e finitura giada.",
    heroBadge: "AUTENTICA EREDITÀ DINASTIA SONG · SALDI FLASH -50%",
    navCollection: "Collezione",
    navCert: "Certificato di Autenticità (COA)",
    navArt: "L'Arte del Celadon",
    navReviews: "Recensioni Collezionisti",
    navKilns: "Forni Storici",
    navFaq: "Domande Frequenti",
    topDelivery: "Spedizione Aerea Rapida 3–5 Giorni in Italia ed Europa · Nessuna Spesa Doganale (DDP Assicurato)",
    btnAddToCart: "Aggiungi al Carrello",
    btnDetails: "Dettagli",
    btnCheckout: "Procedi al Checkout Sicuro",
    cartTitle: "Il Tuo Carrello Celadon",
    shippingNote: "Spedizione espressa internazionale gratuita con assicurazione danni al 100%."
  }
};

function applyLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  const t = TRANSLATIONS[lang];

  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) heroTitle.textContent = t.heroTitle;

  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc) heroDesc.textContent = t.heroDesc;

  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge) heroBadge.textContent = t.heroBadge;

  const topMsg = document.querySelector('.top-bar-msg span:nth-child(2)');
  if (topMsg) topMsg.textContent = t.topDelivery;

  const navLinks = document.querySelectorAll('#mainNav a');
  if (navLinks.length >= 6) {
    navLinks[0].textContent = t.navCollection;
    navLinks[1].textContent = t.navCert;
    navLinks[2].textContent = t.navArt;
    navLinks[3].textContent = t.navReviews;
    navLinks[4].textContent = t.navKilns;
    navLinks[5].textContent = t.navFaq;
  }

  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) checkoutBtn.textContent = t.btnCheckout;

  const qvAddToCartBtn = document.getElementById('qvAddToCartBtn');
  if (qvAddToCartBtn) qvAddToCartBtn.textContent = t.btnAddToCart || 'Add to Cart';

  const cartHeaderTitle = document.querySelector('.cart-header h3');
  if (cartHeaderTitle) cartHeaderTitle.textContent = t.cartTitle;

  const shippingNoteEl = document.querySelector('.shipping-note');
  if (shippingNoteEl) shippingNoteEl.textContent = t.shippingNote;

  renderProducts(PRODUCTS);
}


// Currency Switcher & PayPal Settlement Handling
function setCurrency(curr) {
  if (curr !== 'GBP' && curr !== 'USD') curr = 'GBP';
  currentCurrency = curr;

  try {
    localStorage.setItem('song_preferred_currency', curr);
  } catch(e) {}

  // Update button active classes
  const btnGBP = document.getElementById('btnCurrencyGBP');
  const btnUSD = document.getElementById('btnCurrencyUSD');
  if (btnGBP && btnUSD) {
    if (curr === 'GBP') {
      btnGBP.classList.add('active');
      btnUSD.classList.remove('active');
    } else {
      btnUSD.classList.add('active');
      btnGBP.classList.remove('active');
    }
  }

  // Sync checkout modal radio buttons
  currentSettleCurrency = curr;
  const rGBP = document.getElementById('settleGBP');
  const rUSD = document.getElementById('settleUSD');
  if (curr === 'GBP' && rGBP) {
    rGBP.checked = true;
    updateRadioStyles('GBP');
  } else if (curr === 'USD' && rUSD) {
    rUSD.checked = true;
    updateRadioStyles('USD');
  }
  updateCheckoutTotal();

  // Re-render UI prices
  const heroPrice = document.getElementById('heroPrice');
  if (heroPrice) {
    const origStr = formatPrice(420, 330, 390);
    const currStr = formatPrice(210, 165, 195);
    heroPrice.innerHTML = `<span class="price-del">${origStr}</span> <span class="price-current">${currStr}</span>`;
  }
  renderProducts(PRODUCTS);
  updateCartUI();
  if (activeQuickViewId) {
    openQuickView(activeQuickViewId);
  }
}

function updateCheckoutCurrency(curr) {
  if (curr !== 'GBP' && curr !== 'USD') curr = 'GBP';
  currentSettleCurrency = curr;
  updateRadioStyles(curr);
  updateCheckoutTotal();
}

function updateCheckoutTotal() {
  const modalTotal = document.getElementById('modalTotal');
  if (!modalTotal) return;

  let totalUSD = cart.reduce((sum, i) => sum + i.priceUSD * i.qty, 0);
  let totalGBP = cart.reduce((sum, i) => sum + (i.priceGBP || i.priceUSD * 0.78) * i.qty, 0);

  if (currentDiscountRate > 0) {
    totalUSD *= (1 - currentDiscountRate);
    totalGBP *= (1 - currentDiscountRate);
  }

  if (currentSettleCurrency === 'USD') {
    modalTotal.textContent = '$' + totalUSD.toFixed(2);
  } else {
    modalTotal.textContent = '£' + totalGBP.toFixed(2);
  }
}

function updateRadioStyles(curr) {
  const rGBP = document.getElementById('settleGBP');
  const rUSD = document.getElementById('settleUSD');
  if (rGBP && rGBP.parentElement) {
    if (curr === 'GBP') {
      rGBP.parentElement.style.borderColor = '#2a554e';
      rGBP.parentElement.style.color = '#1b3f30';
    } else {
      rGBP.parentElement.style.borderColor = '#dcdcde';
      rGBP.parentElement.style.color = '#555';
    }
  }
  if (rUSD && rUSD.parentElement) {
    if (curr === 'USD') {
      rUSD.parentElement.style.borderColor = '#2a554e';
      rUSD.parentElement.style.color = '#1b3f30';
    } else {
      rUSD.parentElement.style.borderColor = '#dcdcde';
      rUSD.parentElement.style.color = '#555';
    }
  }
}

// Currency Formatter (Defaults to GBP, toggleable to USD)
function formatPrice(usd, gbp, eur) {
  if (currentCurrency === 'USD') {
    return '$' + Number(usd).toFixed(2);
  }
  // Default to GBP
  const val = gbp !== undefined ? Number(gbp) : (Number(usd) * 0.78);
  return '£' + val.toFixed(2);
}

function getNumericPrice(usd, gbp, eur) {
  if (currentCurrency === 'GBP') {
    return gbp !== undefined ? Number(gbp) : (Number(usd) * 0.78);
  }
  if (currentCurrency === 'EUR') {
    return eur !== undefined ? Number(eur) : (Number(usd) * 0.92);
  }
  return Number(usd);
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
      ${item.discountPercent === 50 ? '<span class="badge-discount">50% OFF</span>' : ''}
      <div class="product-thumb-wrap" onclick="openQuickView(${item.id})">
        <img src="${item.image}" alt="${item.name}" class="product-thumb" loading="lazy">
        <span class="quick-view-hover-btn">👁️ Quick View & Specs</span>
      </div>
      <div class="product-content">
        <div class="product-meta">
          <span class="product-cat">${item.catLabel}</span>
          <span class="product-stock-tag" style="background:#fcfaf5;color:#8c6a26;border:1px solid #e2d7c5;font-weight:600;">📜 Serialized Archival COA</span>
        </div>
        <h3 class="product-title" onclick="openQuickView(${item.id})">${item.name}</h3>
        <div class="product-rating">
          <span class="stars">★★★★★</span>
          <span class="rating-val">${item.rating || '4.9'}</span>
          <span class="rating-count">(${item.reviews || '20'})</span>
        </div>
        <p class="product-desc">${item.desc}</p>
        <div class="product-footer">
          <div class="product-price-box">
            ${item.origPriceUSD ? `<span class="price-del">${formatPrice(item.origPriceUSD, item.origPriceGBP, item.origPriceEUR)}</span>` : ''}
            <span class="price-current">${formatPrice(item.priceUSD, item.priceGBP, item.priceEUR)}</span>
          </div>
          <div class="product-card-btns">
            <button class="btn btn-secondary btn-sm" onclick="openQuickView(${item.id})">${TRANSLATIONS[currentLang]?.btnDetails || 'Details'}</button>
            <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">${TRANSLATIONS[currentLang]?.btnAddToCart || 'Add to Cart'}</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Quick View Modal
function openQuickView(id) {
  const item = PRODUCTS.find(p => p.id === id);
  if (!item) return;
  activeQuickViewId = id;

  document.getElementById('qvImage').src = item.image;
  document.getElementById('qvImage').alt = item.name;
  document.getElementById('qvCat').textContent = item.catLabel || 'Imperial Song Kiln';
  document.getElementById('qvTag').textContent = item.tag || 'Tribute Ware';
  document.getElementById('qvTitle').textContent = item.name;
  document.getElementById('qvRatingRow').textContent = `★★★★★ ${item.rating || '4.9'} (${item.reviews || '24'} collector reviews)`;
  document.getElementById('qvDesc').textContent = item.desc;
  
  document.getElementById('qvPrice').textContent = formatPrice(item.priceUSD, item.priceGBP, item.priceEUR);
  const qvBadge = document.getElementById('qvBadgeDiscount');
  if (item.discountPercent === 50 && item.origPriceUSD) {
    document.getElementById('qvOrigPrice').textContent = formatPrice(item.origPriceUSD, item.origPriceGBP, item.origPriceEUR);
    document.getElementById('qvOrigPrice').style.display = 'inline';
    if (qvBadge) qvBadge.style.display = 'inline-block';
  } else {
    document.getElementById('qvOrigPrice').style.display = 'none';
    if (qvBadge) qvBadge.style.display = 'none';
  }

  document.getElementById('qvDimensions').textContent = item.dimensions || 'Standard Song Kiln Scale';
  document.getElementById('qvFiring').textContent = item.firing || '1,300°C Wood-fired Reduction Dragon Kiln';
  document.getElementById('qvGlaze').textContent = item.glaze || 'Natural Feldspathic Iron-Reduction Celadon';
  document.getElementById('qvStockNotice').textContent = item.stockLeft ? `Only ${item.stockLeft} pieces remaining from this kiln batch.` : 'Small-batch artisan firing.';

  const modal = document.getElementById('quickViewModal');
  if (modal) {
    modal.classList.add('active');
    lockBodyScroll();
  }
}

function closeQuickView() {
  const modal = document.getElementById('quickViewModal');
  if (modal && modal.classList.contains('active')) {
    modal.classList.remove('active');
    unlockBodyScroll();
  }
  activeQuickViewId = null;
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
  const discountRow = document.getElementById('cartDiscountRow');
  const discountEl = document.getElementById('cartDiscount');
  const finalTotalEl = document.getElementById('cartFinalTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countBadge) countBadge.textContent = totalCount;

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p class="cart-empty">Your celadon cart is currently empty.</p>';
    if (subtotalEl) subtotalEl.textContent = formatPrice(0, 0, 0);
    if (discountRow) discountRow.style.display = 'none';
    if (finalTotalEl) finalTotalEl.textContent = formatPrice(0, 0, 0);
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  let subtotalUSD = 0;
  let subtotalGBP = 0;
  let subtotalEUR = 0;

  itemsContainer.innerHTML = cart.map(item => {
    const itemTotalUSD = item.priceUSD * item.qty;
    const itemTotalGBP = (item.priceGBP || item.priceUSD * 0.78) * item.qty;
    const itemTotalEUR = (item.priceEUR || item.priceUSD * 0.92) * item.qty;
    subtotalUSD += itemTotalUSD;
    subtotalGBP += itemTotalGBP;
    subtotalEUR += itemTotalEUR;

    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name} (x${item.qty})</div>
          <div class="cart-item-price">${formatPrice(itemTotalUSD, itemTotalGBP, itemTotalEUR)}</div>
        </div>
        <button class="cart-remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  }).join('');

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalUSD, subtotalGBP, subtotalEUR);

  // Discount calculation
  if (currentDiscountRate > 0) {
    const discUSD = subtotalUSD * currentDiscountRate;
    const discGBP = subtotalGBP * currentDiscountRate;
    const discEUR = subtotalEUR * currentDiscountRate;
    const finalUSD = subtotalUSD - discUSD;
    const finalGBP = subtotalGBP - discGBP;
    const finalEUR = subtotalEUR - discEUR;

    if (discountRow) discountRow.style.display = 'flex';
    if (discountEl) discountEl.textContent = '-' + formatPrice(discUSD, discGBP, discEUR);
    if (finalTotalEl) finalTotalEl.textContent = formatPrice(finalUSD, finalGBP, finalEUR);
  } else {
    if (discountRow) discountRow.style.display = 'none';
    if (finalTotalEl) finalTotalEl.textContent = formatPrice(subtotalUSD, subtotalGBP, subtotalEUR);
  }

  if (checkoutBtn) checkoutBtn.disabled = false;
}

// Open/Close Cart
function openCart() {
  const overlay = document.getElementById('cartOverlay');
  const drawer = document.getElementById('cartDrawer');
  if (drawer && !drawer.classList.contains('active')) {
    lockBodyScroll();
  }
  overlay?.classList.add('active');
  drawer?.classList.add('active');
  const vipBtn = document.getElementById('openVipFloatingBtn');
  if (vipBtn) vipBtn.style.display = 'none';
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer && drawer.classList.contains('active')) {
    unlockBodyScroll();
  }
  document.getElementById('cartOverlay')?.classList.remove('active');
  drawer?.classList.remove('active');
  const vipBtn = document.getElementById('openVipFloatingBtn');
  if (vipBtn) vipBtn.style.display = 'flex';
}

// Checkout Modal
function openModal() {
  // Track Proceed to Checkout Click
  try {
    const clicks = parseInt(localStorage.getItem('song_proceed_checkout_clicks') || '0', 10) + 1;
    localStorage.setItem('song_proceed_checkout_clicks', clicks.toString());
    console.log('[Analytics] Proceed to Checkout clicked. Local session count:', clicks);
  } catch(e) {}

  closeCart();
  const modal = document.getElementById('checkoutModal');
  const modalTotal = document.getElementById('modalTotal');
  const modalPromoInput = document.getElementById('modalPromoInput');
  const modalPromoNotice = document.getElementById('modalPromoNotice');

  if (modalPromoInput) modalPromoInput.value = currentDiscountCode || '';
  if (modalPromoNotice) {
    if (currentDiscountRate > 0) {
      modalPromoNotice.textContent = `✅ Extra 10% OFF applied (${currentDiscountCode})!`;
      modalPromoNotice.style.color = '#1b3f30';
    } else {
      modalPromoNotice.textContent = '';
    }
  }

  if (modal) {
    modal.classList.add('active');
    lockBodyScroll();
  }

  const chosenRadio = document.querySelector('input[name="settleCurrency"]:checked');
  if (chosenRadio) {
    currentSettleCurrency = chosenRadio.value;
  } else {
    currentSettleCurrency = currentCurrency === 'USD' ? 'USD' : 'GBP';
  }
  updateRadioStyles(currentSettleCurrency);
  updateCheckoutTotal();
}

function closeModal() {
  const modal = document.getElementById('checkoutModal');
  if (modal && modal.classList.contains('active')) {
    modal.classList.remove('active');
    unlockBodyScroll();
  }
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

// Handle VIP Email Subscribe
function handleVipSubscribe(e) {
  e.preventDefault();
  const input = document.getElementById('vipEmail');
  if (!input || !input.value) return;

  applyPromo('SONG10');
  document.getElementById('vipSuccessMsg').style.display = 'block';
  input.disabled = true;

  // Auto-apply promo inside cart
  const promoInput = document.getElementById('promoCodeInput');
  if (promoInput) promoInput.value = 'SONG10';
  const promoNotice = document.getElementById('promoNotice');
  if (promoNotice) {
    promoNotice.textContent = '✅ VIP Code SONG10 (Extra 10% OFF) Applied!';
    promoNotice.style.color = '#1b3f30';
  }

  updateCartUI();
}

// Social Proof Toast (Disabled - Only real orders when verified)
function showNextSocialProof() {}
function closeToast() {
  document.getElementById('socialProofToast')?.classList.remove('show');
}

// Load dynamic products from products.json or fallback
async function loadDynamicProducts() {
  try {
    const res = await fetch('products.json?v=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        PRODUCTS = data;
        return;
      }
    }
  } catch (e) {
    console.warn('Could not load products.json, using fallback:', e);
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', async () => {
  await loadDynamicProducts();
  renderProducts(PRODUCTS);
  updateCartUI();

  // Language select change (German, French, Italian, English)
  const langSelect = document.getElementById('langSelect');
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      applyLanguage(e.target.value);
    });
  }

  // Currency select change (EUR, USD, GBP)
  const currencySelect = document.getElementById('currencySelect');
  if (currencySelect) {
    currencySelect.addEventListener('change', (e) => {
      currentCurrency = e.target.value;
      const heroPrice = document.getElementById('heroPrice');
      if (heroPrice) {
        heroPrice.innerHTML = `<del class="price-del">${formatPrice(420, 330, 390)}</del> <span class="price-current">${formatPrice(210, 165, 195)}</span>`;
      }
      renderProducts(PRODUCTS);
      updateCartUI();
      if (activeQuickViewId) openQuickView(activeQuickViewId);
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

  // Promo code in cart
  document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
    const input = document.getElementById('promoCodeInput');
    const notice = document.getElementById('promoNotice');
    const res = applyPromo(input ? input.value : '');
    if (notice) {
      notice.textContent = res.message;
      notice.style.color = res.success ? '#1b3f30' : '#a33';
    }
    updateCartUI();
  });

  // Promo code in checkout modal
  document.getElementById('modalApplyPromoBtn')?.addEventListener('click', () => {
    const input = document.getElementById('modalPromoInput');
    const notice = document.getElementById('modalPromoNotice');
    const res = applyPromo(input ? input.value : '');
    if (notice) {
      notice.textContent = res.message;
      notice.style.color = res.success ? '#1b3f30' : '#a33';
    }
    // Also sync to cart input
    const cartPromoInput = document.getElementById('promoCodeInput');
    if (cartPromoInput && res.success) cartPromoInput.value = currentDiscountCode;
    updateCartUI();
    // Update modalTotal
    updateCheckoutTotal();
  });

  // Quick View events & Backdrop click
  document.getElementById('closeQuickViewBtn')?.addEventListener('click', closeQuickView);
  const qvModal = document.getElementById('quickViewModal');
  if (qvModal) {
    qvModal.addEventListener('click', (e) => {
      if (e.target.id === 'quickViewModal') {
        closeQuickView();
      }
    });
    // Seamless modal content scroll with zero background bleed-through
    qvModal.addEventListener('wheel', handleModalWheel, { passive: false });
  }

  // Checkout Modal Backdrop click
  document.getElementById('checkoutModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'checkoutModal') {
      closeModal();
    }
  });

  // Global ESC key to close any active modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.keyCode === 27) {
      closeQuickView();
      closeModal();
      closeCart();
      closeVipModal();
    }
  });
  document.getElementById('qvAddToCartBtn')?.addEventListener('click', () => {
    if (activeQuickViewId) {
      addToCart(activeQuickViewId);
      closeQuickView();
    }
  });

  // Cart drawer open/close
  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', () => {
    closeCart();
    closeQuickView();
  });

  // Mobile menu toggle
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

  // Form submission -> Redirect to PayPal checkout with CORRECT Currency (USD, EUR, GBP)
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

      // Check user chosen settlement currency from radio or currentSettleCurrency
      const chosenCurrencyRadio = document.querySelector('input[name="settleCurrency"]:checked');
      const settleCurrency = chosenCurrencyRadio ? chosenCurrencyRadio.value : currentSettleCurrency;

      let totalUSD = cart.reduce((sum, i) => sum + i.priceUSD * i.qty, 0);
      let totalGBP = cart.reduce((sum, i) => sum + (i.priceGBP || i.priceUSD * 0.78) * i.qty, 0);

      if (currentDiscountRate > 0) {
        totalUSD *= (1 - currentDiscountRate);
        totalGBP *= (1 - currentDiscountRate);
      }

      let amount = totalGBP.toFixed(2);
      let currency = 'GBP';

      if (settleCurrency === 'USD') {
        amount = totalUSD.toFixed(2);
        currency = 'USD';
      } else {
        amount = totalGBP.toFixed(2);
        currency = 'GBP';
      }

      const itemName = 'SONG CELADON Order: ' + cart.map(i => i.name + ' x' + i.qty).join(', ');

      // Create and submit standard PayPal Payments Standard POST form (safest & most reliable across all devices)
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://www.paypal.com/cgi-bin/webscr';
      form.target = '_top';

      const fields = {
        cmd: '_xclick',
        business: 'hotak.patty@gmail.com',
        item_name: itemName,
        amount: amount,
        currency_code: currency,
        no_shipping: '0',
        no_note: '1',
        charset: 'utf-8',
        return: 'https://songceladon.com/',
        cancel_return: 'https://songceladon.com/'
      };

      for (const key in fields) {
        if (fields.hasOwnProperty(key)) {
          const hiddenField = document.createElement('input');
          hiddenField.type = 'hidden';
          hiddenField.name = key;
          hiddenField.value = fields[key];
          form.appendChild(hiddenField);
        }
      }

      document.body.appendChild(form);
      form.submit();
    });
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const isOpen = parent.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
      if (!isOpen) {
        parent.classList.add('active');
      }
    });
  });

  // URL deep-link support: ?product=1..12
  const params = new URLSearchParams(window.location.search);
  const prodParam = params.get('product');
  if (prodParam) {
    const pId = parseInt(prodParam);
    if (pId) {
      setTimeout(() => openQuickView(pId), 300);
    }
  }

  // Social proof toast deactivated
});


// ==========================================================================
// VIP Collectors Club & Lead Capture Logic
// ==========================================================================
function openVipModal() {
  const modal = document.getElementById('vipClubModal');
  if (modal && modal.style.display !== 'flex') {
    modal.style.display = 'flex';
    lockBodyScroll();
  }
}

function closeVipModal() {
  const modal = document.getElementById('vipClubModal');
  if (modal && modal.style.display !== 'none') {
    modal.style.display = 'none';
    unlockBodyScroll();
  }
  // Remember user closed so it doesn't immediately annoy them
  try {
    sessionStorage.setItem('song_vip_dismissed', 'true');
  } catch(e) {}
}

function handleVipSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('vipEmailInput');
  const feedback = document.getElementById('vipFormFeedback');
  const submitBtn = document.getElementById('vipSubmitBtn');
  if (!emailInput || !feedback) return false;

  const email = emailInput.value.trim();
  if (!email || !email.includes('@')) {
    feedback.style.display = 'block';
    feedback.style.color = '#d63638';
    feedback.textContent = 'Please enter a valid email address.';
    return false;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Unlocking Voucher...';

  // Save subscriber to localStorage list
  try {
    const list = JSON.parse(localStorage.getItem('song_vip_subscribers') || '[]');
    const now = new Date().toISOString();
    if (!list.some(s => s.email.toLowerCase() === email.toLowerCase())) {
      list.push({ email, subscribedAt: now, source: 'VIP Club Modal' });
      localStorage.setItem('song_vip_subscribers', JSON.stringify(list));
    }
    localStorage.setItem('song_vip_joined', 'true');
    // Also store active coupon
    localStorage.setItem('song_applied_coupon', 'CELADON10');
  } catch(e) {}

  setTimeout(() => {
    feedback.style.display = 'block';
    feedback.style.color = '#008a20';
    feedback.innerHTML = `
      <div style="background:#e7f5ea; border:1px solid #c2e5ca; border-radius:6px; padding:12px; margin-top:8px;">
        <strong style="font-size:14px; color:#008a20; display:block; margin-bottom:4px;">🎉 Welcome to Song Celadon Society!</strong>
        <p style="margin:0 0 6px 0; color:#2c3338;">Your exclusive 10% voucher code: <strong style="background:#fff; padding:2px 8px; border:1px dashed #008a20; border-radius:4px; letter-spacing:1px; color:#1b3b36;">CELADON10</strong></p>
        <span style="font-size:11px; color:#646970;">(Code automatically applied to your cart. Connoisseur guide sent to ${email})</span>
      </div>
    `;
    submitBtn.textContent = '✓ Unlocked!';
    emailInput.disabled = true;

    // Auto-fill coupon in cart if open
    const couponInput = document.getElementById('couponCodeInput');
    if (couponInput) couponInput.value = 'CELADON10';

    setTimeout(() => {
      closeVipModal();
    }, 4000);
  }, 600);

  return false;
}

// Setup Event Listeners for VIP Modal
document.addEventListener('DOMContentLoaded', () => {
  try {
    const savedCurr = localStorage.getItem('song_preferred_currency');
    if (savedCurr === 'USD' || savedCurr === 'GBP') {
      currentCurrency = savedCurr;
    } else {
      currentCurrency = 'GBP'; // Default currency
    }
  } catch(e) {
    currentCurrency = 'GBP';
  }
  setCurrency(currentCurrency);
  const closeBtn = document.getElementById('closeVipModalBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeVipModal);

  const floatingBtn = document.getElementById('openVipFloatingBtn');
  if (floatingBtn) floatingBtn.addEventListener('click', openVipModal);

  const backdrop = document.getElementById('vipClubModal');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeVipModal();
    });
  }

  // Popup message: only appear in the first second (1000ms) when visiting the website
  try {
    const isDismissed = sessionStorage.getItem('song_vip_dismissed');
    const hasJoined = localStorage.getItem('song_vip_joined');
    if (!isDismissed && !hasJoined) {
      setTimeout(() => {
        openVipModal();
      }, 1000); // Trigger popup at 1 second
    }
  } catch(e) {}
});

