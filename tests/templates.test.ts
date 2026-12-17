import assert from "node:assert/strict";
import test from "node:test";
import { universalTemplateRendererIds } from "../lib/template-renderer-ids.ts";
import {
  academicCategories,
  canSelectTemplate,
  coverTemplates,
  createTemplateSelectionHandoff,
  filterTemplatesByCategory,
  filterTemplatesByScope,
  filterTemplatesByStatus,
  filterTemplatesByUniversity,
  findTemplateById,
  getTemplates,
  normalizeTemplateSearch,
  searchTemplates,
  supportsGroupSubmission,
  validateTemplateRegistry,
} from "../lib/templates.ts";

test("registry contains thirteen Universal and ten university-specific templates", () => {
  assert.equal(filterTemplatesByScope("universal").length, 13);
  assert.equal(filterTemplatesByScope("university-specific").length, 10);
  assert.equal(getTemplates().length, 23);
});

test("template IDs are unique", () => {
  const ids = coverTemplates.map((template) => template.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("all thirteen Universal and ten university-specific templates are available", () => {
  assert.equal(coverTemplates.every((template) => template.status === "available"), true);
  assert.equal(coverTemplates.every((template) => Boolean(template.rendererKey)), true);
});

test("registry metadata, categories, statuses, and university IDs are valid", () => {
  assert.deepEqual(validateTemplateRegistry(), []);
});

test("academic categories include all required values", () => {
  assert.deepEqual([...academicCategories], [
    "Assignment",
    "Lab Report",
    "Term Paper",
    "Research Paper",
    "Project Report",
    "Presentation",
    "Case Study",
    "Other",
  ]);
});

test("renderer registry contract contains the Universal theme IDs", () => {
  assert.deepEqual([...universalTemplateRendererIds], [
    "uh-classic",
    "uh-modern",
    "uh-professional",
    "uh-technical",
    "uh-research",
    "uh-group",
    "uh-academic-formal",
    "uh-editorial",
    "uh-grid",
    "uh-executive-academic",
    "uh-minimal-editorial",
    "uh-corporate-research",
    "uh-modern-engineering",
  ]);
  assert.equal(new Set(universalTemplateRendererIds).size, 13);
});

test("findTemplateById handles valid and invalid IDs safely", () => {
  assert.equal(findTemplateById(" UH-CLASSIC ")?.id, "uh-classic");
  assert.equal(findTemplateById("missing-template"), undefined);
  assert.equal(findTemplateById("  "), undefined);
});

test("search normalizes case and whitespace", () => {
  assert.equal(normalizeTemplateSearch("  UH   CLASSIC  "), "uh classic");
  assert.equal(searchTemplates("  MODERN ").some((template) => template.id === "uh-modern"), true);
  assert.equal(searchTemplates("technical structured").some((template) => template.id === "uh-technical"), true);
  assert.equal(searchTemplates("no matching template").length, 0);
  assert.equal(searchTemplates("East West").some((template) => template.id === "ewu-university"), true);
  assert.equal(searchTemplates("EWU").some((template) => template.id === "ewu-university"), true);
  assert.equal(searchTemplates("BRACU").some((template) => template.id === "bracu-university"), true);
});

test("search finds template descriptions", () => {
  assert.equal(searchTemplates("team-oriented").some((template) => template.id === "uh-group"), true);
});

test("scope, category, status, and university filters work", () => {
  assert.equal(filterTemplatesByScope("universal").length, 13);
  assert.equal(filterTemplatesByScope("university-specific").length, 10);
  assert.equal(filterTemplatesByCategory("Lab Report").length >= 1, true);
  assert.equal(filterTemplatesByStatus("coming-soon").length, 0);
  assert.equal(filterTemplatesByStatus("available").length, 23);
  assert.equal(filterTemplatesByUniversity("ewu").length, 14);
});

test("group support and selection eligibility are explicit", () => {
  assert.equal(supportsGroupSubmission(findTemplateById("uh-group")!), true);
  assert.equal(canSelectTemplate(findTemplateById("uh-classic")), true);

  const availableTemplate = { ...findTemplateById("uh-classic")!, status: "available" as const };
  assert.equal(canSelectTemplate(availableTemplate), true);

  const disabledTemplate = { ...findTemplateById("uh-classic")!, status: "disabled" as const };
  assert.equal(canSelectTemplate(disabledTemplate), false);
});

test("selection handoff preserves university selection and rejects unavailable templates", () => {
  const originalRegistryTemplate = coverTemplates.find((template) => template.id === "uh-classic")!;

  assert.deepEqual(createTemplateSelectionHandoff(" UH-CLASSIC ", "ewu"), {
    templateId: "uh-classic",
    universityId: "ewu",
  });

  originalRegistryTemplate.status = "coming-soon";
  assert.equal(createTemplateSelectionHandoff("uh-classic", "ewu"), null);
  originalRegistryTemplate.status = "available";
});
