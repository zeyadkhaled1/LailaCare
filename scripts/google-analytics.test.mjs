import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function getHtmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return getHtmlFiles(path);
    return entry.isFile() && entry.name.endsWith(".html") ? [path] : [];
  });
}

test("all site pages load the shared Google Analytics tag exactly once", () => {
  const pages = getHtmlFiles(root);
  assert.equal(pages.length, 14);

  for (const page of pages) {
    const source = readFileSync(page, "utf8");
    const relativeAsset = relative(dirname(page), join(root, "google-analytics.js")).replaceAll("\\", "/");
    assert.equal(source.split("google-analytics.js").length - 1, 1, `${relative(page, root)} includes one tag loader`);
    assert.ok(
      source.includes(`<script defer src="${relativeAsset}"></script>`),
      `${relative(page, root)} loads the tag loader from the correct path`
    );
  }
});

test("Dear Hydration landing page tracks Amazon and Telegram clicks", () => {
  const pageSource = readFileSync(join(root, "dear-hydration-gel.html"), "utf8");
  const trackingSource = readFileSync(join(root, "dear-hydration-gel.js"), "utf8");

  assert.match(pageSource, /B0DVCJSHQT/);
  assert.match(pageSource, /https:\/\/t\.me\/LailaCare/);
  assert.match(trackingSource, /amazon_outbound_click/);
  assert.match(trackingSource, /telegram_join_click/);
});

test("GA4 bootstrap queues events and configures the measurement ID directly", () => {
  const source = readFileSync(join(root, "google-analytics.js"), "utf8");
  assert.match(source, /window\.dataLayer = window\.dataLayer \|\| \[\]/);
  assert.match(source, /window\.gtag\("js", new Date\(\)\)/);
  assert.match(source, /window\.gtag\("config", "G-Q03MKLE6JC"\)/);
  assert.match(source, /gtag\/js\?id=G-Q03MKLE6JC/);
});

test("homepage and catalogue send product clicks using the ASIN for aggregation", () => {
  const homepageSource = readFileSync(join(root, "app.js"), "utf8");
  const catalogueSource = readFileSync(join(root, "catalog.js"), "utf8");

  assert.match(homepageSource, /cta\.dataset\.productId = product\.asin/);
  assert.match(catalogueSource, /link\.dataset\.productId = product\.asin/);
  assert.match(homepageSource, /"amazon_outbound_click"/);
  assert.match(catalogueSource, /"amazon_outbound_click"/);
  assert.match(homepageSource, /link_location: ctaLink\.dataset\.linkLocation/);
  assert.match(catalogueSource, /link_location: ctaLink\.dataset\.linkLocation/);
});
