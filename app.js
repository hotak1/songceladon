// SONG CELADON - Modern Chinese Celadon eCommerce Store Engine

const PRODUCTS = [
  {
    "id": 1,
    "name": "Pair of Cong-Shaped Celadon Vases",
    "category": "vases",
    "catLabel": "Longquan Kiln",
    "tag": "Song Dynasty Tribute",
    "priceUSD": 210,
    "priceGBP": 165,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p1.jpg",
    "desc": "Southern Song style quadrilateral ritual form glazed in rich plum-green with wood-ash reduction.",
    "taobao": {
      "keyword": "宋代 龍泉青瓷 琮式瓶 仿古擺件 開片",
      "cost_rmb": "¥180 - ¥320",
      "desc": "龍泉窯八方琮式瓶、開片汝青釉高檔仿古花器",
      "search_url": "https://s.taobao.com/search?q=%E5%AE%8B%E4%BB%A3%20%E9%BE%8D%E6%B3%89%E9%9D%92%E7%93%B7%20%E7%90%AE%E5%BC%8F%E7%93%B6%20%E4%BB%BF%E5%8F%A4%E6%93%BA%E4%BB%B6%20%E9%96%8B%E7%89%87"
    },
    "origPriceUSD": 420,
    "origPriceGBP": 330,
    "priceEUR": 195,
    "origPriceEUR": 390,
    "discountPercent": 50
  },
  {
    "id": 2,
    "name": "Ru-Kiln Sky-Blue Brush Washer",
    "category": "plates",
    "catLabel": "Ru Kiln Tribute",
    "tag": "Imperial Five Kilns",
    "priceUSD": 140,
    "priceGBP": 110,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p2.jpg",
    "desc": "Legendary 'rain after rain, the sky clears' sky-blue glaze with natural cicada-wing ice crackle.",
    "taobao": {
      "keyword": "宋代 汝窯 天青釉 洗 筆洗 支釘燒 開片 瓷器",
      "cost_rmb": "¥120 - ¥240",
      "desc": "汝窯天青釉筆洗、底部芝麻支釘燒開片筆舔",
      "search_url": "https://s.taobao.com/search?q=%E5%AE%8B%E4%BB%A3%20%E6%B1%9D%E7%AA%AF%20%E5%A4%A9%E9%9D%92%E9%87%89%20%E6%B4%97%20%E7%AD%86%E6%B4%97%20%E6%94%AF%E9%87%98%E7%87%92%20%E9%96%8B%E7%89%87%20%E7%93%B7%E5%99%A8"
    },
    "origPriceUSD": 280,
    "origPriceGBP": 220,
    "priceEUR": 130,
    "origPriceEUR": 260,
    "discountPercent": 50
  },
  {
    "id": 3,
    "name": "Carved Lotus Petal Celadon Tea Bowl",
    "category": "teaware",
    "catLabel": "Longquan Kiln",
    "tag": "Song Teaware",
    "priceUSD": 82,
    "priceGBP": 65,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p3.jpg",
    "desc": "Delicate relief-carved lotus exterior; silky jade surface ideal for loose-leaf Gongfu tea.",
    "taobao": {
      "keyword": "龍泉青瓷 刻花 蓮瓣碗 斗笠盞 茶盞 功夫茶具",
      "cost_rmb": "¥65 - ¥140",
      "desc": "龍泉窯刻花蓮瓣碗、梅子青/粉青斗笠茶盞",
      "search_url": "https://s.taobao.com/search?q=%E9%BE%8D%E6%B3%89%E9%9D%92%E7%93%B7%20%E5%88%BB%E8%8A%B1%20%E8%93%AE%E7%93%A3%E7%A2%97%20%E6%96%97%E7%AC%A0%E7%9B%9E%20%E8%8C%B6%E7%9B%9E%20%E5%8A%9F%E5%A4%AB%E8%8C%B6%E5%85%B7"
    },
    "origPriceUSD": 165,
    "origPriceGBP": 130,
    "priceEUR": 76,
    "origPriceEUR": 152,
    "discountPercent": 50
  },
  {
    "id": 4,
    "name": "Southern Song Celadon Wine Ewer",
    "category": "vases",
    "catLabel": "Southern Song",
    "tag": "Master Kiln",
    "priceUSD": 195,
    "priceGBP": 154,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p4.jpg",
    "desc": "Curved handle and elegant spout with subtle crackle lines, historically used for warming fine rice wine.",
    "taobao": {
      "keyword": "宋代 龍泉青瓷 執壺 溫酒壺 水注 茶道擺件",
      "cost_rmb": "¥180 - ¥350",
      "desc": "南宋龍泉青瓷執壺、瓜棱溫酒壺執柄水注",
      "search_url": "https://s.taobao.com/search?q=%E5%AE%8B%E4%BB%A3%20%E9%BE%8D%E6%B3%89%E9%9D%92%E7%93%B7%20%E5%9F%B7%E5%A3%BA%20%E6%BA%AB%E9%85%92%E5%A3%BA%20%E6%B0%B4%E6%B3%A8%20%E8%8C%B6%E9%81%93%E6%93%BA%E4%BB%B6"
    },
    "origPriceUSD": 390,
    "origPriceGBP": 308,
    "priceEUR": 180,
    "origPriceEUR": 360,
    "discountPercent": 50
  },
  {
    "id": 5,
    "name": "Imperial Guan-Kiln Shallow Basin",
    "category": "plates",
    "catLabel": "Guan Kiln Tribute",
    "tag": "Palace Reserve",
    "priceUSD": 170,
    "priceGBP": 134,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p5.jpg",
    "desc": "Dark iron foot rim with iconic layered glaze and 'gold thread and iron wire' crackle lines.",
    "taobao": {
      "keyword": "宋代 官窯 淺盤 葵口洗 鐵足紫口 冰裂開片 盤",
      "cost_rmb": "¥150 - ¥280",
      "desc": "宋代官窯葵口淺盤、紫口鐵足冰裂紋水盤果洗",
      "search_url": "https://s.taobao.com/search?q=%E5%AE%8B%E4%BB%A3%20%E5%AE%98%E7%AA%AF%20%E6%B7%BA%E7%9B%A4%20%E8%91%B5%E5%8F%A3%E6%B4%97%20%E9%90%B5%E8%B6%B3%E7%B4%AB%E5%8F%A3%20%E5%86%B0%E8%A3%82%E9%96%8B%E7%89%87%20%E7%9B%A4"
    },
    "origPriceUSD": 340,
    "origPriceGBP": 268,
    "priceEUR": 158,
    "origPriceEUR": 316,
    "discountPercent": 50
  },
  {
    "id": 6,
    "name": "Yaozhou Olive Celadon Incised Saucer",
    "category": "plates",
    "catLabel": "Yaozhou Northern Celadon",
    "tag": "Hand Incised",
    "priceUSD": 92,
    "priceGBP": 73,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p6.jpg",
    "desc": "Crisp intaglio carving under an olive-green glaze typical of northern Song Dynasty craftsmanship.",
    "taobao": {
      "keyword": "耀州窯 橄欖綠 刻花 纏枝紋 碟 瓷盤 仿古茶盤",
      "cost_rmb": "¥85 - ¥180",
      "desc": "耀州窯橄欖綠刻花盤、纏枝牡丹青瓷小碟",
      "search_url": "https://s.taobao.com/search?q=%E8%80%80%E5%B7%9E%E7%AA%AF%20%E6%A9%84%E6%AC%96%E7%B6%A0%20%E5%88%BB%E8%8A%B1%20%E7%BA%8F%E6%9E%9D%E7%B4%8B%20%E7%A2%9F%20%E7%93%B7%E7%9B%A4%20%E4%BB%BF%E5%8F%A4%E8%8C%B6%E7%9B%A4"
    },
    "origPriceUSD": 185,
    "origPriceGBP": 146,
    "priceEUR": 85,
    "origPriceEUR": 170,
    "discountPercent": 50
  },
  {
    "id": 7,
    "name": "Relief Imperial Dragon Celadon Plate",
    "category": "plates",
    "catLabel": "Longquan Imperial",
    "tag": "Dragon Seal",
    "priceUSD": 148,
    "priceGBP": 116,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p7.jpg",
    "desc": "Molded dragon chasing pearl in center medallion under thick unctuous jade glaze.",
    "taobao": {
      "keyword": "龍泉窯 貼花 雙魚龍紋 盤 青瓷大盤 仿古擺件",
      "cost_rmb": "¥140 - ¥260",
      "desc": "龍泉青瓷雙魚龍紋折沿盤、浮雕貼花大果盤",
      "search_url": "https://s.taobao.com/search?q=%E9%BE%8D%E6%B3%89%E7%AA%AF%20%E8%B2%BC%E8%8A%B1%20%E9%9B%99%E9%AD%9A%E9%BE%8D%E7%B4%8B%20%E7%9B%A4%20%E9%9D%92%E7%93%B7%E5%A4%A7%E7%9B%A4%20%E4%BB%BF%E5%8F%A4%E6%93%BA%E4%BB%B6"
    },
    "origPriceUSD": 295,
    "origPriceGBP": 232,
    "priceEUR": 136,
    "origPriceEUR": 272,
    "discountPercent": 50
  },
  {
    "id": 8,
    "name": "Northern Celadon Deep Conical Tea Bowl",
    "category": "teaware",
    "catLabel": "Yaozhou Kiln",
    "tag": "Connoisseur",
    "priceUSD": 78,
    "priceGBP": 61,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p8.jpg",
    "desc": "Flaring rim and conical foot designed for Song tea whisking ritual; natural reduction jade glaze.",
    "taobao": {
      "keyword": "北宋 耀州窯 龍泉 斗笠茶碗 刻花盞 功夫茶杯",
      "cost_rmb": "¥55 - ¥120",
      "desc": "宋代斗笠盞茶碗、暗刻花紋主人單杯品茗杯",
      "search_url": "https://s.taobao.com/search?q=%E5%8C%97%E5%AE%8B%20%E8%80%80%E5%B7%9E%E7%AA%AF%20%E9%BE%8D%E6%B3%89%20%E6%96%97%E7%AC%A0%E8%8C%B6%E7%A2%97%20%E5%88%BB%E8%8A%B1%E7%9B%9E%20%E5%8A%9F%E5%A4%AB%E8%8C%B6%E6%9D%AF"
    },
    "origPriceUSD": 155,
    "origPriceGBP": 122,
    "priceEUR": 72,
    "origPriceEUR": 144,
    "discountPercent": 50
  },
  {
    "id": 9,
    "name": "Amphora Dragon-Handle Celadon Vase",
    "category": "vases",
    "catLabel": "Early Celestial Celadon",
    "tag": "Ceremonial",
    "priceUSD": 230,
    "priceGBP": 181,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p9.jpg",
    "desc": "Double dragon handles biting the rim, capturing the transitional grand ceremonial pottery art.",
    "taobao": {
      "keyword": "唐宋 雙龍耳瓶 龍泉青瓷 傳瓶 雙龍尊 仿古擺件",
      "cost_rmb": "¥220 - ¥420",
      "desc": "唐宋雙龍耳傳瓶、青瓷貼塑雙龍尊大花器",
      "search_url": "https://s.taobao.com/search?q=%E5%94%90%E5%AE%8B%20%E9%9B%99%E9%BE%8D%E8%80%B3%E7%93%B6%20%E9%BE%8D%E6%B3%89%E9%9D%92%E7%93%B7%20%E5%82%B3%E7%93%B6%20%E9%9B%99%E9%BE%8D%E5%B0%8A%20%E4%BB%BF%E5%8F%A4%E6%93%BA%E4%BB%B6"
    },
    "origPriceUSD": 460,
    "origPriceGBP": 362,
    "priceEUR": 212,
    "origPriceEUR": 425,
    "discountPercent": 50
  },
  {
    "id": 10,
    "name": "Celadon Ewer with Lion-Shaped Finial",
    "category": "vases",
    "catLabel": "Northern Kiln",
    "tag": "Sculptural",
    "priceUSD": 190,
    "priceGBP": 150,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p10.jpg",
    "desc": "Hand-sculpted mythological guardian lion crowning the lid, finished in a smooth olive-jade tone.",
    "taobao": {
      "keyword": "宋代 影青 龍泉 獅鈕執壺 帶蓋酒壺 溫酒具 水注",
      "cost_rmb": "¥190 - ¥360",
      "desc": "宋代青瓷獅鈕蓋執壺、仿古茶酒注子擺件",
      "search_url": "https://s.taobao.com/search?q=%E5%AE%8B%E4%BB%A3%20%E5%BD%B1%E9%9D%92%20%E9%BE%8D%E6%B3%89%20%E7%8D%85%E9%88%95%E5%9F%B7%E5%A3%BA%20%E5%B8%B6%E8%93%8B%E9%85%92%E5%A3%BA%20%E6%BA%AB%E9%85%92%E5%85%B7%20%E6%B0%B4%E6%B3%A8"
    },
    "origPriceUSD": 380,
    "origPriceGBP": 300,
    "priceEUR": 175,
    "origPriceEUR": 350,
    "discountPercent": 50
  },
  {
    "id": 11,
    "name": "Incised Scroll Floral Celadon Dish",
    "category": "plates",
    "catLabel": "Southern Kiln",
    "tag": "Floral Motif",
    "priceUSD": 98,
    "priceGBP": 77,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p11.jpg",
    "desc": "Fluid freehand carved peony and scrollwork beneath a translucent sea-foam green glaze.",
    "taobao": {
      "keyword": "宋代 龍泉窯 刻花 纏枝蓮紋 盤子 復古果盤 茶點盤",
      "cost_rmb": "¥75 - ¥150",
      "desc": "宋式龍泉刻花纏枝花口盤、茶點碟仿古盤",
      "search_url": "https://s.taobao.com/search?q=%E5%AE%8B%E4%BB%A3%20%E9%BE%8D%E6%B3%89%E7%AA%AF%20%E5%88%BB%E8%8A%B1%20%E7%BA%8F%E6%9E%9D%E8%93%AE%E7%B4%8B%20%E7%9B%A4%E5%AD%90%20%E5%BE%A9%E5%8F%A4%E6%9E%9C%E7%9B%A4%20%E8%8C%B6%E9%BB%9E%E7%9B%A4"
    },
    "origPriceUSD": 195,
    "origPriceGBP": 154,
    "priceEUR": 90,
    "origPriceEUR": 180,
    "discountPercent": 50
  },
  {
    "id": 12,
    "name": "Spouted Celadon Ritual Teaware Ewer",
    "category": "teaware",
    "catLabel": "Longquan Kiln",
    "tag": "Tea Ceremony",
    "priceUSD": 122,
    "priceGBP": 96,
    "image": "https://cdn.jsdelivr.net/gh/hotak1/songceladon@main/images/p12.jpg",
    "desc": "Balanced ergonomic spout for fair-cup tea serving, showing soft jade luster throughout.",
    "taobao": {
      "keyword": "宋代 執壺 公道杯 龍泉青瓷 倒流壺 分茶器",
      "cost_rmb": "¥95 - ¥190",
      "desc": "宋式龍泉青瓷出水執壺、茶道公道杯溫酒小水注",
      "search_url": "https://s.taobao.com/search?q=%E5%AE%8B%E4%BB%A3%20%E5%9F%B7%E5%A3%BA%20%E5%85%AC%E9%81%93%E6%9D%AF%20%E9%BE%8D%E6%B3%89%E9%9D%92%E7%93%B7%20%E5%80%92%E6%B5%81%E5%A3%BA%20%E5%88%86%E8%8C%B6%E5%99%A8"
    },
    "origPriceUSD": 245,
    "origPriceGBP": 192,
    "priceEUR": 112,
    "origPriceEUR": 225,
    "discountPercent": 50
  }
];

