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

test("all site pages load the shared Google tag exactly once", () => {
  const pages = getHtmlFiles(root);
  assert.equal(pages.length, 13);

  for (const page of pages) {
    const source = readFileSync(page, "utf8");
    const relativeAsset = relative(dirname(page), join(root, "google-tag.js")).replaceAll("\\", "/");
    assert.equal(source.split("google-tag.js").length - 1, 1, `${relative(page, root)} includes one tag loader`);
    assert.ok(
      source.includes(`<script defer src="${relativeAsset}"></script>`),
      `${relative(page, root)} loads the tag loader from the correct path`
    );
  }
});

test("Google tag bootstrap queues events and loads the configured GTM container", () => {
  const source = readFileSync(join(root, "google-tag.js"), "utf8");
  assert.match(source, /window\.dataLayer = window\.dataLayer \|\| \[\]/);
  assert.match(source, /window\.gtag\("js", new Date\(\)\)/);
  assert.match(source, /gtm\.js\?id=GTM-5K375834/);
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
