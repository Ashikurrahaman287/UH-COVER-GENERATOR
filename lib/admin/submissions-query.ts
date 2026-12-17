export const SUBMISSION_SORT_FIELDS = [
  "created_at",
  "submission_date",
  "student_name",
  "university_name_snapshot",
  "assignment_title",
] as const;

export type SubmissionSortField = (typeof SUBMISSION_SORT_FIELDS)[number];

export type SubmissionQueryParams = {
  view: "submissions" | "directory";
  q: string;
  university: string;
  category: string;
  submissionType: "" | "individual" | "group";
  fromDate: string;
  toDate: string;
  sort: SubmissionSortField;
  direction: "asc" | "desc";
  page: number;
  pageSize: number;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function parseSubmissionQuery(searchParams: Record<string, string | string[] | undefined>): SubmissionQueryParams {
  const scalar = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] ?? "" : value ?? "";
  const view = scalar(searchParams.view) === "directory" ? "directory" : "submissions";
  const requestedSort = scalar(searchParams.sort);
  const sort = (SUBMISSION_SORT_FIELDS as readonly string[]).includes(requestedSort)
    ? requestedSort as SubmissionSortField
    : "created_at";
  const requestedDirection = scalar(searchParams.direction);
  const direction = requestedDirection === "asc" ? "asc" : "desc";
  const requestedPage = Number.parseInt(scalar(searchParams.page), 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const requestedPageSize = Number.parseInt(scalar(searchParams.pageSize), 10);
  const pageSize = [10, 20, 50].includes(requestedPageSize) ? requestedPageSize : 20;
  const requestedType = scalar(searchParams.type);
  const submissionType = requestedType === "individual" || requestedType === "group" ? requestedType : "";
  const fromDate = scalar(searchParams.from);
  const toDate = scalar(searchParams.to);

  return {
    view,
    q: scalar(searchParams.q).trim().slice(0, 100),
    university: scalar(searchParams.university).trim().slice(0, 100),
    category: scalar(searchParams.category).trim().slice(0, 100),
    submissionType,
    fromDate: ISO_DATE.test(fromDate) ? fromDate : "",
    toDate: ISO_DATE.test(toDate) ? toDate : "",
    sort,
    direction,
    page,
    pageSize,
  };
}

export function escapePostgrestSearchValue(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/,/g, "\\,")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/%/g, "\\%")
    .replace(/_/g, "\\_");
}

export function buildSubmissionSearchOr(value: string): string | null {
  const search = escapePostgrestSearchValue(value.trim());
  if (!search) return null;
  const parts = [
    `student_name.ilike.%${search}%`,
    `student_id.ilike.%${search}%`,
    `assignment_title.ilike.%${search}%`,
    `course_title.ilike.%${search}%`,
    `course_code.ilike.%${search}%`,
    `department.ilike.%${search}%`,
  ];
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value.trim())) {
    parts.unshift(`id.eq.${value.trim()}`);
  }
  return parts.join(",");
}

export function activeFilterCount(params: SubmissionQueryParams): number {
  return [params.q, params.university, params.category, params.submissionType, params.fromDate, params.toDate]
    .filter(Boolean).length;
}
