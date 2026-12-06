import test from "node:test";
import assert from "node:assert/strict";
import { createSiteConfigSource } from "./write-site-config.mjs";

test("generates public configuration with a partner tag", () => {
  assert.equal(
    createSiteConfigSource("sample-21"),
    'window.LAILA_SITE_CONFIG = Object.freeze({"amazonPartnerTag":"sample-21"});\n'
  );
});

test("generates an untagged configuration when no partner tag is set", () => {
  assert.equal(
    createSiteConfigSource(""),
    'window.LAILA_SITE_CONFIG = Object.freeze({"amazonPartnerTag":""});\n'
  );
});

test("rejects partner tags containing unsupported characters", () => {
  assert.throws(() => createSiteConfigSource('tag";alert(1)//'));
});
