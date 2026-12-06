(() => {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", "G-Q03MKLE6JC");

  const googleAnalyticsScript = document.createElement("script");
  googleAnalyticsScript.async = true;
  googleAnalyticsScript.src = "https://www.googletagmanager.com/gtag/js?id=G-Q03MKLE6JC";
  document.head.appendChild(googleAnalyticsScript);
})();
