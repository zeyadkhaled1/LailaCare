const CATEGORIES = [
  { id: "toners", label: "Astringents & Toners", name: "تونر ومقويات البشرة" },
  { id: "bleaches", label: "Bleaches", name: "مبيضات الوجه" },
  { id: "cleansers", label: "Cleansers", name: "منظفات الوجه" },
  { id: "moisturizers", label: "Creams & Moisturizers", name: "كريمات ومرطبات" },
  { id: "exfoliators", label: "Exfoliators", name: "مقشرات" },
  { id: "face-packs", label: "Face Packs", name: "أقنعة الوجه" },
  { id: "facial-kits", label: "Facial Kits", name: "مجموعات العناية بالوجه" },
  { id: "sets-kits", label: "Sets & Kits", name: "أطقم ومجموعات" },
  { id: "treatments", label: "Treatments", name: "علاجات وسيرومات" }
];

const CATALOG_PRODUCTS = [
  { rank: 1, title: "LEYLAK Moisturizing Gel (100 ml)", rating: 4.1, reviews: 388, asin: "B0DG6WZSJM", category: "moisturizers" },
  { rank: 2, title: "Dear Hydration Moisturizing Gel (200 g)", rating: 4.1, reviews: 675, asin: "B0DVCJSHQT", category: "moisturizers" },
  { rank: 3, title: "Vacation Facial Cleansing Hydro Gel (200 ml)", rating: 4.3, reviews: 364, asin: "B0BXB2CNQ3", category: "cleansers" },
  { rank: 4, title: "Dove Beauty Cream Bar Soap, White (90 g)", rating: 4.6, reviews: 722, asin: "B0C7YK13YG", category: "cleansers" },
  { rank: 5, title: "Leaves Instant Hydrating Creamy Gel (75 ml)", rating: 4.1, reviews: 213, asin: "B0GK295WFW", category: "moisturizers" },
  { rank: 6, title: "Arencia Vitamin C Booster Shot Serum (30 ml)", rating: 4.4, reviews: 5960, asin: "B0FX418XT8", category: "treatments" },
  { rank: 7, title: "Starville Acne-Prone Skin Face Mask (1 sheet)", rating: 4.4, reviews: 345, asin: "B0CZCC39XQ", category: "face-packs" },
  { rank: 8, title: "Dear Facial Cleanser (400 ml)", rating: 4.2, reviews: 415, asin: "B0DRZ8QJYV", category: "cleansers" },
  { rank: 9, title: "Star Ville Acne-Prone Skin Facial Cleanser (100 ml)", rating: 4.3, reviews: 2128, asin: "B0BZFHVDW9", category: "cleansers" },
  { rank: 10, title: "Dear Hydration Moisturizing Cream (200 g)", rating: 4.1, reviews: 372, asin: "B0DVCKWPNZ", category: "moisturizers" },
  { rank: 12, title: "Dove Beauty Cream Bar Soap, Pink (90 g)", rating: 4.4, reviews: 574, asin: "B0C7YPV9Q2", category: "cleansers" },
  { rank: 16, title: "Vacation Niacinamide Serum (30 ml)", rating: 4.2, reviews: 152, asin: "B0DC5FB9BF", category: "treatments" },
  { rank: 17, title: "Garnier Skin Active Fast Bright Face Wash (100 ml)", rating: 4.2, reviews: 4005, asin: "B07MVV66DH", category: "cleansers" },
  { rank: 19, title: "Derma Ten Soothing Power Serum (30 ml)", rating: 4.3, reviews: 98, asin: "B0FHFY4PMT", category: "treatments" },
  { rank: 20, title: "Starville Whitening Cleanser (400 ml)", rating: 4.3, reviews: 444, asin: "B0D5BPZGHS", category: "cleansers" },
  { rank: 21, title: "Natavis Vitamin C Serum (30 ml)", rating: 4.2, reviews: 43, asin: "B0DTQ85XDK", category: "treatments" },
  { rank: 22, title: "Cure Aid Hydrocolloid Acne Patches", rating: 4.1, reviews: 651, asin: "B0D8QFGKMV", category: "treatments" },
  { rank: 23, title: "Bobana Vitamin C & Collagen Sheet Mask", rating: 4.1, reviews: 222, asin: "B0114E6PQI", category: "face-packs" },
  { rank: 27, title: "Leylak Deeply Cleanser Skin Gel (200 ml)", rating: 4.1, reviews: 94, asin: "B0DG6G915N", category: "cleansers" },
  { rank: 29, title: "celimax Retinal Shot Tightening Booster (15 ml)", rating: 4.4, reviews: 32191, asin: "B0DK4Y2YP3", category: "treatments" },
  { rank: 31, title: "Dermatique Hydrating Daily Moisturizer (50 ml)", rating: 4.1, reviews: 36, asin: "B0GK9B3S5T", category: "moisturizers" },
  { rank: 32, title: "Vacation Whitening Facial Cleansing Foam (200 ml)", rating: 4.4, reviews: 54, asin: "B0D46ZSTZ6", category: "cleansers" },
  { rank: 33, title: "NanoTreat Salicylic Acid & Niacinamide Cleanser (200 ml)", rating: 4.1, reviews: 429, asin: "B0DL4JFSHL", category: "cleansers" },
  { rank: 38, title: "Ninetimes Niacinamide Facial Wash", rating: 4.2, reviews: 86, asin: "B0F1V6W95R", category: "cleansers" },
  { rank: 40, title: "Dermactive Acti-Clear Gentle Cleansing Foaming Gel (200 ml)", rating: 4.3, reviews: 306, asin: "B0CJQ1Q1CN", category: "cleansers" },
  { rank: 41, title: "Jolieva Facial & Body Hair Bleaching Cream", rating: 4.4, reviews: 310, asin: "B08WJJDFQ1", category: "bleaches" },
  { rank: 43, title: "Neutrogena Hydro Boost Gel Face Cream (50 ml)", rating: 4.1, reviews: 2184, asin: "B07881485K", category: "moisturizers" },
  { rank: 44, title: "Soralone Acne-Prone Skin Moisturizer Cream Gel (60 ml)", rating: 4.2, reviews: 10, asin: "B0HHDSSXDJ", category: "moisturizers" },
  { rank: 45, title: "Starville Acne-Prone Skin Soap (90 g)", rating: 4.3, reviews: 527, asin: "B091J3DLTD", category: "cleansers" },
  { rank: 46, title: "Spire Clearsal Hydra Gel (50 g)", rating: 4.2, reviews: 21, asin: "B0H2QP48B4", category: "moisturizers" },
  { rank: 49, title: "Shaan Soothing Gel (60 g)", rating: 4.2, reviews: 764, asin: "B0C4YKG74Y", category: "moisturizers" },
  { rank: 50, title: "Neutrogena Hydro Boost Water Gel Facial Cleanser (200 ml)", rating: 4.2, reviews: 1326, asin: "B07MTQ7BNT", category: "cleansers" },
  { rank: 51, title: "Eva Skin Clinic Vitamin C Facial Wash & Exfoliator (150 ml)", rating: 4.2, reviews: 241, asin: "B0DMKD3W9R", category: "exfoliators" },
  { rank: 52, title: "Vacation Retinol Serum 1% (30 ml)", rating: 4.1, reviews: 49, asin: "B0DC5FRXPW", category: "treatments" },
  { rank: 53, title: "Vacation Hyaluronic Acid Serum 3% (30 ml)", rating: 4.1, reviews: 75, asin: "B0DC5FDHDK", category: "treatments" },
  { rank: 54, title: "Starville Whitening Face Mask (1 sheet)", rating: 4.3, reviews: 258, asin: "B0CZC5WVB1", category: "face-packs" },
  { rank: 55, title: "Dermactive Acti-Repair Soothing Cleansing Gel (200 ml)", rating: 4.2, reviews: 122, asin: "B0DPK6P1Y1", category: "cleansers" },
  { rank: 56, title: "SEBACLAR Hydra Cream (50 ml)", rating: 4.2, reviews: 381, asin: "B08WJMNCD6", category: "moisturizers" },
  { rank: 59, title: "Dermacy Labs Anti-Aging Firming + Hydrating Face Cream (50 ml)", rating: 4.2, reviews: 94, asin: "B0D81DDNX7", category: "moisturizers" },
  { rank: 60, title: "DISAAR Vitamin C + Hyaluronic Acid Whitening Cream (50 ml)", rating: 4.2, reviews: 789, asin: "B08G3HS7QD", category: "moisturizers" },
  { rank: 61, title: "Imtenan Aloe Vera Gel (300 ml)", rating: 4.5, reviews: 130, asin: "B0DJTJLYJ3", category: "moisturizers" },
  { rank: 62, title: "SkinSide Hyaluronic Acid Daily Moisturizer (50 ml)", rating: 4.2, reviews: 200, asin: "B0CFRHXDD3", category: "moisturizers" },
  { rank: 65, title: "Eva Skin Clinic Anti-Ageing Gold Collagen Cream (50 ml)", rating: 4.3, reviews: 265, asin: "B07FF7C79J", category: "moisturizers" },
  { rank: 66, title: "Garnier Fast Bright Vitamin C Purifying Gel Wash (400 ml)", rating: 4.3, reviews: 1276, asin: "B09SV9KG2Q", category: "cleansers" },
  { rank: 67, title: "Bio Soft Aloe Vera Gel (500 ml)", rating: 4.3, reviews: 633, asin: "B09W9T8BH3", category: "moisturizers" },
  { rank: 72, title: "Dermaelle Advanced Skinbooster Microneedling Serum", rating: 4.2, reviews: 63, asin: "B0FV2WLN7B", category: "treatments" },
  { rank: 73, title: "Extra Hygiene Cool Mist Refreshing Wet Wipes (240 wipes)", rating: 4.4, reviews: 187, asin: "B093X1YZM7", category: "cleansers" },
  { rank: 79, title: "Vacation Uni-White Night Cream (60 ml)", rating: 4.2, reviews: 17, asin: "B0BYXF1GBB", category: "moisturizers" },
  { rank: 80, title: "COSRX Acne Pimple Master Patch", rating: 4.2, reviews: 10854, asin: "B00PBX3TN6", category: "treatments" },
  { rank: 82, title: "Vacation Sebio-Control Skin Essence Toner", rating: 4.2, reviews: 13, asin: "B0GWMMBWVL", category: "toners" },
  { rank: 83, title: "Vacation Caffeine Serum 5% (30 ml)", rating: 4.1, reviews: 33, asin: "B0G1NBDZDR", category: "treatments" },
  { rank: 84, title: "Hepta Panthenol Plus Carbamide Cream (50 g)", rating: 4.4, reviews: 315, asin: "B0DTG9PCTT", category: "moisturizers" },
  { rank: 86, title: "DERMACTIVE Acti-Repair Emollient Extreme (200 ml)", rating: 4.2, reviews: 93, asin: "B0D5WBYYFZ", category: "moisturizers" }
];

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const catalogGrid = document.getElementById("catalog-grid");
const searchInput = document.getElementById("catalog-search");
const categoryFilter = document.getElementById("category-filter");
const ratingFilter = document.getElementById("rating-filter");
const sortFilter = document.getElementById("sort-filter");
const resultCount = document.getElementById("catalog-result-count");
const emptyState = document.getElementById("catalog-empty-state");
const MAX_IMAGE_URL_AGE_MS = 23 * 60 * 60 * 1000;
let catalogImages = {};

