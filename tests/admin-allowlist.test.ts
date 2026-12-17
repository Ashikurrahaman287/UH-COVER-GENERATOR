import test from "node:test";
import assert from "node:assert/strict";
import { ADMIN_EMAILS, isAuthorizedAdminEmail, normalizeAdminEmail } from "../lib/admin/allowlist.ts";

test("admin allowlist contains exactly the three authorized administrators", () => {
  assert.deepEqual([...ADMIN_EMAILS], [
    "jannat@undergraduatehub.com",
    "ashik@undergraduatehub.com",
    "nishuthetomlover@gmail.com",
  ]);
});

test("admin email normalization is consistent", () => {
  assert.equal(normalizeAdminEmail("  JANNAT@UNDERGRADUATEHUB.COM  "), "jannat@undergraduatehub.com");
  assert.equal(normalizeAdminEmail(" ashik@undergraduatehub.com "), "ashik@undergraduatehub.com");
});

test("all allowlisted administrators are authorized", () => {
  for (const email of ADMIN_EMAILS) assert.equal(isAuthorizedAdminEmail(email.toUpperCase()), true);
});

test("non-allowlisted and missing emails are denied", () => {
  assert.equal(isAuthorizedAdminEmail("other@example.com"), false);
  assert.equal(isAuthorizedAdminEmail(""), false);
  assert.equal(isAuthorizedAdminEmail(undefined), false);
});
