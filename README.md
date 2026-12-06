# Laila Care

Static Arabic skincare curation site built with HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Local preview

Open `index.html` in a browser. The product cards are rendered from the `PRODUCTS` array near the top of `app.js`.

## Product and guide content

- Replace the placeholder `affiliateUrl` values in `app.js` with approved Amazon Associates links before launch.
- Review product titles, ratings, review counts, images, and claims against the current product listings before publishing.
- The homepage links to the guide index at `guides/index.html`; each guide is an independent static HTML page in `guides/`.
- The guide articles are drafts. Review them and keep the source links and publication dates accurate.
- The catalogue is at `catalog.html`; its `catalog.js` list contains products observed in the first 100 Facial Skin Care bestseller positions with ratings above 4. Rankings and ratings are a static snapshot, not live data.
- Catalogue links currently open Amazon product pages directly. Replace them with approved Associates links when available; prices are intentionally omitted.
- Catalogue images are refreshed from the Amazon Creators API by the Pages workflow every 12 hours. Configure the GitHub Actions repository secrets `CREATORS_API_CLIENT_ID` and `CREATORS_API_CLIENT_SECRET`, plus the repository variable `AMAZON_PARTNER_TAG` for Amazon.eg. Without API credentials, the catalogue uses its original category illustrations.
- The browser stops displaying image URLs after 23 hours and falls back to illustrations. GitHub scheduled runs can be delayed; check the Actions run status if photos disappear.
- `affiliate-product-links.csv` lists every catalogue ASIN with its Amazon.eg product page URL for creating approved Associates links.
- The shared header links the landing page, catalogue, and guides. Its light/dark toggle is saved for future visits; original catalogue illustrations appear whenever fresh API photos are unavailable.

## Site identity and search metadata

- The supplied illustration is used for the browser favicon, mobile home-screen icon, and header brand mark.
- Each page includes a canonical URL and social-sharing metadata; the homepage includes `WebSite` structured data.
- `robots.txt` points crawlers to `sitemap.xml`. Add the sitemap URL to Google Search Console after the latest site changes are published.

## GitHub Pages

The workflow in `.github/workflows/static.yml` deploys the repository to GitHub Pages when changes are pushed to `main`. Enable GitHub Pages for the repository using GitHub Actions as the publishing source.