import test from "node:test";
import assert from "node:assert/strict";
import { buildStudentDirectory } from "../lib/admin/directory.ts";

const submissions = [
  { id: "s1", student_name: "Rahim", student_id: "001", university_name_snapshot: "EWU", department: "CSE", created_at: "2026-12-01", submission_type: "individual" },
  { id: "s2", student_name: "Rahim", student_id: "001", university_name_snapshot: "EWU", department: "CSE", created_at: "2026-12-02", submission_type: "individual" },
  { id: "s3", student_name: "Rahim U", student_id: "001", university_name_snapshot: "EWU", department: "CSE", created_at: "2026-12-03", submission_type: "group" },
  { id: "s4", student_name: "Rahim", student_id: "001", university_name_snapshot: "DU", department: "CSE", created_at: "2026-12-04", submission_type: "individual" },
];

test("directory counts duplicate submissions once per person and submission", () => {
  const rows = buildStudentDirectory(submissions, []);
  const ewu = rows.find((row) => row.key === "ewu|001");
  assert.equal(ewu?.submissionCount, 3);
  assert.equal(ewu?.inconsistentNames, true);
});

test("directory does not merge the same identifier across universities", () => {
  const rows = buildStudentDirectory(submissions, []);
  assert.equal(rows.some((row) => row.key === "ewu|001"), true);
  assert.equal(rows.some((row) => row.key === "du|001"), true);
  assert.equal(rows.find((row) => row.key === "du|001")?.submissionCount, 1);
});

test("group members are included and repeated member rows do not inflate one submission", () => {
  const rows = buildStudentDirectory(submissions, [
    { submission_id: "s3", member_name: "Rahim U", member_student_id: "001" },
    { submission_id: "s3", member_name: "Karim", member_student_id: "002" },
  ]);
  assert.equal(rows.find((row) => row.key === "ewu|001")?.submissionCount, 3);
  assert.equal(rows.some((row) => row.key === "ewu|002" && row.submissionCount === 1), true);
});

test("the same name under multiple identifiers is visibly ambiguous", () => {
  const rows = buildStudentDirectory([
    { id: "one", student_name: "Same Person", student_id: "A1", university_name_snapshot: "EWU", created_at: "2026-12-01" },
    { id: "two", student_name: "Same Person", student_id: "A2", university_name_snapshot: "EWU", created_at: "2026-12-02" },
  ], []);
  for (const row of rows) {
    assert.equal(row.inconsistentIdentifiers, true);
    assert.deepEqual(row.associatedIdentifiers, ["A1", "A2"]);
  }
});

test("missing identifiers are omitted rather than accidentally merged", () => {
  const rows = buildStudentDirectory([
    { id: "missing-1", student_name: "Unknown", student_id: "", university_name_snapshot: "EWU", created_at: "2026-12-01" },
  ], []);
  assert.deepEqual(rows, []);
});
