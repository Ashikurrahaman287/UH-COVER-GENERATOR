import assert from "node:assert/strict";
import test from "node:test";
import { universities } from "../lib/universities.ts";
import {
  getUniversityTemplateById,
  getUniversityTemplatesByUniversityId,
  universityTemplates,
  validateUniversityTemplateRegistry,
} from "../lib/university-template-registry.ts";

const expectedIds = [
  "ewu-university",
  "bracu-university",
  "nsu-university",
  "aiub-university",
  "iub-university",
  "uiu-university",
  "du-university",
  "bup-university",
  "ju-university",
  "jnu-university",
];

test("registry contains exactly ten university-specific templates", () => {
  assert.deepEqual(universityTemplates.map((template) => template.id), expectedIds);
  assert.equal(universityTemplates.length, 10);
});

test("all university template IDs are unique", () => {
  assert.equal(new Set(universityTemplates.map((template) => template.id)).size, 10);
});

test("all university references resolve to stable directory IDs", () => {
  const universityIds = new Set(universities.filter((university) => university.kind === "university").map((university) => university.id));
  assert.equal(universityTemplates.every((template) => universityIds.has(template.universityId)), true);
  assert.deepEqual(validateUniversityTemplateRegistry(), []);
});

test("only the ten preserved universities have dedicated available templates", () => {
  const priorityIds = ["ewu", "bracu", "nsu", "aiub", "iub", "uiu", "du", "bup", "ju", "jnu"];
  for (const university of universities.filter((item) => item.kind === "university")) {
    const matches = getUniversityTemplatesByUniversityId(university.id);
    if (priorityIds.includes(university.id)) {
      assert.equal(matches.length, 1);
      assert.equal(matches[0].status, "available");
    } else {
      assert.equal(matches.length, 0);
    }
  }
});

test("every university template is identified as UH-original", () => {
  assert.equal(universityTemplates.every((template) => template.designOrigin === "uh-original"), true);
  assert.equal(universityTemplates.every((template) => !template.logoAssetRef), true);
  assert.equal(universityTemplates.every((template) => !template.officialGuidelineUrl), true);
});

test("lookup handles valid and invalid IDs safely", () => {
  assert.equal(getUniversityTemplateById(" EWU-UNIVERSITY ")?.universityId, "ewu");
  assert.equal(getUniversityTemplateById("missing-university-template"), undefined);
});

test("all university templates support group submissions and common categories", () => {
  assert.equal(universityTemplates.every((template) => template.supportsGroupSubmission), true);
  assert.equal(universityTemplates.every((template) => template.categories.includes("Assignment")), true);
  assert.equal(universityTemplates.every((template) => template.categories.includes("Other")), true);
});
