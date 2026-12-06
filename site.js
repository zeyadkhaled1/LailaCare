const THEME_STORAGE_KEY = "laila-care-theme";
const rootElement = document.documentElement;
const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
const amazonPartnerTag = window.LAILA_SITE_CONFIG?.amazonPartnerTag || "";

window.LailaCareLinks = Object.freeze({
  amazonProductUrl(asin) {
    if (!/^[A-Z0-9]{10}$/.test(asin)) {
      throw new Error("An Amazon product link requires a valid ASIN.");
    }

    const url = new URL(`https://www.amazon.eg/dp/${asin}`);
    if (amazonPartnerTag && /^[A-Za-z0-9_-]+$/.test(amazonPartnerTag)) {
      url.pathname += "/ref=nosim";
      url.searchParams.set("tag", amazonPartnerTag);
    } else if (amazonPartnerTag) {
      console.error("[Laila Care] Invalid Amazon partner tag; product links will remain untagged.");
    }
    return url.href;
  }
});

if (savedTheme === "dark") {
  rootElement.dataset.theme = "dark";
}

const menuButton = document.querySelector("[data-menu-toggle]");
const siteNavigation = document.getElementById("site-navigation");
const themeButton = document.querySelector("[data-theme-toggle]");

function closeNavigation() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "فتح قائمة التنقل");
  menuButton.querySelector("[data-menu-icon]").textContent = "☰";
  siteNavigation.hidden = true;
}

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "فتح قائمة التنقل" : "إغلاق قائمة التنقل");
  menuButton.querySelector("[data-menu-icon]").textContent = isExpanded ? "☰" : "×";
  siteNavigation.hidden = isExpanded;
});

siteNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeNavigation();
  }
});

document.addEventListener("click", (event) => {
  if (
    !siteNavigation.hidden
    && !event.target.closest("#site-navigation")
    && !event.target.closest("[data-menu-toggle]")
  ) {
    closeNavigation();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !siteNavigation.hidden) {
    closeNavigation();
    menuButton.focus();
  }
});

function updateThemeButton(isDark) {
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن");
  themeButton.querySelector("[data-theme-icon]").textContent = isDark ? "☀" : "☾";
  themeButton.querySelector("[data-theme-label]").textContent = isDark ? "الوضع الفاتح" : "الوضع الداكن";
}

updateThemeButton(rootElement.dataset.theme === "dark");

themeButton.addEventListener("click", () => {
  const isDark = rootElement.dataset.theme !== "dark";
  rootElement.dataset.theme = isDark ? "dark" : "sage";
  window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "sage");
  updateThemeButton(isDark);
});