function getCategoryName(categoryId) {
  return CATEGORIES.find((category) => category.id === categoryId)?.name || "";
}

function populateCategoryFilter() {
  CATEGORIES.forEach((category) => {
    const option = document.createElement("option");
    const count = CATALOG_PRODUCTS.filter((product) => product.category === category.id).length;
    option.value = category.id;
    option.textContent = `${category.name} (${count})`;
    option.disabled = count === 0;
    categoryFilter.appendChild(option);
  });
}

function addSvgElement(svg, name, attributes) {
  const element = document.createElementNS(SVG_NAMESPACE, name);
  Object.entries(attributes).forEach(([attribute, value]) => {
    element.setAttribute(attribute, value);
  });
  svg.appendChild(element);
  return element;
}

function createCatalogIllustration(product) {
  const visual = document.createElement("div");
  visual.className = `catalog-card__visual-wrap catalog-card__visual-wrap--${product.category}`;
  visual.setAttribute("role", "img");
  visual.setAttribute("aria-label", "رسم توضيحي لعبوة عناية بالبشرة، وليس صورة العبوة الأصلية");

  const svg = document.createElementNS(SVG_NAMESPACE, "svg");
  svg.setAttribute("class", "catalog-card__visual");
  svg.setAttribute("viewBox", "0 0 320 210");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  addSvgElement(svg, "rect", { x: 0, y: 0, width: 320, height: 210, rx: 22, fill: "var(--illustration-bg)" });
  addSvgElement(svg, "circle", { cx: 72, cy: 55, r: 36, fill: "var(--bg-surface)", opacity: 0.6 });
  addSvgElement(svg, "circle", { cx: 255, cy: 151, r: 47, fill: "var(--editorial-accent-soft)", opacity: 0.8 });
  addSvgElement(svg, "ellipse", { cx: 160, cy: 180, rx: 66, ry: 10, fill: "var(--text-primary)", opacity: 0.12 });

  let labelBounds;
  if (product.category === "moisturizers") {
    addSvgElement(svg, "rect", { x: 105, y: 82, width: 110, height: 22, rx: 6, fill: "var(--illustration-accent)" });
    addSvgElement(svg, "rect", { x: 112, y: 102, width: 96, height: 68, rx: 14, fill: "var(--bg-surface)", stroke: "var(--illustration-accent)", "stroke-width": 3 });
    labelBounds = { x: 122, y: 123, width: 76, height: 27 };
  } else if (product.category === "face-packs") {
    addSvgElement(svg, "path", { d: "M119 38 Q160 30 201 38 L210 168 Q160 180 110 168 Z", fill: "var(--bg-surface)", stroke: "var(--illustration-accent)", "stroke-width": 3 });
    addSvgElement(svg, "path", { d: "M124 48 Q160 41 196 48", fill: "none", stroke: "var(--illustration-accent)", "stroke-width": 3 });
    labelBounds = { x: 128, y: 91, width: 64, height: 35 };
  } else if (product.category === "treatments") {
    addSvgElement(svg, "rect", { x: 132, y: 93, width: 56, height: 76, rx: 9, fill: "var(--bg-surface)", stroke: "var(--illustration-accent)", "stroke-width": 3 });
    addSvgElement(svg, "rect", { x: 143, y: 73, width: 34, height: 22, rx: 4, fill: "var(--illustration-accent)" });
    addSvgElement(svg, "rect", { x: 151, y: 45, width: 18, height: 29, rx: 7, fill: "var(--bg-surface)", stroke: "var(--illustration-accent)", "stroke-width": 3 });
    addSvgElement(svg, "rect", { x: 153, y: 30, width: 14, height: 17, rx: 5, fill: "var(--illustration-accent)" });
    labelBounds = { x: 138, y: 121, width: 44, height: 27 };
  } else if (product.category === "bleaches" || product.category === "exfoliators") {
    addSvgElement(svg, "path", { d: "M133 43 L187 43 L195 151 Q160 165 125 151 Z", fill: "var(--bg-surface)", stroke: "var(--illustration-accent)", "stroke-width": 3 });
    addSvgElement(svg, "rect", { x: 148, y: 151, width: 24, height: 14, rx: 3, fill: "var(--illustration-accent)" });
    labelBounds = { x: 136, y: 91, width: 48, height: 31 };
  } else {
    addSvgElement(svg, "rect", { x: 124, y: 62, width: 72, height: 108, rx: 15, fill: "var(--bg-surface)", stroke: "var(--illustration-accent)", "stroke-width": 3 });
    addSvgElement(svg, "rect", { x: 143, y: 47, width: 34, height: 17, rx: 5, fill: "var(--illustration-accent)" });
    addSvgElement(svg, "rect", { x: 149, y: 34, width: 22, height: 14, rx: 4, fill: "var(--bg-surface)", stroke: "var(--illustration-accent)", "stroke-width": 2 });
    labelBounds = { x: 132, y: 104, width: 56, height: 30 };
  }

  addSvgElement(svg, "rect", { ...labelBounds, rx: 5, fill: "var(--illustration-bg)" });
  const label = addSvgElement(svg, "text", {
    x: labelBounds.x + labelBounds.width / 2,
    y: labelBounds.y + labelBounds.height / 2 + 4,
    "text-anchor": "middle",
    fill: "var(--text-soft-accent)",
    "font-family": "system-ui, sans-serif",
    "font-size": 10,
    "font-weight": 700,
    "letter-spacing": 1
  });
  label.textContent = "CARE";

  const note = document.createElement("span");
  note.className = "catalog-card__visual-note";
  note.setAttribute("aria-hidden", "true");
  note.textContent = "رسم توضيحي";
  visual.append(svg, note);
  return visual;
}

