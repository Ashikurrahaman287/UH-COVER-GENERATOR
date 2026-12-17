import test from "node:test";
import assert from "node:assert/strict";
import {
  activeFilterCount,
  buildSubmissionSearchOr,
  parseSubmissionQuery,
} from "../lib/admin/submissions-query.ts";

test("submission query parameters use safe defaults", () => {
  const params = parseSubmissionQuery({});
  assert.deepEqual(params, {
    view: "submissions", q: "", university: "", category: "", submissionType: "",
    fromDate: "", toDate: "", sort: "created_at", direction: "desc", page: 1, pageSize: 20,
  });
});

test("submission query parameters validate enums, dates, page and page size", () => {
  const params = parseSubmissionQuery({
    view: "directory", q: " Rahim ", university: "EWU", category: "category-id",
    type: "group", from: "2026-01-01", to: "2026-12-31", sort: "student_name",
    direction: "asc", page: "3", pageSize: "50",
  });
  assert.equal(params.view, "directory");
  assert.equal(params.q, "Rahim");
  assert.equal(params.submissionType, "group");
  assert.equal(params.sort, "student_name");
  assert.equal(params.direction, "asc");
  assert.equal(params.page, 3);
  assert.equal(params.pageSize, 50);
});

test("invalid query values fall back safely", () => {
  const params = parseSubmissionQuery({ type: "other", from: "not-a-date", sort: "drop table", page: "-2", pageSize: "999" });
  assert.equal(params.submissionType, "");
  assert.equal(params.fromDate, "");
  assert.equal(params.sort, "created_at");
  assert.equal(params.page, 1);
  assert.equal(params.pageSize, 20);
});

test("search expression includes supported fields and exact UUID reference", () => {
  const expression = buildSubmissionSearchOr("550e8400-e29b-41d4-a716-446655440000")!;
  assert.ok(expression.startsWith("id.eq.550e8400-e29b-41d4-a716-446655440000"));
  assert.ok(expression.includes("student_name.ilike"));
  assert.ok(expression.includes("course_code.ilike"));
});

test("search expression escapes PostgREST-sensitive characters", () => {
  const expression = buildSubmissionSearchOr("A,B_(C)%")!;
  assert.ok(expression.includes("A\\,B\\_\\(C\\)\\%"));
});

test("active filter count ignores defaults", () => {
  const params = parseSubmissionQuery({ q: "Rahim", type: "group", from: "2026-01-01" });
  assert.equal(activeFilterCount(params), 3);
});
