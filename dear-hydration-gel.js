(() => {
  const asin = "B0DVCJSHQT";
  const productTitle = "Dear Hydration Moisturizing Gel (200 g)";

  document.querySelectorAll("[data-amazon-cta]").forEach((link) => {
    link.href = window.LailaCareLinks.amazonProductUrl(asin);
    link.addEventListener("click", () => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "amazon_outbound_click", {
          product_id: asin,
          product_name: productTitle,
          link_url: link.href,
          link_location: link.dataset.linkLocation || "product-page"
        });
      }
    });
  });

  document.querySelectorAll("[data-telegram-cta]").forEach((link) => {
    link.addEventListener("click", () => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "telegram_join_click", {
          link_url: link.href,
          link_location: "dear-hydration-product-page"
        });
      }
    });
  });
})();
