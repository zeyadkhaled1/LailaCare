(() => {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());

  const googleTagScript = document.createElement("script");
  googleTagScript.async = true;
  googleTagScript.src = "https://www.googletagmanager.com/gtm.js?id=GTM-5K375834";
  document.head.appendChild(googleTagScript);
})();