function createCatalogVisual(product) {
  const imageUrl = catalogImages[product.asin];
  if (!imageUrl) return createCatalogIllustration(product);

  const visual = document.createElement("div");
  visual.className = `catalog-card__visual-wrap catalog-card__visual-wrap--${product.category}`;

  const image = document.createElement("img");
  image.className = "catalog-card__image";
  image.src = imageUrl;
  image.alt = product.title;
  image.width = 600;
  image.height = 380;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => {
    visual.replaceWith(createCatalogIllustration(product));
  }, { once: true });

  visual.appendChild(image);
  return visual;
}

function isAmazonImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      (url.hostname === "media-amazon.com" || url.hostname.endsWith(".media-amazon.com"));
  } catch {
    return false;
  }
}

function getFreshCatalogImages(manifest) {
  if (!manifest || typeof manifest.updatedAt !== "string" ||
      !manifest.images || typeof manifest.images !== "object") {
    return {};
  }

  const age = Date.now() - Date.parse(manifest.updatedAt);
  if (!Number.isFinite(age) || age < 0 || age > MAX_IMAGE_URL_AGE_MS) return {};

  return Object.fromEntries(
    Object.entries(manifest.images).filter(([asin, url]) =>
      /^[A-Z0-9]{10}$/.test(asin) && isAmazonImageUrl(url)
    )
  );
}

