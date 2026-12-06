import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const CONFIG_PATH = resolve("site-config.js");

export function createSiteConfigSource(value) {
  const amazonPartnerTag = typeof value === "string" ? value.trim() : "";
  if (amazonPartnerTag && !/^[A-Za-z0-9_-]+$/.test(amazonPartnerTag)) {
    throw new Error("AMAZON_PARTNER_TAG contains unsupported characters.");
  }
  return `window.LAILA_SITE_CONFIG = Object.freeze(${JSON.stringify({ amazonPartnerTag })});\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve("scripts/write-site-config.mjs")) {
  const amazonPartnerTag = process.env.AMAZON_PARTNER_TAG || "";
  const source = createSiteConfigSource(amazonPartnerTag);
  writeFileSync(CONFIG_PATH, source, "utf8");
  console.log(amazonPartnerTag.trim()
    ? "[affiliate-links] Public affiliate link configuration generated."
    : "[affiliate-links] No partner tag configured; links will be direct product URLs.");
}
