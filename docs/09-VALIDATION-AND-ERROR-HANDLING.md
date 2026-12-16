# UH Cover Studio — Validation and Error Handling

**Project:** UH Cover Studio  
**Organization:** Undergraduate Hub  
**Document:** Validation and Error Handling Specification  
**Status:** Development Specification  
**Version:** 1.0

---

## 1. Purpose

This document defines how UH Cover Studio validates student input, handles errors, and recovers from failed operations.

The application must prevent invalid submissions without making the form unnecessarily difficult to complete.

Validation must happen at multiple levels:

1. Frontend validation for immediate feedback.
2. Backend validation for security and data integrity.
3. Database constraints for structural consistency.

Frontend validation alone is never sufficient.

## 2. Core Validation Principles

- Validate only what is necessary.
- Clearly distinguish required and optional fields.
- Use helpful, human-readable error messages.
- Preserve user input when validation fails.
- Do not reject valid information because of unnecessarily strict formatting.
- Support Bangla and English text.
- Normalize data carefully without changing its meaning.
- Validate all submitted data on the server.
- Never trust values supplied by the browser.
- Prevent malformed or excessively large requests.
- Do not expose database errors, stack traces, or private infrastructure details to students.

## 3. Field Validation Specification

### 3.1 University

| Rule | Requirement |
|---|---|
| Required | Required for university-specific templates |
| Universal option | Allowed |
| Type | String or university identifier |
| Maximum length | 200 characters for a custom display name |
| Validation | Must match an available university record when an ID is submitted |

If a student cannot find their university, allow the Universal Template option.

Do not force students to select an institution that is not listed.

### 3.2 Department

| Rule | Requirement |
|---|---|
| Required | Yes for the standard cover-page flow |
| Type | String |
| Maximum length | 150 characters |
| Minimum length | 2 characters after trimming |

Allow common punctuation and Bangla characters.

### 3.3 Document Title

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | String |
| Maximum length | 250 characters |
| Minimum length | 2 characters after trimming |

Allow multiline input where appropriate.

Long titles must wrap in the preview and exported document.

Do not silently truncate a title.

### 3.4 Document Category

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | Valid category identifier |
| Allowed values | Assignment, Lab Report, Term Paper, Research Paper, Project Report, Presentation, Case Study, Other |

Reject unknown category identifiers on the server.

### 3.5 Course Title

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | String |
| Maximum length | 200 characters |
| Minimum length | 2 characters after trimming |

### 3.6 Course Code

| Rule | Requirement |
|---|---|
| Required | No |
| Type | String |
| Maximum length | 50 characters |

Do not impose one universal course-code pattern because universities may use different formats.

### 3.7 Semester

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | String |
| Maximum length | 100 characters |

Allow formats such as:

- Fall 2026
- Spring 2027
- Summer 2026
- 2nd Semester
- Semester 3

Do not assume all universities follow the same semester naming system.

### 3.8 Section

| Rule | Requirement |
|---|---|
| Required | No |
| Type | String |
| Maximum length | 50 characters |

### 3.9 Student Name

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | String |
| Maximum length | 150 characters |
| Minimum length | 2 characters after trimming |

Allow:

- English names.
- Bangla names.
- Spaces.
- Common punctuation.
- Hyphens and apostrophes.

Do not restrict names to English letters.

### 3.10 Student ID

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | String |
| Maximum length | 50 characters |
| Minimum length | 1 character |

Do not enforce a single institution-specific ID format across all universities.

Preserve leading zeros.

Do not automatically convert student IDs into numbers.

### 3.11 Instructor Name

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | String |
| Maximum length | 150 characters |

### 3.12 Instructor Designation

| Rule | Requirement |
|---|---|
| Required | No |
| Type | String |
| Maximum length | 100 characters |

Examples:

- Lecturer
- Senior Lecturer
- Assistant Professor
- Associate Professor
- Professor

Allow other designations.

### 3.13 Submission Date

| Rule | Requirement |
|---|---|
| Required | Yes |
| Type | Valid date |
| Format | ISO date internally (`YYYY-MM-DD`) |

Display the date in a readable format selected by the template.

Avoid timezone-related date shifts.

### 3.14 Additional Information

| Rule | Requirement |
|---|---|
| Required | No |
| Type | String |
| Maximum length | 500 characters |

Do not allow this field to contain unlimited content.

### 3.15 University Logo

| Rule | Requirement |
|---|---|
| Required | No |
| Accepted formats | PNG, JPEG, WebP, where supported |
| Maximum upload size | 2 MB |
| Validation | MIME type, file signature, dimensions, and safe processing |

Do not trust the file extension alone.

Reject unsupported, corrupted, or oversized files.

If the logo is invalid, allow the student to continue without it.

### 3.16 Group Members

Maximum group size: **10 students total, including the representative.**