async function loadCatalogImages() {
  const response = await fetch("catalog-images.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Could not load catalogue images (${response.status}).`);
  }

  const manifest = await response.json();
  catalogImages = getFreshCatalogImages(manifest);
  if (Object.keys(catalogImages).length > 0) renderCatalog();
}

function createCatalogCard(product) {
  const article = document.createElement("article");
  article.className = "catalog-card";

  const topLine = document.createElement("div");
  topLine.className = "catalog-card__topline";

  const rank = document.createElement("span");
  rank.className = "catalog-card__rank";
  rank.textContent = `ترتيب القائمة: #${product.rank}`;

  const category = document.createElement("span");
  category.className = "catalog-card__category";
  category.textContent = getCategoryName(product.category);
  topLine.append(rank, category);

  const visual = createCatalogVisual(product);

  const title = document.createElement("h3");
  title.className = "catalog-card__title";
  title.lang = "en";
  title.textContent = product.title;

  const rating = document.createElement("p");
  rating.className = "catalog-card__rating";
  const score = document.createElement("strong");
  score.textContent = `★ ${product.rating.toFixed(1)}`;
  rating.append(score, document.createTextNode(` · ${product.reviews.toLocaleString("ar-EG")} تقييم على أمازون`));

  if (product.asin === "B0DVCJSHQT") {
    const detailsLink = document.createElement("a");
    detailsLink.className = "catalog-card__details";
    detailsLink.href = "dear-hydration-gel.html";
    detailsLink.textContent = "اقرئي تفاصيل المنتج على ليلى كير";
    article.append(topLine, visual, title, rating, detailsLink);
  } else {
    article.append(topLine, visual, title, rating);
  }

  const link = document.createElement("a");
  link.className = "catalog-card__cta";
  link.href = window.LailaCareLinks.amazonProductUrl(product.asin);
  link.target = "_blank";
  link.rel = "nofollow sponsored noopener";
  link.textContent = "راجعي تفاصيل المنتج على أمازون";
  link.dataset.productId = product.asin;
  link.dataset.productTitle = product.title;
  link.dataset.linkLocation = "catalog";

  article.appendChild(link);
  return article;
}

