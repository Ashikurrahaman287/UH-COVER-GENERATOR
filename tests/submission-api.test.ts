import test from "node:test";
import assert from "node:assert/strict";
import { createSubmissionPayloadHash, submissionRequestSchema } from "../lib/submission-api.ts";

const individual = {
  universityId: "universal",
  universityName: "Universal Template",
  universityAcronym: "Universal",
  templateId: "uh-classic",
  department: "কম্পিউটার সায়েন্স",
  category: "Assignment",
  coverTitle: "ডেটা স্ট্রাকচার Project",
  courseTitle: "Data Structures",
  courseCode: "CSE 203",
  semester: "Spring 2026",
  section: "B",
  studentName: "রহিম উদ্দিন",
  studentId: "2024001",
  instructorName: "Dr Example",
  instructorDesignation: "Lecturer",
  submissionDate: "2026-12-17",
  additionalInformation: "",
  groupSubmission: false,
  groupMembers: [],
  consent: true,
  privacyPolicyVersion: "2026-12-17-v1",
};

test("valid individual submission accepts Unicode and consent", () => {
  assert.equal(submissionRequestSchema.safeParse(individual).success, true);
});

test("current privacy policy version is required", () => {
  const wrongVersion = { ...individual, privacyPolicyVersion: "old" };
  assert.equal(submissionRequestSchema.safeParse(wrongVersion).success, false);
});

test("privacy policy version is required", () => {
  const withoutVersion = { ...individual } as Partial<typeof individual>;
  delete withoutVersion.privacyPolicyVersion;
  assert.equal(submissionRequestSchema.safeParse(withoutVersion).success, false);
});

test("consent is required", () => {
  const withoutConsent = { ...individual } as Partial<typeof individual>;
  delete withoutConsent.consent;
  assert.equal(submissionRequestSchema.safeParse(withoutConsent).success, false);
});

test("valid group submission includes representative", () => {
  const result = submissionRequestSchema.safeParse({
    ...individual,
    universityId: "ewu",
    universityName: "East West University",
    universityAcronym: "EWU",
    templateId: "uh-group",
    groupSubmission: true,
    groupMembers: [
      { memberId: "1", name: "Rahim", studentId: "1", representative: true },
      { memberId: "2", name: "Karim", studentId: "2", representative: false },
    ],
  });
  assert.equal(result.success, true);
});

test("four additional professional Universal themes pass submission validation", () => {
  for (const templateId of [
    "uh-executive-academic",
    "uh-minimal-editorial",
    "uh-corporate-research",
    "uh-modern-engineering",
  ]) {
    assert.equal(submissionRequestSchema.safeParse({ ...individual, templateId }).success, true);
  }
});

test("invalid template and university references are rejected", () => {
  assert.equal(submissionRequestSchema.safeParse({ ...individual, templateId: "missing" }).success, false);
  assert.equal(submissionRequestSchema.safeParse({ ...individual, universityId: "missing" }).success, false);
});

test("excessive and incomplete fields are rejected", () => {
  assert.equal(submissionRequestSchema.safeParse({ ...individual, department: "" }).success, false);
  assert.equal(submissionRequestSchema.safeParse({ ...individual, coverTitle: "x".repeat(251) }).success, false);
});

test("payload hash is canonical and stable for idempotency", () => {
  const a = createSubmissionPayloadHash({ b: 2, a: { z: 1, y: 2 } });
  const b = createSubmissionPayloadHash({ a: { y: 2, z: 1 }, b: 2 });
  const c = createSubmissionPayloadHash({ b: 3, a: { z: 1, y: 2 } });
  assert.equal(a, b);
  assert.notEqual(a, c);
});

test("consent and policy version participate in idempotency payload", () => {
  const accepted = createSubmissionPayloadHash({ consent: true, privacyPolicyVersion: "2026-12-17-v1", coverTitle: "Test" });
  const retry = createSubmissionPayloadHash({ privacyPolicyVersion: "2026-12-17-v1", coverTitle: "Test", consent: true });
  const changedPolicy = createSubmissionPayloadHash({ consent: true, privacyPolicyVersion: "other", coverTitle: "Test" });
  assert.equal(accepted, retry);
  assert.notEqual(accepted, changedPolicy);
});
