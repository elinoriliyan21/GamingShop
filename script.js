const products = [
  {
    id: 1,
    name: "Aurora Blade",
    description: "Легендарен меч със светлинен ефект.",
    price: 420,
    rarity: "legendary",
    isLimited: true,
    customSkin: false,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23fbbf24'/%3E%3Cstop offset='100%25' stop-color='%23ec4899'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='240' height='240' rx='32' fill='%2310213b'/%3E%3Cpath d='M120 24L104 72L52 84L78 120L64 172L120 152L176 172L162 120L188 84L136 72Z' fill='url(%23g)' stroke='%23fff' stroke-width='6'/%3E%3Cpath d='M120 152V216' stroke='%23fff' stroke-width='10' stroke-linecap='round'/%3E%3Cpath d='M100 185H140' stroke='%23fff' stroke-width='10' stroke-linecap='round'/%3E%3C/svg%3E"
  },
  {
    id: 2,
    name: "Phantom Skin",
    description: "Епичен скин за автоматично оръжие.",
    price: 310,
    rarity: "epic",
    isLimited: false,
    customSkin: true,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%235d4ee0'/%3E%3Cstop offset='1' stop-color='%23618bfb'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='240' height='240' rx='32' fill='%2310182a'/%3E%3Crect x='36' y='60' width='168' height='82' rx='18' fill='url(%23g)'/%3E%3Crect x='72' y='42' width='96' height='32' rx='12' fill='%231a2336'/%3E%3Crect x='60' y='148' width='120' height='40' rx='14' fill='%231a2336'/%3E%3Crect x='66' y='58' width='44' height='12' rx='6' fill='%23fff' opacity='0.7'/%3E%3Crect x='130' y='58' width='50' height='10' rx='5' fill='%23fff' opacity='0.55'/%3E%3C/svg%3E"
  },
  {
    id: 3,
    name: "Storm Grenade",
    description: "Редък гранатомет с енергийни искри.",
    price: 250,
    rarity: "rare",
    isLimited: false,
    customSkin: false,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cdefs%3E%3CradialGradient id='g' cx='50%25' cy='50%25' r='50%25'%3E%3Cstop offset='0%25' stop-color='%236da5f8'/%3E%3Cstop offset='100%25' stop-color='%232c3b67'/%3E%3C/ radialGradient%3E%3C/defs%3E%3Crect width='240' height='240' rx='32' fill='%230e1326'/%3E%3Ccircle cx='120' cy='118' r='58' fill='url(%23g)' stroke='%23fff' stroke-width='8'/%3E%3Cpath d='M120 54V86' stroke='%23fff' stroke-width='10' stroke-linecap='round'/%3E%3Cpath d='M90 80L114 98L148 74' stroke='%23fff' stroke-width='10' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"
  },
  {
    id: 4,
    name: "Common Armor",
    description: "Обикновена броня за начални битки.",
    price: 160,
    rarity: "common",
    isLimited: false,
    customSkin: false,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Crect width='240' height='240' rx='32' fill='%230f172a'/%3E%3Cpath d='M84 62H156L144 124L120 154L96 124L84 62Z' fill='%23556f96' stroke='%23fff' stroke-width='8'/%3E%3Cpath d='M104 88H136' stroke='%23fff' stroke-width='8' stroke-linecap='round'/%3E%3Cpath d='M106 110H134' stroke='%23fff' stroke-width='8' stroke-linecap='round'/%3E%3C/svg%3E"
  },
  {
    id: 5,
    name: "Holo Drone",
    description: "Епичен дрон, който проектира неонови икони.",
    price: 280,
    rarity: "epic",
    isLimited: false,
    customSkin: true,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%236b7280'/%3E%3Cstop offset='1' stop-color='%234f46e5'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='240' height='240' rx='32' fill='%2310142c'/%3E%3Cpath d='M120 58C95 58 78 80 78 106C78 132 94 153 120 153C146 153 162 131 162 105C162 79 145 57 120 57Z' fill='url(%23g)' stroke='%23fff' stroke-width='6'/%3E%3Ccircle cx='120' cy='108' r='18' fill='%23f8fafc'/%3E%3Ccircle cx='120' cy='108' r='8' fill='%234b5563'/%3E%3Cpath d='M80 110L56 138' stroke='%23e0e7ff' stroke-width='8' stroke-linecap='round'/%3E%3Cpath d='M160 110L184 138' stroke='%23e0e7ff' stroke-width='8' stroke-linecap='round'/%3E%3C/svg%3E"
  },
  {
    id: 6,
    name: "Custom Tiger Skin",
    description: "Уникален skin с тигрова текстура и неонови детайли.",
    price: 340,
    rarity: "rare",
    isLimited: true,
    customSkin: true,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23facc15'/%3E%3Cstop offset='1' stop-color='%23f97316'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='240' height='240' rx='32' fill='%23101c34'/%3E%3Cpath d='M60 150C70 110 90 90 118 84C146 78 174 96 182 140C156 142 136 132 118 122C100 112 84 116 60 150Z' fill='url(%23g)' stroke='%23fff' stroke-width='8'/%3E%3C/svg%3E"
  }
];