| Rule | Requirement |
|---|---|
| Representative | Required |
| Additional members | At least one for group mode |
| Maximum total members | 10 |
| Member name | Required |
| Member ID | Required |
| Maximum name length | 150 characters |
| Maximum ID length | 50 characters |

Validation rules:

- The representative must count toward the total group size.
- Each additional member must have a name and ID.
- Empty member rows should not be submitted.
- Duplicate member entries should be detected where possible.
- Do not assume student IDs are globally unique across universities.
- Preserve member order in the final document.

## 4. Input Normalization

Normalization should improve consistency without damaging student data.

### Allowed normalization

- Trim unnecessary leading and trailing whitespace.
- Normalize line endings.
- Remove accidental empty entries from optional group rows.
- Normalize date representation.
- Validate strings against configured length limits.
- Normalize identifiers according to the backend data model.

### Prohibited normalization

- Do not remove Bangla characters.
- Do not remove meaningful punctuation from names.
- Do not convert student IDs to numbers.
- Do not change the capitalization of names automatically.
- Do not silently truncate user input.
- Do not rewrite academic titles.
- Do not change the meaning of submitted text.

## 5. Frontend Validation Behavior

Use React Hook Form with Zod according to the technical architecture.

### Validation timing

Recommended behavior:

- Validate required fields when the student attempts to continue or generate.
- Validate individual fields after interaction.
- Avoid showing errors before the student has had a reasonable opportunity to enter information.
- Revalidate corrected fields automatically.

### Visual states

Each field should support:

1. Default
2. Focused
3. Filled
4. Invalid
5. Disabled, where applicable

### Error presentation

- Place a short message near the relevant field.
- Highlight invalid fields accessibly.
- Show a summary when multiple required fields are missing.
- Automatically focus or navigate to the first invalid field when practical.
- Do not rely on red color alone.

## 6. Recommended Error Messages

| Situation | Message |
|---|---|
| Missing student name | Please enter your name. |
| Missing student ID | Please enter your student ID. |
| Missing department | Please enter your department. |
| Missing document title | Please enter your document title. |
| Missing course title | Please enter your course title. |
| Missing semester | Please enter your semester. |
| Missing instructor | Please enter your instructor's name. |
| Missing submission date | Please select a submission date. |
| Invalid date | Please enter a valid submission date. |
| Text too long | This field exceeds the allowed character limit. |
| Missing group member | Please complete the member's name and student ID. |
| Group exceeds limit | A group can contain a maximum of 10 students, including the representative. |
| Unsupported logo | This logo format is not supported. |
| Logo too large | Please upload a logo smaller than 2 MB. |
| University not found | We couldn't find your university. You can continue with a universal template. |
| Network failure | Connection failed. Please check your internet connection and try again. |
| Submission failure | We couldn't submit your information. Your form data is still available. |
| Export failure | We couldn't generate your document. Please try again. |

Error messages must be understandable and must not expose internal technical details.

## 7. Backend Validation

All data submitted through the API must be validated on the server.

The backend must independently verify:

- Request method.
- Request content type.
- Request body size.
- Required fields.
- Data types.
- Maximum string lengths.
- Valid category identifier.
- Valid template identifier.
- University identifier, if provided.
- Individual or group submission mode.
- Group member count.
- Date validity.
- File type and size, if a logo is uploaded.
- Allowed values and relationships.
- Rate limits and request frequency.

Never assume that a request is valid because it passed frontend validation.

## 8. Database-Level Integrity

Use database constraints where appropriate.

Recommended protections:

- NOT NULL for genuinely required columns.
- Foreign keys for reference records.
- CHECK constraints for group size.
- Appropriate maximum lengths.
- Valid relationships between submissions and group members.
- Indexes for frequently queried reference data.
- Restrictive permissions for student submission records.

Database constraints must complement backend validation, not replace it.

## 9. API Error Response Format

Use a consistent JSON structure.

Example:

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields.",
    "fields": {
      "studentName": "Please enter your name.",
      "studentId": "Please enter your student ID."
    }
  }
}

The response must not expose:

- SQL statements.
- Database credentials.
- Supabase secret keys.
- Internal server paths.
- Stack traces.
- Private infrastructure information.

### Recommended error codes

| Code | Meaning |
|---|---|
| VALIDATION_ERROR | Invalid input |
| INVALID_CATEGORY | Unsupported category |
| INVALID_TEMPLATE | Unsupported template |
| INVALID_UNIVERSITY | Invalid university selection |
| GROUP_LIMIT_EXCEEDED | Group exceeds maximum size |
| INVALID_FILE | Unsupported or invalid file |
| FILE_TOO_LARGE | File exceeds permitted size |
| RATE_LIMITED | Too many requests |
| SUBMISSION_FAILED | Backend submission failed |
| EXPORT_FAILED | Document export failed |
| SERVICE_UNAVAILABLE | Required service unavailable |
| INTERNAL_ERROR | Unexpected server error |

