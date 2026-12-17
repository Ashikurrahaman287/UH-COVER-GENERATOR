import test from "node:test";
import assert from "node:assert/strict";
import {
  A4_PNG_HEIGHT,
  A4_PNG_WIDTH,
  createExportFilename,
  sanitizeFilenamePart,
} from "../lib/export-config.ts";

test("export PNG dimensions meet the high-resolution A4 target", () => {
  assert.equal(A4_PNG_WIDTH, 2480);
  assert.equal(A4_PNG_HEIGHT, 3508);
  assert.ok(A4_PNG_WIDTH >= 2480);
  assert.ok(A4_PNG_HEIGHT >= 3508);
});

test("export filename includes university and category but not student identifiers", () => {
  assert.equal(createExportFilename("EWU", "Assignment", "pdf"), "UH-Cover-EWU-Assignment.pdf");
  assert.equal(createExportFilename("Universal", "Lab Report", "png"), "UH-Cover-Universal-Lab-Report.png");
});

test("filename parts sanitize unsafe and Unicode-only text", () => {
  assert.equal(sanitizeFilenamePart("BRAC University / 2026"), "BRAC-University-2026");
  assert.equal(sanitizeFilenamePart("বাংলা"), "Cover");
});