function renderCatalog() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedCategory = categoryFilter.value;
  const minimumRating = Number(ratingFilter.value);
  const sortBy = sortFilter.value;

  const products = CATALOG_PRODUCTS.filter((product) => {
    const matchesQuery = product.title.toLocaleLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesRating = minimumRating === 4 ? product.rating > 4 : product.rating >= minimumRating;
    return matchesQuery && matchesCategory && matchesRating;
  });

  if (sortBy === "rating") {
    products.sort((a, b) => b.rating - a.rating || a.rank - b.rank);
  } else if (sortBy === "reviews") {
    products.sort((a, b) => b.reviews - a.reviews || a.rank - b.rank);
  } else {
    products.sort((a, b) => a.rank - b.rank);
  }

  catalogGrid.replaceChildren(...products.map(createCatalogCard));
  resultCount.textContent = `عرض ${products.length.toLocaleString("ar-EG")} من ${CATALOG_PRODUCTS.length.toLocaleString("ar-EG")} منتجاً`;
  emptyState.hidden = products.length > 0;
}

populateCategoryFilter();
searchInput.addEventListener("input", renderCatalog);
categoryFilter.addEventListener("change", renderCatalog);
ratingFilter.addEventListener("change", renderCatalog);
sortFilter.addEventListener("change", renderCatalog);
renderCatalog();
catalogGrid.addEventListener("click", (event) => {
  const ctaLink = event.target.closest("a.catalog-card__cta");
  if (!ctaLink || typeof window.gtag !== "function") return;

  window.gtag("event", "amazon_outbound_click", {
    product_id: ctaLink.dataset.productId || "",
    product_name: ctaLink.dataset.productTitle || "",
    link_url: ctaLink.href,
    link_location: ctaLink.dataset.linkLocation || ""
  });
});
loadCatalogImages().catch((error) => {
  console.error("[Laila Care] Catalogue images could not be refreshed:", error);
});
