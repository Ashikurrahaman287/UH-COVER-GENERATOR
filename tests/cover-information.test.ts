import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  coverInformationSchema,
  isTemplateCompatible,
  normalizeCoverInformation,
  toCoverTemplateData,
} from "../lib/cover-information.ts";
import { findTemplateById } from "../lib/templates.ts";
import { toLivePreviewData } from "../lib/live-preview-data.ts";
import { universities } from "../lib/universities.ts";

function validInformation() {
  return {
    universityId: "ewu",
    universityName: "East West University",
    universityAcronym: "EWU",
    templateId: "uh-classic",
    department: "Department of Computer Science",
    category: "Assignment" as const,
    coverTitle: "Database Assignment",
    courseTitle: "Database Management Systems",
    courseCode: "CSE 310",
    semester: "Fall 2026",
    section: "A",
    studentName: "মোঃ উদাহরণ",
    studentId: "000123",
    instructorName: "Example Instructor",
    instructorDesignation: "Lecturer",
    submissionDate: "2026-12-17",
    additionalInformation: "",
    groupSubmission: false,
    groupMembers: [],
  };
}

test("valid editor data passes validation", () => {
  const parsed = coverInformationSchema.safeParse(validInformation());
  assert.equal(parsed.success, true);
});

test("required fields reject empty and whitespace values", () => {
  const result = coverInformationSchema.safeParse({
    ...validInformation(), department: "   ", studentName: "", studentId: "  ", submissionDate: "",
  });
  assert.equal(result.success, false);
});

test("Bangla and English Unicode names are accepted", () => {
  assert.equal(coverInformationSchema.safeParse(validInformation()).success, true);
  assert.equal(coverInformationSchema.safeParse({ ...validInformation(), studentName: "Example Student", instructorName: "উদাহরণ শিক্ষক" }).success, true);
});

test("invalid and valid dates are distinguished", () => {
  assert.equal(coverInformationSchema.safeParse({ ...validInformation(), submissionDate: "2026-02-30" }).success, false);
  assert.equal(coverInformationSchema.safeParse({ ...validInformation(), submissionDate: "2026-12-17" }).success, true);
});

test("maximum character limits are enforced", () => {
  assert.equal(coverInformationSchema.safeParse({ ...validInformation(), coverTitle: "x".repeat(251) }).success, false);
  assert.equal(coverInformationSchema.safeParse({ ...validInformation(), additionalInformation: "x".repeat(501) }).success, false);
});

test("group mode requires at least one member and exactly one representative", () => {
  const emptyGroup = coverInformationSchema.safeParse({
    ...validInformation(),
    groupSubmission: true,
    groupMembers: [],
  });
  assert.equal(emptyGroup.success, false);

  const twoRepresentatives = coverInformationSchema.safeParse({
    ...validInformation(),
    groupSubmission: true,
    groupMembers: [
      { memberId: "m1", name: "Member One", studentId: "001", representative: true },
      { memberId: "m2", name: "Member Two", studentId: "002", representative: true },
    ],
  });
  assert.equal(twoRepresentatives.success, false);

  const validGroup = coverInformationSchema.safeParse({
    ...validInformation(),
    groupSubmission: true,
    groupMembers: [
      { memberId: "m1", name: "Member One", studentId: "001", representative: true },
      { memberId: "m2", name: "Member Two", studentId: "002", representative: false },
    ],
  });
  assert.equal(validGroup.success, true);
});

test("group mode rejects 11 members and duplicate members", () => {
  const ten = Array.from({ length: 10 }, (_, index) => ({
    memberId: `m${index + 1}`,
    name: `Member ${index + 1}`,
    studentId: `00${index + 1}`,
    representative: index === 0,
  }));
  assert.equal(coverInformationSchema.safeParse({ ...validInformation(), groupSubmission: true, groupMembers: ten }).success, true);

  const eleven = [...ten, { memberId: "m11", name: "Member 11", studentId: "0011", representative: false }];
  assert.equal(coverInformationSchema.safeParse({ ...validInformation(), groupSubmission: true, groupMembers: eleven }).success, false);

  const duplicate = coverInformationSchema.safeParse({
    ...validInformation(),
    groupSubmission: true,
    groupMembers: [
      { memberId: "m1", name: "Member One", studentId: "001", representative: true },
      { memberId: "m2", name: "Member One", studentId: "001", representative: false },
    ],
  });
  assert.equal(duplicate.success, false);
});

