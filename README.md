# Laila Care

Static Arabic skincare curation site built with HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Local preview

Open `index.html` in a browser. The product cards are rendered from the `PRODUCTS` array near the top of `app.js`.

## Product and guide content

- Amazon product links on the homepage and catalogue are generated automatically from each ASIN using the `AMAZON_PARTNER_TAG` GitHub Actions repository variable; no per-product SiteStripe links are needed. They use Amazon.eg's documented simple-link format (`/dp/{ASIN}/ref=nosim?tag=YOURASSOCIATEID`). The tag is public and is not an API credential. Tagged links do not earn commissions until the Associates account is approved.
- Review product titles, ratings, review counts, images, and claims against the current product listings before publishing.
- The homepage links to the guide index at `guides/index.html`; each guide is an independent static HTML page in `guides/`.
- The guide articles are drafts. Review them and keep the source links and publication dates accurate.
- The catalogue is at `catalog.html`; its `catalog.js` list contains products observed in the first 100 Facial Skin Care bestseller positions with ratings above 4. Rankings and ratings are a static snapshot, not live data.
- Homepage and catalogue product links use the same configured tracking ID; without it, they open untagged product pages. Prices are intentionally omitted.
- Catalogue images are refreshed from the Amazon Creators API by the Pages workflow every 12 hours. Configure the GitHub Actions repository secrets `CREATORS_API_CLIENT_ID` and `CREATORS_API_CLIENT_SECRET`, plus the repository variable `AMAZON_PARTNER_TAG` for Amazon.eg. Without API credentials, the catalogue uses its original category illustrations.
- The browser stops displaying image URLs after 23 hours and falls back to illustrations. GitHub scheduled runs can be delayed; check the Actions run status if photos disappear.
- `affiliate-product-links.csv` is an optional ASIN reference list; the live catalogue links are tagged automatically.
- The shared header links the landing page, catalogue, and guides. Its light/dark toggle is saved for future visits; original catalogue illustrations appear whenever fresh API photos are unavailable.

## Site identity and search metadata

- The supplied illustration is used for the browser favicon, mobile home-screen icon, and header brand mark.
- Each page includes a canonical URL and social-sharing metadata; the homepage includes `WebSite` structured data.
- `robots.txt` points crawlers to `sitemap.xml`. Add the sitemap URL to Google Search Console after the latest site changes are published.

## Analytics

- The Google tag container `GTM-5K375834` is loaded on every page by `google-tag.js`.
- The GTM container must have a published Google tag connected to a GA4 Measurement ID for page visits to appear in Analytics. Homepage and catalogue product links queue `amazon_outbound_click` with the ASIN as `product_id`, plus `product_name`, `link_url`, and `link_location`; configure a matching custom-event trigger and GA4 Event tag in GTM to report them. Register `product_id` as an event-scoped custom dimension in GA4 to break click counts down by item.

## GitHub Pages

The workflow in `.github/workflows/static.yml` deploys the repository to GitHub Pages when changes are pushed to `main`. Enable GitHub Pages for the repository using GitHub Actions as the publishing source.