let cart = [];
let currentCurrency = 'USD'; // 'USD' or 'GBP'

// Format Price
function formatPrice(usd, gbp, eur) {
  if (currentCurrency === 'GBP') {
    return '£' + (gbp !== undefined ? Number(gbp).toFixed(2) : (Number(usd) * 0.78).toFixed(2));
  }
  if (currentCurrency === 'EUR') {
    return '€' + (eur !== undefined ? Number(eur).toFixed(2) : (Number(usd) * 0.92).toFixed(2));
  }
  return '$' + Number(usd).toFixed(2);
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
      <span class="badge-discount">50% OFF</span>
      <img src="${item.image}" alt="${item.name}" class="product-thumb" loading="lazy">
      <div class="product-content">
        <div class="product-meta">
          <span class="product-cat">${item.catLabel}</span>
          <span class="product-tag">${item.tag}</span>
        </div>
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.desc}</p>
        <div class="product-footer">
          <div class="product-price-box">
            ${item.origPriceUSD ? `<span class="price-del">${formatPrice(item.origPriceUSD, item.origPriceGBP, item.origPriceEUR)}</span>` : ''}
            <span class="price-current">${formatPrice(item.priceUSD, item.priceGBP, item.priceEUR)}</span>
          </div>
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
  let totalEUR = 0;

  itemsContainer.innerHTML = cart.map(item => {
    const itemTotalUSD = item.priceUSD * item.qty;
    const itemTotalGBP = (item.priceGBP || item.priceUSD * 0.78) * item.qty;
    const itemTotalEUR = (item.priceEUR || item.priceUSD * 0.92) * item.qty;
    totalUSD += itemTotalUSD;
    totalGBP += itemTotalGBP;
    totalEUR += itemTotalEUR;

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

  if (subtotalEl) subtotalEl.textContent = formatPrice(totalUSD, totalGBP, totalEUR);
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
        heroPrice.innerHTML = `<del class="price-del">${formatPrice(420, 330, 390)}</del> <span class="price-current">${formatPrice(210, 165, 195)}</span>`;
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
