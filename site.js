const products = [
  {
    id: "shut-the-box-assembled", name: "Shut-the-Box", category: "ready", label: "Ready to play",
    price: "$18", image: "assets/products/shut-the-box-assembled.jpg",
    alt: "Wooden Shut-the-Box game with dice and numbered switches",
    teaser: "A pocket-size wooden take on the classic dice game.",
    description: "A compact wooden version of the classic dice game, built for a quick solo round or a table of friends.",
    downloads: [["Play instructions", "assets/instructions/shut-the-box-play.pdf"]],
    shop: "https://mjeted-6q.myshopify.com/products/shut-the-box-assembled"
  },
  {
    id: "yo-ho-ships", name: "Yo-Ho Ships in the Night", category: "ready", label: "Ready to play",
    price: "$36 / two", image: "assets/products/yo-ho-ships.jpg",
    alt: "Wooden Yo-Ho Ships in the Night game boards",
    teaser: "Move, listen, and outsmart the other ship.",
    description: "A two-game set built around one ship per player. Move, shoot, and listen to track your opponent while keeping your own position hidden.",
    downloads: [["Play instructions", "assets/instructions/yo-ho-play.pdf"], ["Display-size instructions", "assets/instructions/yo-ho-display-play.pdf"]],
    shop: "https://mjeted-6q.myshopify.com/products/yo-ho-ships-in-the-night%C2%A9-2x"
  },
  {
    id: "crevasse", name: "Crevasse", category: "ready", label: "Ready to play",
    price: "$18", image: "assets/products/crevasse.jpg",
    alt: "Wooden Crevasse climbing game",
    teaser: "A one-player race to climb out of the ice.",
    description: "A solo skill game about climbing out of a crevasse. Flick the lever, count your turn, and choose the next move up.",
    downloads: [["Play instructions", "assets/instructions/crevasse-play.pdf"]],
    shop: "https://mjeted-6q.myshopify.com/cart/46599724826791:1?channel=buy_button"
  },
  {
    id: "fundensity-four", name: "Fundensity-Four", category: "ready", label: "Ready to play",
    price: "$72", image: "assets/products/fundensity-four.jpg",
    alt: "Wooden Fundensity-Four display cabinet containing four games",
    teaser: "A wooden cabinet that brings four games together.",
    description: "The Shut-the-Box edition starts with one game in the cabinet. Choose the remaining games to make a collection for your table.",
    downloads: [],
    shop: "https://mjeted-6q.myshopify.com/products/fundensity-four%C2%A9-loaded-cabinet"
  },
  {
    id: "fort-or-fodder-cards", name: "Fort-or-Fodder", category: "cards", label: "Card deck",
    price: "$12", image: "assets/products/fort-or-fodder-cards.jpg",
    alt: "Fort-or-Fodder card game deck",
    teaser: "Defend your forts in a fast strategy card game.",
    description: "Attack with groups of cards, defend with a single card, and decide where to spend your troops. The deck also works as standard playing cards.",
    downloads: [["Play instructions", "assets/instructions/fort-or-fodder-play.pdf"]],
    shop: "https://mjeted-6q.myshopify.com/products/fort-or-fodder%C2%A9-card-game-deck"
  },
  {
    id: "mine-ore-mine-cards", name: "Mine-ore-Mine", category: "cards", label: "Card deck",
    price: "$12", image: "assets/products/mine-ore-mine-cards.jpg",
    alt: "Mine-ore-Mine card game deck",
    teaser: "Connect paths, claim gems, and make pairs.",
    description: "A mine-themed strategy game. Move cards to connect routes, collect gems, and use the Shovel and Pick-Ax to change the board.",
    downloads: [["Play instructions", "assets/instructions/mine-ore-mine-play.pdf"]],
    shop: "https://mjeted-6q.myshopify.com/products/mine-ore-mine%C2%A9-card-game"
  },
  {
    id: "shut-the-box-kit", name: "Shut-the-Box Kit", category: "kits", label: "Build it yourself",
    price: "$16", image: "assets/products/shut-the-box-kit.jpg",
    alt: "Wooden Shut-the-Box kit parts",
    teaser: "Build a pocket-size dice game, then play it.",
    description: "Make the wooden case, switches, and dice holder yourself before playing this compact classic.",
    downloads: [["Play instructions", "assets/instructions/shut-the-box-play.pdf"], ["Build instructions", "assets/instructions/shut-the-box-build.pdf"]],
    shop: "https://mjeted-6q.myshopify.com/products/shut-the-box-wood-kit"
  },
  {
    id: "fort-or-fodder-kit", name: "Fort-or-Fodder Kit", category: "kits", label: "Build it yourself",
    price: "$18", image: "assets/products/fort-or-fodder-kit.jpg",
    alt: "Fort-or-Fodder wooden kit",
    teaser: "Build the wooden home for the strategy card game.",
    description: "A build-it-yourself kit paired with the Fort-or-Fodder card game.",
    downloads: [["Play instructions", "assets/instructions/fort-or-fodder-play.pdf"], ["Build instructions", "assets/instructions/fort-or-fodder-build.pdf"]],
    shop: null
  },
  {
    id: "mine-ore-mine-kit", name: "Mine-ore-Mine Kit", category: "kits", label: "Build it yourself",
    price: "$18", image: "assets/products/mine-ore-mine-kit.jpg",
    alt: "Mine-ore-Mine wooden kit",
    teaser: "Build a place for the cards, then hunt for gems.",
    description: "A build-it-yourself kit with the Mine-ore-Mine card game.",
    downloads: [["Play instructions", "assets/instructions/mine-ore-mine-play.pdf"], ["Build instructions", "assets/instructions/mine-ore-mine-build.pdf"]],
    shop: null
  }
];

