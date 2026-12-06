import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST_PATH = resolve(ROOT, "catalog-images.json");
const MARKETPLACE = "www.amazon.eg";
const CREATORS_API_URL = "https://creatorsapi.amazon/catalog/v1/getItems";
const LWA_TOKEN_URL = "https://api.amazon.co.uk/auth/o2/token";

export function chunkItems(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

export function getCatalogAsins(source) {
  const asins = [...source.matchAll(/\basin:\s*"([A-Z0-9]{10})"/g)].map((match) => match[1]);
  const uniqueAsins = [...new Set(asins)];
  if (uniqueAsins.length === 0 || uniqueAsins.length !== asins.length) {
    throw new Error("Could not read a unique ASIN list from catalog.js.");
  }
  return uniqueAsins;
}

export function getPrimaryImageUrl(item) {
  const candidates = [
    item?.images?.primary?.large?.url,
    item?.images?.primary?.medium?.url,
    item?.images?.primary?.small?.url
  ];

  return candidates.find((candidate) => {
    if (typeof candidate !== "string") return false;
    try {
      const url = new URL(candidate);
      return url.protocol === "https:" &&
        (url.hostname === "media-amazon.com" || url.hostname.endsWith(".media-amazon.com"));
    } catch {
      return false;
    }
  });
}

function writeManifest(images) {
  writeFileSync(
    MANIFEST_PATH,
    `${JSON.stringify({ updatedAt: new Date().toISOString(), images }, null, 2)}\n`,
    "utf8"
  );
}

function setRefreshFailed(failed) {
  const outputPath = process.env.GITHUB_OUTPUT;
  if (outputPath) appendFileSync(outputPath, `refresh_failed=${failed}\n`, "utf8");
}

async function readJsonResponse(response, description) {
  if (!response.ok) {
    const details = (await response.text()).slice(0, 400);
    throw new Error(`${description} failed (${response.status}): ${details}`);
  }
  return response.json();
}

async function refreshImages() {
  const { CREATORS_API_CLIENT_ID, CREATORS_API_CLIENT_SECRET, AMAZON_PARTNER_TAG } = process.env;
  if (!CREATORS_API_CLIENT_ID || !CREATORS_API_CLIENT_SECRET || !AMAZON_PARTNER_TAG) {
    console.warn(
      "[catalog-images] Missing API secrets. Publishing the illustration fallback; configure CREATORS_API_CLIENT_ID, CREATORS_API_CLIENT_SECRET, and AMAZON_PARTNER_TAG to enable photos."
    );
    writeManifest({});
    setRefreshFailed(false);
    return;
  }

  try {
    const catalogSource = readFileSync(resolve(ROOT, "catalog.js"), "utf8");
    const asins = getCatalogAsins(catalogSource);
    const tokenResponse = await fetch(LWA_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "client_credentials",
        client_id: CREATORS_API_CLIENT_ID,
        client_secret: CREATORS_API_CLIENT_SECRET,
        scope: "creatorsapi::default"
      }),
      signal: AbortSignal.timeout(30000)
    });
    const tokenData = await readJsonResponse(tokenResponse, "Creators API token request");
    if (typeof tokenData.access_token !== "string" || !tokenData.access_token) {
      throw new Error("Creators API token response did not contain an access token.");
    }

    const images = {};
    for (const itemIds of chunkItems(asins, 10)) {
      const itemsResponse = await fetch(CREATORS_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          "Content-Type": "application/json",
          "x-marketplace": MARKETPLACE
        },
        body: JSON.stringify({
          itemIds,
          itemIdType: "ASIN",
          marketplace: MARKETPLACE,
          partnerTag: AMAZON_PARTNER_TAG,
          resources: [
            "images.primary.large",
            "images.primary.medium",
            "images.primary.small"
          ]
        }),
        signal: AbortSignal.timeout(30000)
      });
      const itemsData = await readJsonResponse(itemsResponse, "Creators API GetItems request");
      const items = itemsData?.itemsResult?.items ?? [];
      if (!Array.isArray(items)) {
        throw new Error("Creators API GetItems response contained an invalid items list.");
      }

      for (const item of items) {
        const imageUrl = getPrimaryImageUrl(item);
        if (imageUrl && typeof item.asin === "string") images[item.asin] = imageUrl;
      }
    }

    if (Object.keys(images).length === 0) {
      throw new Error("Creators API returned no usable product images.");
    }

    writeManifest(images);
    const missingCount = asins.length - Object.keys(images).length;
    console.log(`[catalog-images] Refreshed ${Object.keys(images).length} of ${asins.length} product images.`);
    if (missingCount > 0) {
      console.warn(`[catalog-images] ${missingCount} products have no API image and will use illustrations.`);
    }
    setRefreshFailed(false);
  } catch (error) {
    console.error("[catalog-images] Refresh failed; deploying the illustration fallback.", error);
    writeManifest({});
    setRefreshFailed(true);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await refreshImages();
}
