import test from "node:test";
import assert from "node:assert/strict";
import { LOGO_MAX_BYTES, validateLogoFile } from "../lib/logo-upload.ts";

test("logo upload accepts supported image types", () => {
  assert.equal(validateLogoFile({ type: "image/png", size: 100 }), null);
  assert.equal(validateLogoFile({ type: "image/jpeg", size: 100 }), null);
  assert.equal(validateLogoFile({ type: "image/webp", size: 100 }), null);
});

test("logo upload rejects unsupported types", () => {
  assert.match(validateLogoFile({ type: "image/svg+xml", size: 100 }) ?? "", /PNG|JPG|WebP/);
});

test("logo upload rejects oversized files", () => {
  assert.match(validateLogoFile({ type: "image/png", size: LOGO_MAX_BYTES + 1 }) ?? "", /2 MB/);
});
