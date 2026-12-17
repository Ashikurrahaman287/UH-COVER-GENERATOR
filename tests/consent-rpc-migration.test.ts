import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const consentMigration = readFileSync(new URL("supabase/migrations/202612170003_task14_privacy_consent.sql", root), "utf8");
const rpcMigration = readFileSync(new URL("supabase/migrations/202612170004_task14_consent_rpc.sql", root), "utf8");

test("consent migration adds nullable columns without backfilling old submissions", () => {
  assert.match(consentMigration, /privacy_policy_version text/);
  assert.match(consentMigration, /consent_at timestamptz/);
  assert.doesNotMatch(consentMigration, /update\s+public\.cover_submissions/i);
});

test("consent RPC accepts supported policy and generates consent timestamp server-side", () => {
  assert.match(rpcMigration, /p_consent boolean/);
  assert.match(rpcMigration, /p_privacy_policy_version text/);
  assert.match(rpcMigration, /'2026-12-17-v1'/);
  assert.match(rpcMigration, /consent_at[\s\S]*now\(\)/i);
});

test("consent RPC rejects missing consent and unsupported policy", () => {
  assert.match(rpcMigration, /CONSENT_REQUIRED/);
  assert.match(rpcMigration, /UNSUPPORTED_PRIVACY_POLICY_VERSION/);
});

test("consent RPC preserves idempotency and service-role-only execution", () => {
  assert.match(rpcMigration, /IDEMPOTENCY_KEY_CONFLICT/);
  assert.match(rpcMigration, /drop function if exists public\.submit_cover_submission\(jsonb, uuid, text\)/i);
  assert.match(rpcMigration, /grant execute[^;]*to service_role/i);
  assert.match(rpcMigration, /revoke execute[^;]*from anon, authenticated/i);
});