const grid = document.querySelector("#product-grid");
const widget = document.querySelector(".filter-widget");
const widgetHeader = document.querySelector(".filter-widget-header");
const focusView = document.querySelector("#product-focus");
const backButton = document.querySelector("#focus-back");
const gameTypeSelect = document.querySelector("#game-type-select");
const categoryNames = { ready: "Pre-Assembled", kits: "DIY Kit", cards: "Card Game" };
const shopifyProductIds = {
  "shut-the-box-assembled": "8462965309607",
  "yo-ho-ships": "8462965375143",
  crevasse: "8473836224679",
  "fundensity-four": "8462965735591",
  "fort-or-fodder-cards": "8462965801127",
  "mine-ore-mine-cards": "8462965964967",
  "shut-the-box-kit": "8462968193191",
  "fort-or-fodder-kit": "8475088945319",
  "mine-ore-mine-kit": "8475091894439"
};
const shopifyPriceLabels = {
  "shut-the-box-assembled": "Assembled - $18.00 US",
  "yo-ho-ships": "Assembled - $36.00 US",
  crevasse: "Assembled - $18.00",
  "fundensity-four": "Assembled - $72.00 US",
  "fort-or-fodder-cards": "One Deck - $12.00 US",
  "mine-ore-mine-cards": "One Deck - $12.00",
  "shut-the-box-kit": "Kit - $16.00 US",
  "fort-or-fodder-kit": "Kit w/Cards - $18.00 US",
  "mine-ore-mine-kit": "Kit w/Cards - $18.00 US"
};
let shopifyUiPromise = null;
const galleriesPromise = fetch("assets/product-galleries.json")
  .then(response => {
    if (!response.ok) throw new Error("Product galleries could not load");
    return response.json();
  })
  .catch(() => ({}));
let selectedCard = null;
let currentProductId = null;
const onlineGameIds = new Set(["mine-ore-mine-cards", "mine-ore-mine-kit"]);

