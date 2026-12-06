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
- Catalogue links currently open Amazon product pages directly. Replace them with approved Associates links when available; prices and product images are intentionally omitted.
- The shared header links the landing page, catalogue, and guides. Its light/dark toggle is saved for future visits; catalogue artwork is original category illustration, not a photograph of the listed package.

## GitHub Pages

The workflow in `.github/workflows/static.yml` deploys the repository to GitHub Pages when changes are pushed to `main`. Enable GitHub Pages for the repository using GitHub Actions as the publishing source.