const initialState = {
  coins: 1000,
  inventory: {},
  cart: {}
};

const state = JSON.parse(JSON.stringify(initialState));

const coinsValue = document.getElementById("coinsValue");
const inventoryList = document.getElementById("inventoryList");
const productsGrid = document.getElementById("productsGrid");
const productCardTemplate = document.getElementById("productCardTemplate");
const searchInput = document.getElementById("searchInput");
const cartList = document.getElementById("cartList");
const cartTotalValue = document.getElementById("cartTotal");
const cartItemCount = document.getElementById("cartItemCount");
const checkoutButton = document.getElementById("checkoutButton");
const clearCartButton = document.getElementById("clearCartButton");
const shopAnnouncement = document.getElementById("shopAnnouncement");
const saleBanner = document.getElementById("saleBanner");

const shopMessages = [
  "Един лимитиран предмет излиза днес!",
  "Комбо оферта: вземи skin + екстра инвентар.",
  "Редки предмети с намаление за ограничено време.",
  "Новите custom skins са тук – разгледай ги!"
];

function formatRarity(rarity) {
  return rarity.charAt(0).toUpperCase() + rarity.slice(1);
}

function getSalePrice(product) {
  if (!product.discount) return product.price;
  return Math.round(product.price * (1 - product.discount / 100));
}

function renderStatus() {
  coinsValue.textContent = state.coins;
  const entries = Object.entries(state.inventory);
  if (entries.length === 0) {
    inventoryList.textContent = "Празен";
  } else {
    inventoryList.innerHTML = entries
      .map(([name, count]) => `<span>${name} x${count}</span>`)
      .join("");
  }
}

function calculateCartTotals() {
  const entries = Object.entries(state.cart);
  let total = 0;
  let itemCount = 0;
  entries.forEach(([productId, quantity]) => {
    const product = products.find((item) => item.id === Number(productId));
    if (product) {
      total += getSalePrice(product) * quantity;
      itemCount += quantity;
    }
  });
  return { total, itemCount };
}

function updateCartSummary() {
  const { total, itemCount } = calculateCartTotals();
  cartTotalValue.textContent = `${total} coins`;
  cartItemCount.textContent = `${itemCount} елемента`;
  checkoutButton.disabled = itemCount === 0 || state.coins < total;
  if (itemCount > 0 && state.coins < total) {
    checkoutButton.textContent = "Недостатъчно монети";
  } else {
    checkoutButton.textContent = "Fake Check Out";
  }
}

function renderCart() {
  const entries = Object.entries(state.cart);
  if (entries.length === 0) {
    cartList.textContent = "Празна количка";
    updateCartSummary();
    return;
  }
  cartList.innerHTML = entries
    .map(([productId, quantity]) => {
      const product = products.find((item) => item.id === Number(productId));
      const price = getSalePrice(product);
      return `
        <div class="cart-item">
          <span>${product.name} x${quantity}</span>
          <span>${price * quantity} coins</span>
        </div>
      `;
    })
    .join("");
  updateCartSummary();
}