function makeCard(product) {
  const card = document.createElement("button");
  card.className = "product-card";
  card.type = "button";
  card.setAttribute("aria-label", `View ${product.name}, ${categoryNames[product.category]}, ${product.price}`);
  card.addEventListener("click", () => openProduct(product, card));

  const photo = document.createElement("span");
  photo.className = "product-photo";
  const img = document.createElement("img");
  img.src = product.image;
  img.alt = "";
  img.loading = "lazy";
  photo.append(img);
  if (onlineGameIds.has(product.id)) {
    const onlineOverlay = document.createElement("span");
    onlineOverlay.className = "product-online-overlay";
    onlineOverlay.textContent = "Now online ↗";
    photo.append(onlineOverlay);
  }

  const plaque = document.createElement("span");
  plaque.className = "product-plaque";
  const title = document.createElement("strong");
  title.className = "product-name";
  title.textContent = product.name;
  const meta = document.createElement("span");
  meta.className = "product-meta";
  meta.textContent = `${categoryNames[product.category]} · ${product.price}`;
  plaque.append(title, meta);
  card.append(photo, plaque);
  return card;
}

function renderProducts(filter) {
  const selected = filter === "all" ? products : products.filter(product => product.category === filter);
  grid.replaceChildren(...selected.map(makeCard));
  document.querySelector("#result-count").textContent = `${selected.length} ${selected.length === 1 ? "game" : "games"} shown`;
  gameTypeSelect.value = filter;
}

let galleryCycleTimer = null;
function renderGallery(product, paths) {
  clearTimeout(galleryCycleTimer);
  galleryCycleTimer = null;
  const thumbnails = document.querySelector("#focus-thumbnails");
  const selectPhoto = index => {
    crossfadeToPhoto(paths[index], `${product.alt}, photo ${index + 1} of ${paths.length}`);
    thumbnails.querySelectorAll("button").forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
    const selectedThumbnail = thumbnails.children[index];
    const listBounds = thumbnails.getBoundingClientRect();
    const thumbnailBounds = selectedThumbnail.getBoundingClientRect();
    thumbnails.scrollBy({
      left: thumbnailBounds.left - listBounds.left - (listBounds.width - thumbnailBounds.width) / 2,
      top: thumbnailBounds.top - listBounds.top - (listBounds.height - thumbnailBounds.height) / 2,
      behavior: "smooth"
    });
    clearTimeout(galleryCycleTimer);
    if (paths.length > 1) {
      galleryCycleTimer = setTimeout(() => selectPhoto((index + 1) % paths.length), 18_000);
    }
  };
  thumbnails.replaceChildren(...paths.map((path, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "focus-thumbnail";
    button.setAttribute("aria-label", `Show photo ${index + 1} of ${paths.length} for ${product.name}`);
    button.setAttribute("aria-pressed", String(index === 0));
    const preview = document.createElement("img");
    preview.src = path;
    preview.alt = "";
    preview.loading = "lazy";
    button.append(preview);
    button.addEventListener("click", () => selectPhoto(index));
    return button;
  }));
  selectPhoto(0);
}

function getShopifyUi() {
  if (!shopifyUiPromise) {
    shopifyUiPromise = new Promise((resolve, reject) => {
      if (window.ShopifyBuy?.UI) return resolve(window.ShopifyBuy);
      const script = document.createElement("script");
      script.src = "https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js";
      script.async = true;
      script.onload = () => resolve(window.ShopifyBuy);
      script.onerror = () => reject(new Error("Shopify Buy Button could not load"));
      document.head.append(script);
    }).then(ShopifyBuy => {
      const client = ShopifyBuy.buildClient({
        domain: "mjeted-6q.myshopify.com",
        storefrontAccessToken: "c01ecfa0d17b4a1a4bb44bc385b35732"
      });
      return ShopifyBuy.UI.onReady(client);
    }).catch(error => {
      shopifyUiPromise = null;
      throw error;
    });
  }
  return shopifyUiPromise;
}