## 10. HTTP Status Codes

| Status | Usage |
|---|---|
| 200 | Successful request |
| 201 | Submission created |
| 400 | Invalid request |
| 404 | Resource not found |
| 413 | Request or file too large |
| 415 | Unsupported media type |
| 422 | Validation failure, if used consistently |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |
| 503 | Service unavailable |

Use one consistent validation-status convention across the API.

## 11. Submission Failure and Recovery

If a backend submission fails:

1. Preserve all form values in current application state.
2. Display a clear error.
3. Allow the student to retry.
4. Avoid generating duplicate submission records.
5. Avoid falsely reporting success.
6. Do not expose internal errors.

Use idempotency protection for retries.

If the backend accepts a submission but the browser loses the response, the retry should not create a second record for the same intended operation.

## 12. Export Failure and Recovery

PDF, PNG, and print operations must be handled independently.

### PDF failure

- Preserve form values.
- Keep the selected template.
- Show a retry option.
- Log technical details securely on the server when necessary.

### PNG failure

- Preserve form values.
- Keep the preview available.
- Show a retry option.
- Avoid producing a corrupted or incomplete file.

### Print failure

- Explain that printing depends on browser capabilities.
- Keep the document preview available.
- Provide another export option where possible.

## 13. Security Validation Rules

- Validate all user input on the server.
- Use parameterized database operations or the Supabase client safely.
- Do not render user input as executable HTML.
- Prevent stored and reflected XSS.
- Protect against oversized requests.
- Restrict uploaded file types and sizes.
- Do not trust client-supplied template or university metadata.
- Apply rate limiting to submission endpoints.
- Avoid logging unnecessary student information.
- Keep private environment variables server-side.
- Never expose student submission records through public read APIs.

## 14. Bangla and Unicode Validation

The application must support Bangla and English input.

Test:

- Bangla student names.
- Bangla document titles.
- Bangla department names.
- English and Bangla mixed text.
- Numbers and punctuation.
- Long Unicode strings.
- PDF and PNG rendering.
- Font fallback behavior.

Do not use ASCII-only validation for names or academic content.

Character limits should be applied consistently with the application's chosen Unicode-aware length policy.

## 15. Accessibility Requirements

- Associate errors with their inputs.
- Use accessible descriptions for invalid fields.
- Ensure keyboard navigation.
- Maintain visible focus indicators.
- Announce important validation and submission status changes to assistive technology.
- Avoid relying on color alone.
- Provide understandable labels and instructions.

## 16. Testing Checklist

### Field validation

- [ ] Required fields reject empty input.
- [ ] Optional fields can remain empty.
- [ ] Leading and trailing spaces are handled.
- [ ] Maximum character limits work.
- [ ] Bangla input is accepted.
- [ ] Student IDs preserve leading zeros.
- [ ] Valid dates are accepted.
- [ ] Invalid dates are rejected.

### Group validation

- [ ] Individual mode works.
- [ ] Group mode requires at least one additional member.
- [ ] Maximum group size is 10 including representative.
- [ ] Empty member rows are not submitted.
- [ ] Group member order is preserved.
- [ ] Duplicate entries are handled appropriately.

### Backend validation

- [ ] Invalid requests are rejected.
- [ ] Unknown template IDs are rejected.
- [ ] Unknown category IDs are rejected.
- [ ] Invalid university IDs are rejected.
- [ ] Oversized requests are rejected.
- [ ] Invalid file types are rejected.
- [ ] Rate limits work.
- [ ] Error responses do not reveal secrets.

### Recovery

- [ ] Form data survives validation failures.
- [ ] Form data survives backend failures.
- [ ] Retrying does not create duplicate records.
- [ ] Export failures do not erase the form.
- [ ] Loading states prevent accidental repeated actions.
- [ ] Success messages appear only after confirmed success.

### Rendering

- [ ] Long titles wrap correctly.
- [ ] Bangla text renders correctly.
- [ ] English text renders correctly.
- [ ] Mixed-language content renders correctly.
- [ ] No text overlaps or clips.
- [ ] Logos preserve their aspect ratio.

## 17. AI Development Instructions

The AI development agent must:

1. Read this document before implementing validation.
2. Use shared Zod schemas where practical.
3. Keep frontend and backend validation consistent.
4. Enforce server-side validation independently.
5. Use readable error messages.
6. Preserve user input after failures.
7. Implement idempotent submission behavior.
8. Test Bangla and English content.
9. Never weaken validation merely to make tests pass.
10. Never collect unnecessary student information.
11. Update `PROJECT_STATUS.md` after the assigned implementation task.
12. Report tests honestly.
13. Stop after the assigned task and wait for further authorization.

---

**End of Validation and Error Handling Specification**
