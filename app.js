/**
 * Laila Care ✨ | ليلى كير — Product Configuration & Tracking Logic
 * ============================================================================
 * HOW TO UPDATE YOUR PRODUCTS & AFFILIATE LINKS:
 * 1. Find each product in the `PRODUCTS` array below.
 * 2. Open the reference Amazon.eg URL listed in the comment above each item
 *    using Amazon Associates SiteStripe to generate your short affiliate link.
 * 3. Replace `affiliateUrl: '#amazon-link-1'` with your real `https://amzn.to/...` link.
 * 4. To update an image, replace `imageUrl` with any direct product image URL.
 *
 * TO LOCK IN YOUR CHOSEN COLOR PALETTE:
 * Edit `<html lang="ar" dir="rtl" data-theme="sage">` in index.html to:
 *   "sage"  -> Palette A (Sage Botanical & Deep Emerald)
 *   "rose"  -> Palette B (Dusty Rose & Rich Warm Amber)
 *   "linen" -> Palette C (Creamy Linen & Forest Green)
 * ============================================================================
 */

/* Optional preview helper: allows testing ?theme=sage | ?theme=rose | ?theme=linen */
(function applyPreviewThemeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const requestedTheme = params.get("theme");
  if (requestedTheme && ["sage", "rose", "linen"].includes(requestedTheme)) {
    document.documentElement.dataset.theme = requestedTheme;
  }
})();

/**
 * Top 5 Skincare Products selected from Amazon.eg Facial Skin Care Bestsellers
 * Selection criteria: Rating >= 4.3, In Stock with Featured Buy Box, Price >= 150 EGP,
 * ranked by 8% Commission Profit Score = (0.08 * Price * MonthlyVolume) * (Rating/5)^2 * log10(Reviews + 10).
 */
