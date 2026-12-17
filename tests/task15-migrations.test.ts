import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

test("Task 15 migration includes all UGC university records", () => {
  const sql = readFileSync("supabase/migrations/202612170005_task15_ugc_directory.sql", "utf8");
  assert.equal((sql.match(/true, 'unclear', \d+\)/g) ?? []).length, 181);
  assert.equal(sql.includes("listing_status"), true);
});

test("Task 15 migration registers all four professional Universal themes", () => {
  const sql = readFileSync("supabase/migrations/202612170005_task15_ugc_directory.sql", "utf8");
  for (const templateId of [
    "uh-executive-academic",
    "uh-minimal-editorial",
    "uh-corporate-research",
    "uh-modern-engineering",
  ]) {
    assert.equal(sql.includes(templateId), true);
  }
});