async function renderShopifyButton(product) {
  const container = document.querySelector("#focus-shopify-button");
  const host = document.createElement("div");
  container.replaceChildren(host);
  try {
    const ui = await getShopifyUi();
    if (currentProductId !== product.id || !host.isConnected) return;
    await ui.createComponent("product", {
      id: shopifyProductIds[product.id],
      node: host,
      moneyFormat: "%24%7B%7Bamount%7D%7D",
      options: {
        product: {
          contents: { img: false, title: false, price: false, description: false },
          text: { button: "Add to cart" },
          styles: {
            product: { "max-width": "100%", "margin": "0" },
            button: { "font-family": "PT Sans, sans-serif", "border-radius": "10px" }
          },
          googleFonts: ["PT Sans"]
        },
        cart: { text: { total: "Subtotal", button: "Checkout" } }
      }
    });
    if (currentProductId === product.id && host.isConnected) {
      document.querySelector("#focus-shop").hidden = true;
    }
  } catch {
    if (host.isConnected) container.replaceChildren();
  }
}

function openProduct(product, card) {
  selectedCard = card;
  currentProductId = product.id;
  renderGallery(product, [product.image]);
  galleriesPromise.then(galleries => {
    if (currentProductId === product.id && !focusView.hidden && galleries[product.id]?.length) {
      renderGallery(product, galleries[product.id]);
    }
  });
  document.querySelector("#focus-category").textContent = product.label;
  const originalCopy = originalPopupCopy[product.id];
  const descriptionParagraphs = product.id === "mine-ore-mine-kit"
    ? [originalPopupCopy["mine-ore-mine-cards"].paragraphs[0]]
    : originalCopy.paragraphs;
  document.querySelector("#focus-title").textContent = originalCopy.title;
  document.querySelector("#focus-price").textContent = originalCopy.price;
  document.querySelector("#focus-description").replaceChildren(...descriptionParagraphs.map(text => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  }));
  const hasOnlineGame = onlineGameIds.has(product.id);
  document.querySelector("#focus-online").hidden = !hasOnlineGame;
  document.querySelector("#focus-online-badge").hidden = !hasOnlineGame;

  const downloads = document.querySelector("#focus-downloads");
  downloads.replaceChildren();
  for (const [label, path] of product.downloads) {
    const link = document.createElement("a");
    link.href = path;
    link.download = "";
    link.textContent = label;
    downloads.append(link);
  }

  const shop = document.querySelector("#focus-shop");
  shop.href = product.shop || `mailto:orbitstationtoys@gmail.com?subject=${encodeURIComponent(`Question about ${product.name}`)}`;
  shop.textContent = product.shop ? "View product on Shopify ↗" : "Ask about this game ↗";
  shop.target = product.shop ? "_blank" : "_self";
  shop.hidden = false;
  widgetHeader.hidden = true;
  grid.hidden = true;
  focusView.hidden = false;
  updateImageScan();
  renderShopifyButton(product);
  backButton.focus({ preventScroll: true });
  widget.scrollIntoView({ block: "start", behavior: "instant" });
}

gameTypeSelect.addEventListener("change", () => renderProducts(gameTypeSelect.value));
renderProducts("all");

function returnToGames() {
  currentProductId = null;
  focusView.hidden = true;
  imageScan?.cancel();
  photoChangeToken++;
  outgoingPhoto?.remove();
  outgoingPhoto = null;
  clearTimeout(galleryCycleTimer);
  galleryCycleTimer = null;
  widgetHeader.hidden = false;
  grid.hidden = false;
  selectedCard?.focus({ preventScroll: true });
  widget.scrollIntoView({ block: "start", behavior: "instant" });
}
backButton.addEventListener("click", returnToGames);
document.querySelector("#focus-close").addEventListener("click", returnToGames);

