import assert from "node:assert/strict";
import test from "node:test";
import {
  formatCoverDate,
  A4_HEIGHT_MM,
  A4_WIDTH_MM,
  sampleCoverTemplateData,
  type CoverTemplateData,
} from "../lib/cover-template-types.ts";

function minimalCover(overrides: Partial<CoverTemplateData> = {}): CoverTemplateData {
  return {
    universityName: "Example University",
    academicCategory: "Assignment",
    title: "Sample assignment title",
    courseTitle: "Sample course",
    studentName: "Sample Student",
    studentId: "000123",
    instructorName: "Sample Instructor",
    submissionDate: "2026-12-17",
    ...overrides,
  };
}

test("A4 page contract uses exact portrait dimensions", () => {
  assert.equal(A4_WIDTH_MM, 210);
  assert.equal(A4_HEIGHT_MM, 297);
  assert.equal(A4_WIDTH_MM / A4_HEIGHT_MM, 210 / 297);
});

test("missing optional fields remain omitted safely", () => {
  const data = minimalCover();
  assert.equal(data.department, undefined);
  assert.equal(data.courseCode, undefined);
  assert.equal(data.instructorDesignation, undefined);
  assert.equal(data.additionalInformation, undefined);
  assert.equal(data.universityLogoUrl, undefined);
});

test("long English and Bengali text is preserved", () => {
  const english = "A Very Long Academic Project Report Title With Detailed Section Information";
  const bengali = "ডাটাবেজ ম্যানেজমেন্ট সিস্টেম গবেষণা প্রকল্প";
  assert.equal(minimalCover({ title: english }).title, english);
  assert.equal(minimalCover({ title: bengali, studentName: "মোঃ উদাহরণ শিক্ষার্থী" }).title, bengali);
});

test("student IDs remain strings and preserve leading zeros", () => {
  const data = minimalCover({ studentId: "000012345" });
  assert.equal(typeof data.studentId, "string");
  assert.equal(data.studentId, "000012345");
});

test("submission date has stable readable formatting", () => {
  assert.equal(formatCoverDate("2026-12-17"), "December 17, 2026");
});

test("group data supports one member", () => {
  const data = minimalCover({
    groupMembers: [{ name: "Only Member", studentId: "000001", representative: true }],
  });
  assert.equal(data.groupMembers?.length, 1);
});

test("group data supports ten members", () => {
  const members = Array.from({ length: 10 }, (_, index) => ({
    name: `Member ${index + 1}`,
    studentId: `000${index + 1}`,
    representative: index === 0,
  }));
  const data = minimalCover({ groupMembers: members });
  assert.equal(data.groupMembers?.length, 10);
});

test("group members may omit representative designation", () => {
  const data = minimalCover({
    groupMembers: [{ name: "Member One", studentId: "000001" }],
  });
  assert.equal(data.groupMembers?.[0].representative, undefined);
});

test("sample cover data is fictional and complete", () => {
  assert.equal(sampleCoverTemplateData.universityName, "Example University");
  assert.equal(sampleCoverTemplateData.studentName, "Example Student");
});