const PRODUCTS = [
  {
    id: "arencia-vitamin-c-serum",
    badge: "اختيار ليلى ✨",
    // Amazon.eg ref: https://www.amazon.eg/-/en/dp/B0FX418XT8 (Price check: ~625 EGP | 2K+ bought/mo)
    title: "سيروم فيتامين سي والنياسيناميد الكوري من Arencia (30 مل)",
    rating: 4.4,
    reviewsCount: "5,959+",
    imageUrl: "https://m.media-amazon.com/images/I/51CF4EwEADL._AC_SL1200_.jpg",
    benefits: [
      "تركيبة كورية مركزة بفيتامين C والجلوتاثيون والنياسيناميد لتقليل البقع والتصبغات.",
      "يمنح البشرة نضارة وإشراقة زجاجية (Glass Skin) ويساعد على تنعيم الخطوط الرفيعة.",
      "قوام خفيف سريع الامتصاص بدون لزوجة، مناسب تحت المرطب وصن بلوك الصباح."
    ],
    affiliateUrl: "#amazon-link-1"
  },
  {
    id: "celimax-retinal-booster",
    badge: "الأكثر ثقة (+32 ألف تقييم) 🏆",
    // Amazon.eg ref: https://www.amazon.eg/-/en/dp/B0DK4Y2YP3 (Price check: ~399 EGP | 2K+ bought/mo)
    title: "سيروم الريتينال لشد البشرة وتنعيم المسام من celimax (15 مل)",
    rating: 4.4,
    reviewsCount: "32,191+",
    imageUrl: "https://m.media-amazon.com/images/I/51zdLqgadJL._AC_SL1500_.jpg",
    benefits: [
      "غني بالريتينال (صورة متطورة وأقوى من الريتينول) لدعم تجديد خلايا البشرة ليلاً.",
      "يساعد على شد البشرة وتحسين مرونتها وتقليل مظهر المسام الواسعة والخطوط التعبيرية.",
      "موثوق عالمياً بأكثر من 32 ألف تقييم بمعدل 4.4 نجوم بين محبي العناية الكورية."
    ],
    affiliateUrl: "#amazon-link-2"
  },
  {
    id: "vacation-cleansing-hydro-gel",
    badge: "الأكثر طلباً (+5 آلاف شهرياً) 🔥",
    // Amazon.eg ref: https://www.amazon.eg/-/en/dp/B0BXB2CNQ3 (Price check: ~278 EGP | 5K+ bought/mo)
    title: "غسول هيدرو جيل مرطب ومنظف للوجه من Vacation (200 مل)",
    rating: 4.3,
    reviewsCount: "363+",
    imageUrl: "https://m.media-amazon.com/images/I/41+1qC+AUtL._AC_SL1178_.jpg",
    benefits: [
      "ينظف الوجه بعمق ولطف مع الحفاظ على نعومة وترطيب البشرة بدون جفاف أو شد.",
      "تركيبة هيدرو جيل خفيفة غير معطرة تناسب الروتين اليومي والبشرة المختلطة.",
      "يتصدر مبيعات غسول الوجه على أمازون مصر بأكثر من 5,000 عبوة مباعة شهرياً."
    ],
    affiliateUrl: "#amazon-link-3"
  },
  {
    id: "starville-whitening-cleanser",
    badge: "حجم موفر 400 مل ✨",
    // Amazon.eg ref: https://www.amazon.eg/-/en/dp/B0D5BPZGHS (Price check: ~217 EGP | 4K+ bought/mo)
    title: "غسول التفتيح وتوحيد اللون اللطيف من Starville (400 مل)",
    rating: 4.3,
    reviewsCount: "444+",
    imageUrl: "https://m.media-amazon.com/images/I/4102uN2pLIL._AC_SL1080_.jpg",
    benefits: [
      "ينقي المسام ويقشر خلايا الجلد الميتة بلطف ليساعد على توحيد لون البشرة وإشراقها.",
      "يحفظ توازن الرطوبة الطبيعي وآمن للاستخدام على الوجه والجسم والمناطق الحساسة.",
      "عبوة اقتصادية كبيرة (400 مل) تحقق مبيعات تتخطى 4,000 طلب شهرياً على أمازون."
    ],
    affiliateUrl: "#amazon-link-4"
  },
  {
    id: "dermactive-acticlear-gel",
    badge: "اختيار ليلى للبشرة الدهنية 💧",
    // Amazon.eg ref: https://www.amazon.eg/-/en/dp/B0CJQ1Q1CN (Price check: ~159 EGP | 1K+ bought/mo)
    title: "غسول أكتي كلير للبشرة الدهنية والمعرضة للحبوب من Dermactive (200 مل)",
    rating: 4.3,
    reviewsCount: "306+",
    imageUrl: "https://m.media-amazon.com/images/I/411OWUh8LQL._AC_SL1000_.jpg",
    benefits: [
      "خالٍ من الصابون ومتوازن الحموضة بتركيبة الساليسيليك أسيد والنياسيناميد.",
      "ينظم إفراز الدهون واللمعان ويساعد في تنقية المسام وتقليل ظهور الحبوب.",
      "مناسب للبشرة المختلطة والدهنية والحساسة مع أكثر من 1,000 عبوة شهرياً."
    ],
    affiliateUrl: "#amazon-link-5"
  }
];

/*
 * OPTIONAL SWAP CANDIDATES (if you prefer adding a Moisturizer or Niacinamide Serum later;
 * note their ratings are 4.1-4.2 so update the Trust Bar text accordingly if you use them):
 * - LEYLAK Moisturizing Gel 100ml (#1 Bestseller, 4.1★, ~202 EGP): https://www.amazon.eg/-/en/dp/B0DG6WZSJM
 * - Vacation Niacinamide Serum 30ml (#16, 4.2★, ~237.50 EGP): https://www.amazon.eg/-/en/dp/B0DC5FB9BF
 * - Natavis Vitamin C Serum 30ml (#21, 4.2★, ~619 EGP): https://www.amazon.eg/-/en/dp/B0DTQ85XDK
 */

const SVG_NS = "http://www.w3.org/2000/svg";

