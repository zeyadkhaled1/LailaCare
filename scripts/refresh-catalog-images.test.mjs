import test from "node:test";
import assert from "node:assert/strict";
import { chunkItems, getCatalogAsins, getPrimaryImageUrl } from "./refresh-catalog-images.mjs";

test("chunks catalogue ASINs into requests of at most ten", () => {
  const asins = Array.from({ length: 53 }, (_, index) => `B${String(index).padStart(9, "0")}`);
  const chunks = chunkItems(asins, 10);

  assert.deepEqual(chunks.map((chunk) => chunk.length), [10, 10, 10, 10, 10, 3]);
  assert.deepEqual(chunks.flat(), asins);
});

test("reads unique ASINs from the catalogue source", () => {
  assert.deepEqual(
    getCatalogAsins('const products = [{ asin: "B0DG6WZSJM" }, { asin: "B0BXB2CNQ3" }];'),
    ["B0DG6WZSJM", "B0BXB2CNQ3"]
  );
  assert.throws(() => getCatalogAsins('const products = [{ asin: "B0DG6WZSJM" }, { asin: "B0DG6WZSJM" }];'));
});

test("selects the largest valid Amazon-hosted image URL", () => {
  const image = getPrimaryImageUrl({
    images: {
      primary: {
        large: { url: "https://m.media-amazon.com/images/large.jpg" },
        medium: { url: "https://m.media-amazon.com/images/medium.jpg" }
      }
    }
  });
  assert.equal(image, "https://m.media-amazon.com/images/large.jpg");

  assert.equal(
    getPrimaryImageUrl({ images: { primary: { large: { url: "https://example.com/image.jpg" } } } }),
    undefined
  );
});