const focusImageFrame = document.querySelector("#focus-image-frame");
const focusImage = document.querySelector("#focus-image");
let imageScan = null;
let outgoingPhoto = null;
let photoChangeToken = 0;
function crossfadeToPhoto(path, alt) {
  const token = ++photoChangeToken;
  outgoingPhoto?.remove();
  outgoingPhoto = null;
  if (!focusView.hidden && focusImage.complete && focusImage.naturalWidth && focusImage.getAttribute("src") !== path) {
    outgoingPhoto = focusImage.cloneNode();
    outgoingPhoto.removeAttribute("id");
    outgoingPhoto.alt = "";
    outgoingPhoto.setAttribute("aria-hidden", "true");
    outgoingPhoto.className = "focus-image-outgoing";
    outgoingPhoto.style.transform = getComputedStyle(focusImage).transform;
    focusImageFrame.append(outgoingPhoto);
  }
  imageScan?.cancel();
  imageScan = null;
  focusImage.src = path;
  focusImage.alt = alt;

  const finishChange = () => {
    if (token !== photoChangeToken) return;
    updateImageScan();
    const previous = outgoingPhoto;
    if (!previous) return;
    const removePrevious = () => {
      previous.remove();
      if (outgoingPhoto === previous) outgoingPhoto = null;
    };
    previous.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 700,
      easing: "ease-in-out"
    }).finished.then(removePrevious, removePrevious);
  };
  if (focusImage.complete && focusImage.naturalWidth) requestAnimationFrame(finishChange);
  else focusImage.addEventListener("load", finishChange, { once: true });
}
function updateImageScan() {
  imageScan?.cancel();
  imageScan = null;
  if (focusView.hidden || !focusImage.complete || !focusImage.naturalWidth) return;

  const frameWidth = focusImageFrame.clientWidth;
  const frameHeight = focusImageFrame.clientHeight;
  if (!frameWidth || !frameHeight) return;

  const scale = Math.max(frameWidth / focusImage.naturalWidth, frameHeight / focusImage.naturalHeight) * 1.2;
  const imageWidth = focusImage.naturalWidth * scale;
  const imageHeight = focusImage.naturalHeight * scale;
  const travel = Math.max(0, imageWidth - frameWidth);
  focusImage.style.width = `${imageWidth}px`;
  focusImage.style.height = `${imageHeight}px`;
  focusImage.style.left = "0";
  focusImage.style.top = `${(frameHeight - imageHeight) / 2}px`;
  focusImage.style.transform = "";

  if (travel < 1) return;
  imageScan = focusImage.animate([
    { transform: "translateX(0px)" },
    { transform: `translateX(${-travel / 2}px)` }
  ], {
    duration: Math.max(8000, Math.min(18000, travel * 20)),
    easing: "ease-in-out",
    fill: "forwards"
  });
}
new ResizeObserver(updateImageScan).observe(focusImageFrame);

document.querySelector(".nav-contact").addEventListener("click", event => {
  event.preventDefault();
  if (location.hash !== "#contact") history.pushState(null, "", "#contact");
  const nameField = document.querySelector('#contact-form input[name="name"]');
  nameField.focus({ preventScroll: true });
  nameField.scrollIntoView({ behavior: "smooth", block: "center" });
});

function daysUntilOpening(todayUtc) {
  return Math.round((Date.UTC(2027, 9, 1) - todayUtc) / 86_400_000);
}

const today = new Date();
const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
const daysToOpening = daysUntilOpening(todayUtc);
document.querySelector("#season-countdown").textContent = daysToOpening > 0
  ? `Only ${daysToOpening} days to go...`
  : todayUtc <= Date.UTC(2028, 0, 15) ? "Our 2027 season is open!" : "Our 2027 season has ended.";

document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const subject = String(fields.get("subject")).trim();
  const body = [
    `From: ${String(fields.get("name")).trim()}`,
    `Reply to: ${String(fields.get("email")).trim()}`,
    "",
    String(fields.get("message")).trim()
  ].join("\n");
  window.location.href = `mailto:orbitstationtoys@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const countdownStage = document.querySelector(".countdown-stage");
const countdownFrame = countdownStage.querySelector("iframe");
const countdownWidth = 1280;
const countdownHeight = 720;
function sizeCountdown() {
  const scale = countdownStage.clientWidth / countdownWidth;
  countdownStage.style.height = `${countdownHeight * scale + countdownStage.offsetHeight - countdownStage.clientHeight}px`;
  countdownFrame.style.transform = `scale(${scale})`;
}
new ResizeObserver(sizeCountdown).observe(countdownStage);

new IntersectionObserver(([entry]) => {
  countdownFrame.classList.toggle("is-offscreen", !entry.isIntersecting);
}, { rootMargin: "600px 0px" }).observe(countdownStage);