function createStarRatingElement(rating, reviewsCount) {
  const ratingParagraph = document.createElement("p");
  ratingParagraph.className = "product-card__rating";

  const starsWrapper = document.createElement("span");
  starsWrapper.className = "product-card__stars";
  starsWrapper.setAttribute("aria-hidden", "true");

  const fullStars = Math.round(rating);
  for (let i = 0; i < 5; i += 1) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", i < fullStars ? "currentColor" : "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");

    const polygon = document.createElementNS(SVG_NS, "polygon");
    polygon.setAttribute(
      "points",
      "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    );
    svg.appendChild(polygon);
    starsWrapper.appendChild(svg);
  }

  const scoreSpan = document.createElement("span");
  scoreSpan.className = "product-card__rating-score";
  scoreSpan.textContent = rating.toFixed(1);

  const countSpan = document.createElement("span");
  countSpan.textContent = `(${reviewsCount} تقييم على أمازون)`;

  ratingParagraph.append(starsWrapper, scoreSpan, countSpan);
  return ratingParagraph;
}

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";
  article.id = product.id;

  // 1. Top Badge
  const badge = document.createElement("p");
  badge.className = "product-card__badge";
  badge.textContent = product.badge;

  // 2. Product Image (direct child of card, clean frame, lazy-loaded below fold)
  const img = document.createElement("img");
  img.className = "product-card__img";
  img.src = product.imageUrl;
  img.alt = product.title;
  img.width = 600;
  img.height = 450;
  img.loading = "lazy";
  img.decoding = "async";

  // 3. Header (Title + Star Rating)
  const header = document.createElement("header");
  header.className = "product-card__header";

  const title = document.createElement("h3");
  title.className = "product-card__title";
  title.textContent = product.title;

  const ratingEl = createStarRatingElement(product.rating, product.reviewsCount);
  header.append(title, ratingEl);

  // 4. Content Region (Label + 3 concise bullet points)
  const body = document.createElement("div");
  body.className = "product-card__body";

  const whyLabel = document.createElement("p");
  whyLabel.className = "product-card__why";
  whyLabel.textContent = "ليه بنرشحهولك؟";

  const benefitsList = document.createElement("ul");
  benefitsList.className = "product-card__benefits";

  product.benefits.forEach((benefitText) => {
    const li = document.createElement("li");
    li.className = "product-card__benefit";
    li.textContent = benefitText;
    benefitsList.appendChild(li);
  });

  body.append(whyLabel, benefitsList);

  // 5. Footer Region (Amazon-compliant CTA link without static price)
  const footer = document.createElement("footer");
  footer.className = "product-card__footer";

  const cta = document.createElement("a");
  cta.className = "product-cta";
  cta.href = product.affiliateUrl;
  cta.target = "_blank";
  cta.rel = "nofollow sponsored noopener";
  cta.dataset.productId = product.id;
  cta.dataset.productTitle = product.title;
  cta.textContent = "اعرفي السعر واطلبيه من أمازون 🛒";

  footer.appendChild(cta);
  article.append(badge, img, header, body, footer);
  return article;
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  PRODUCTS.forEach((product) => {
    fragment.appendChild(createProductCard(product));
  });

  grid.replaceChildren(fragment);
}

function attachOutboundTracking() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.addEventListener("click", (event) => {
    const ctaLink = event.target.closest("a.product-cta");
    if (!ctaLink) return;

    const productId = ctaLink.dataset.productId || "";
    const productTitle = ctaLink.dataset.productTitle || "";
    const targetUrl = ctaLink.getAttribute("href") || "";

    console.info("[Laila Care Tracking] AmazonOutboundClick:", {
      productId,
      product: productTitle,
      affiliateUrl: targetUrl
    });

    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", "AmazonOutboundClick", {
        product: productTitle,
        product_id: productId
      });
    }

    if (typeof window.gtag === "function") {
      window.gtag("event", "amazon_outbound_click", {
        product_id: productId,
        product_name: productTitle,
        link_url: targetUrl
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  attachOutboundTracking();
});
