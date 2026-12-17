export const STUDENT_PRIVACY_POLICY_VERSION = "2026-12-17-v1";

export const STUDENT_PRIVACY_NOTICE = {
  collection: "Academic cover-page fields, including university and template selections, academic details, names and student IDs, plus group-member details when enabled.",
  purpose: "To create and process the student-selected cover page and to support application submission management.",
  storage: "The application database (Supabase) when the student explicitly accepts the privacy notice and requests a PDF or PNG export.",
  access: "Authorized Undergraduate Hub administrators and the application's server-side database operations.",
  retention: "No final automated retention period is configured in this implementation. Existing records must not be treated as indefinitely approved; a retention schedule requires owner approval.",
  deletion: "Deletion or correction requests require a documented organizational request process. No public deletion mechanism is implemented in this task.",
  sharing: "The notice does not claim third-party sharing. External processor/integration disclosure is required if the deployed project uses any.",
} as const;