test("disabling group mode excludes stale group members", () => {
  const parsed = coverInformationSchema.parse({
    ...validInformation(),
    groupSubmission: false,
    groupMembers: [{ memberId: "m1", name: "Stale Member", studentId: "001", representative: true }],
  });
  assert.deepEqual(normalizeCoverInformation(parsed).groupMembers, []);
});

test("completed information converts directly to renderer data", () => {
  const parsed = coverInformationSchema.parse({
    ...validInformation(),
    groupSubmission: true,
    groupMembers: [{ memberId: "m1", name: "Member One", studentId: "000001", representative: true }],
  });
  const data = toCoverTemplateData(parsed);

  assert.equal(data.universityName, "East West University");
  assert.equal(data.universityAcronym, "EWU");
  assert.equal(data.title, parsed.coverTitle);
  assert.equal(data.studentId, "000123");
  assert.equal(data.groupMembers?.length, 1);
  assert.equal(data.groupMembers?.[0].representative, true);
});

test("hidden group data is excluded from renderer data", () => {
  const parsed = coverInformationSchema.parse({
    ...validInformation(),
    groupSubmission: false,
    groupMembers: [{ memberId: "m1", name: "Stale Member", studentId: "000001", representative: true }],
  });
  const data = toCoverTemplateData(normalizeCoverInformation(parsed));
  assert.equal(data.groupMembers, undefined);
});

test("live preview uses useful placeholders for incomplete values", () => {
  const data = toLivePreviewData({
    universityId: "ewu",
    universityName: "East West University",
    universityAcronym: "EWU",
    templateId: "uh-classic",
    department: "",
    category: "Assignment",
    coverTitle: "",
    courseTitle: "",
    studentName: "",
    studentId: "",
    instructorName: "",
    submissionDate: "",
    groupSubmission: false,
    groupMembers: [],
  }, "East West University", "EWU");

  assert.equal(data.title, "Assignment Title");
  assert.equal(data.studentName, "Student Name");
  assert.equal(data.groupMembers, undefined);
});

test("live preview and completion use the same converter for real values", () => {
  const parsed = coverInformationSchema.parse({
    ...validInformation(),
    groupSubmission: true,
    groupMembers: [{ memberId: "m1", name: "Member One", studentId: "000001", representative: true }],
  });
  const university = universities.find((item) => item.id === parsed.universityId)!;
  const completed = toCoverTemplateData(parsed);
  const live = toLivePreviewData(parsed, university.name, university.shortName ?? "");

  assert.deepEqual(live, completed);
});

test("live preview preserves representative and group member values", () => {
  const data = toLivePreviewData({
    universityId: "ewu",
    universityName: "East West University",
    templateId: "uh-group",
    department: "CSE",
    category: "Assignment",
    coverTitle: "Group Project",
    courseTitle: "Database Systems",
    studentName: "",
    studentId: "",
    instructorName: "",
    submissionDate: "2026-12-17",
    groupSubmission: true,
    groupMembers: [
      { memberId: "m1", name: "Member One", studentId: "001", representative: true },
      { memberId: "m2", name: "Member Two", studentId: "002", representative: false },
    ],
  }, "East West University", "EWU");

  assert.equal(data.groupMembers?.length, 2);
  assert.equal(data.groupMembers?.[0].representative, true);
  assert.equal(data.groupMembers?.[1].representative, false);
});

test("Universal and compatible university-specific templates validate", () => {
  assert.equal(isTemplateCompatible(findTemplateById("uh-classic"), "ewu"), true);
  assert.equal(isTemplateCompatible(findTemplateById("ewu-university"), "ewu"), true);
  assert.equal(isTemplateCompatible(findTemplateById("ewu-university"), "bracu"), false);
  assert.equal(isTemplateCompatible(findTemplateById("missing-template"), "ewu"), false);
});

test("privacy consent is export-triggered instead of always visible in the editor", () => {
  const source = readFileSync("app/create/cover-editor.tsx", "utf8");
  assert.equal(source.includes('setExportConsentOpen(true)'), true);
  assert.equal(source.includes('This is a preview, not the exported final document.'), false);
  assert.equal(source.includes('checked={submissionConsent}'), false);
});
