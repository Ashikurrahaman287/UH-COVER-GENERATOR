import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);

test("next config defines core security headers", () => {
  const config = readFileSync(new URL("next.config.ts", root), "utf8");
  for (const header of [
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
    "Content-Security-Policy",
  ]) assert.ok(config.includes(header), `missing ${header}`);
});

test("env example keeps local env ignored and template tracked", () => {
  const gitignore = readFileSync(new URL(".gitignore", root), "utf8");
  assert.match(gitignore, /^\.env\*$/m);
  assert.match(gitignore, /^!\.env\.example$/m);
});

test("env example secrets do not use public prefix", () => {
  const env = readFileSync(new URL(".env.example", root), "utf8");
  assert.match(env, /^SUPABASE_SECRET_KEY=/m);
  assert.doesNotMatch(env.split("\n").find((line) => line.startsWith("SUPABASE_SECRET_KEY=")) ?? "", /^NEXT_PUBLIC_/);
});