function updateProductButtons() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const price = Number(card.dataset.price);
    const button = card.querySelector(".buy-button");
    button.disabled = state.coins < price;
  });
}

function addToInventory(product, quantity) {
  const currentCount = state.inventory[product.name] || 0;
  state.inventory[product.name] = currentCount + quantity;
}

function addToCart(product) {
  const currentAmount = state.cart[product.id] || 0;
  state.cart[product.id] = currentAmount + 1;
  renderCart();
}

function checkoutCart() {
  const { total, itemCount } = calculateCartTotals();
  if (itemCount === 0) {
    alert("Количката е празна.");
    return;
  }
  if (state.coins < total) {
    alert("Нямате достатъчно монети, за да завършите checkout.");
    return;
  }
  state.coins -= total;
  Object.entries(state.cart).forEach(([productId, quantity]) => {
    const product = products.find((item) => item.id === Number(productId));
    if (product) addToInventory(product, quantity);
  });
  state.cart = {};
  renderStatus();
  renderCart();
  updateProductButtons();
  alert(`Чек аут успешен! Изхарчихте ${total} монети.`);
}

function clearCart() {
  state.cart = {};
  renderCart();
}

function renderProductCard(product) {
  const card = productCardTemplate.content.firstElementChild.cloneNode(true);
  card.dataset.price = getSalePrice(product);
  card.querySelector("img").src = product.image;
  card.querySelector("img").alt = product.name;
  card.querySelector(".product-name").textContent = product.name;
  card.querySelector(".product-description").textContent = product.description;

  const priceEl = card.querySelector(".price");
  priceEl.textContent = `${getSalePrice(product)} coins`;
  const originalPriceEl = card.querySelector(".original-price");
  if (product.discount) {
    originalPriceEl.textContent = `${product.price} coins`;
  } else {
    originalPriceEl.textContent = "";
  }

  const badge = card.querySelector(".rarity-badge");
  badge.textContent = formatRarity(product.rarity);
  badge.classList.add(`rarity-${product.rarity}`);

  const saleBadge = card.querySelector(".sale-badge");
  saleBadge.style.display = product.discount ? "inline-flex" : "none";

  const limitedBadge = card.querySelector(".limited-badge");
  limitedBadge.style.display = product.isLimited ? "inline-flex" : "none";

  if (product.customSkin) {
    card.classList.add("custom-skin-card");
  }

  const button = card.querySelector(".buy-button");
  button.addEventListener("click", () => addToCart(product));
  return card;
}

function renderProducts(list) {
  productsGrid.innerHTML = "";
  if (list.length === 0) {
    productsGrid.innerHTML = "<p class='empty-message'>Няма намерени продукти.</p>";
    return;
  }
  list.forEach((product) => productsGrid.appendChild(renderProductCard(product)));
  updateProductButtons();
}

function filterProducts(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    renderProducts(products);
    return;
  }
  const filtered = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized) ||
      product.rarity.toLowerCase().includes(normalized) ||
      (product.customSkin && "skin".includes(normalized))
    );
  });
  renderProducts(filtered);
}

function applyRandomShopEvents() {
  const shuffled = [...products].sort(() => Math.random() - 0.5);
  const discountItems = shuffled.slice(0, 2);
  discountItems.forEach((product, index) => {
    product.discount = index === 0 ? 20 : 15;
  });
  const limitedProduct = shuffled.find((product) => !product.isLimited) || products[0];
  limitedProduct.isLimited = true;
  const message = shopMessages[Math.floor(Math.random() * shopMessages.length)];
  shopAnnouncement.textContent = message;
  saleBanner.textContent = `Специална оферта: ${discountItems[0].name} ${discountItems[0].discount}% off и ${discountItems[1].name} ${discountItems[1].discount}% off!`;
}

function initializeShop() {
  applyRandomShopEvents();
  renderProducts(products);
  renderStatus();
  renderCart();
}

searchInput.addEventListener("input", (event) => filterProducts(event.target.value));
checkoutButton.addEventListener("click", checkoutCart);
clearCartButton.addEventListener("click", clearCart);

window.addEventListener("DOMContentLoaded", initializeShop);
