# UH Cover Studio — API Specification

**Organization:** Undergraduate Hub  
**Product:** UH Cover Studio  
**Document:** API Specification  
**Version:** 1.0  
**Backend:** Next.js Route Handlers  
**Database:** Supabase PostgreSQL  
**Status:** Proposed — implementation pending

---

## 1. Purpose

This document defines the API architecture and communication standards for UH Cover Studio.

The API will support:

- University directory retrieval.
- Document category retrieval.
- Template retrieval.
- Academic cover submissions.
- Submission validation.
- Database storage.
- Controlled administrative operations in a future phase.

The MVP must remain usable without student registration or authentication.

## 2. API Architecture

The application uses Next.js Route Handlers as its backend API layer.

The frontend communicates with the Next.js backend when an operation requires server-side processing or protected database access.

### Architecture

```text
Student
   |
   v
Next.js Frontend
   |
   v
Next.js API Route Handler
   |
   +----------------------+
   |                      |
   v                      v
Server Validation     Business Logic
   |                      |
   +----------+-----------+
              |
              v
       Supabase Server Client
              |
              v
       Supabase PostgreSQL
```

### API Principles

1. Use REST-style HTTP endpoints.
2. Use JSON for request and response bodies.
3. Validate every incoming request.
4. Use TypeScript types for API contracts.
5. Use Zod for runtime validation.
6. Keep privileged database operations server-side.
7. Return consistent error responses.
8. Do not expose internal database errors.
9. Do not expose secrets or private credentials.
10. Apply request size limits and abuse protection.

## 3. API Base Path

All application API endpoints should use:

`/api`

Suggested endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/universities` | Retrieve university directory |
| GET | `/api/categories` | Retrieve document categories |
| GET | `/api/templates` | Retrieve available templates |
| GET | `/api/templates/[templateId]` | Retrieve template details |
| POST | `/api/submissions` | Save academic submission |
| GET | `/api/health` | Basic application health status |

The health endpoint must not expose environment variables, database credentials, internal infrastructure details, or sensitive configuration.

## 4. GET /api/universities

### Purpose

Retrieve the list of active universities available in UH Cover Studio.

### Method

`GET`

### Authentication

No student authentication required.

### Example Request

```http
GET /api/universities
```

### Example Response

```json
{
  "success": true,
  "data": [
    {
      "id": "university-uuid",
      "name": "East West University",
      "shortName": "EWU",
      "slug": "east-west-university",
      "logoUrl": null
    }
  ]
}
```

### Rules

- Return active universities only.
- Do not expose internal administrative information.
- Include only fields required by the frontend.
- Support a universal option separately from university records.
- Use stable sorting.

## 5. GET /api/categories

### Purpose

Retrieve available academic document categories.

### Method

`GET`

### Authentication

No student authentication required.

### Example Response

```json
{
  "success": true,
  "data": [
    {
      "id": "category-uuid",
      "name": "Assignment",
      "slug": "assignment",
      "description": "Academic assignment cover page"
    },
    {
      "id": "category-uuid-2",
      "name": "Lab Report",
      "slug": "lab-report",
      "description": "Laboratory report cover page"
    }
  ]
}
```

### Rules

- Return active categories only.
- Use stable sorting.
- Do not accept arbitrary category creation from public users.

## 6. GET /api/templates

### Purpose

Retrieve available cover-page templates.

### Method

`GET`

### Optional Query Parameters

| Parameter | Type | Description |
|---|---|---|
| `universityId` | UUID | Filter university-specific templates |
| `category` | String | Filter template category |
| `documentType` | String | Filter supported document type |

### Example Request

```http
GET /api/templates?universityId=university-uuid
```

### Example Response

```json
{
  "success": true,
  "data": [
    {
      "id": "template-uuid",
      "templateKey": "uh-classic",
      "name": "UH Classic",
      "description": "A traditional academic cover design",
      "category": "classic",
      "previewImageUrl": null,
      "universityId": null
    }
  ]
}
```

### Rules

- Return active templates only.
- Include universal templates in relevant results.
- Include compatible university-specific templates.
- Validate query parameters.
- Do not return executable template code.
- Do not expose internal configuration or privileged fields.

## 7. GET /api/templates/[templateId]

### Purpose

Retrieve metadata for a specific template.

### Example Request

```http
GET /api/templates/template-uuid
```

### Example Response

```json
{
  "success": true,
  "data": {
    "id": "template-uuid",
    "templateKey": "uh-classic",
    "name": "UH Classic",
    "description": "A traditional academic cover design",
    "category": "classic",
    "universityId": null
  }
}
```

### Error Behavior

Return `404` if the template does not exist or is unavailable.

## 8. POST /api/submissions

### Purpose

Receive and save academic cover information submitted by a student.

This is the primary write endpoint of the MVP.

### Method

`POST`

### Authentication

No student account or login is required.

However, the endpoint must use server-side validation and abuse protection.

### Content Type

`application/json`

### Example Request

```json
{
  "universityId": null,
  "documentCategoryId": "category-uuid",
  "templateId": "template-uuid",
  "submissionType": "individual",
  "assignmentTitle": "Principles of Marketing Assignment",
  "courseTitle": "Principles of Marketing",
  "courseCode": "MKT101",
  "semester": "Fall 2026",
  "section": "06",
  "student": {
    "name": "Student Name",
    "studentId": "2026-1-00-000"
  },
  "instructor": {
    "name": "Instructor Name",
    "designation": "Lecturer"
  },
  "submissionDate": "2026-12-20",
  "additionalInformation": null,
  "members": []
}
```

This is illustrative data only. The frontend must submit actual selected identifiers and validated form values.

### Group Submission Example

```json
{
  "universityId": "university-uuid",
  "documentCategoryId": "category-uuid",
  "templateId": "template-uuid",
  "submissionType": "group",
  "assignmentTitle": "Business Project Report",
  "courseTitle": "Business Communication",
  "courseCode": "BUS201",
  "semester": "Fall 2026",
  "section": "02",
  "student": {
    "name": "Representative Student",
    "studentId": "2026-1-00-000"
  },
  "instructor": {
    "name": "Instructor Name",
    "designation": null
  },
  "submissionDate": "2026-12-20",
  "additionalInformation": null,
  "members": [
    {
      "name": "Student One",
      "studentId": "2026-1-00-001"
    },
    {
      "name": "Student Two",
      "studentId": "2026-1-00-002"
    }
  ]
}
```

### Success Response

HTTP status: `201 Created`

```json
{
  "success": true,
  "message": "Submission saved successfully.",
  "data": {
    "submissionId": "generated-submission-uuid"
  }
}
```

### Validation Error Response

HTTP status: `400 Bad Request`

```json
{
  "success": false,
  "message": "Please correct the submitted information.",
  "errors": [
    {
      "field": "assignmentTitle",
      "message": "Assignment title is required."
    }
  ]
}
```

### Rate Limit Response

HTTP status: `429 Too Many Requests`

```json
{
  "success": false,
  "message": "Too many requests. Please try again later."
}
```

### Server Error Response

HTTP status: `500 Internal Server Error`

```json
{
  "success": false,
  "message": "Unable to save your submission. Please try again."
}
```

Never return raw SQL errors, stack traces, private credentials, or internal infrastructure information.

## 9. Request Validation

All POST requests must be validated on the server using Zod or an equivalent schema validator.

### Required Fields

- Document category ID.
- Template ID.
- Submission type.
- Assignment title.
- Course title.
- Student name.
- Student ID.
- Instructor name.

### Optional Fields

- University ID.
- Course code.
- Semester.
- Section.
- Instructor designation.
- Submission date.
- Additional information.
- Group members when the submission type is individual.

### Validation Rules

| Field | Rule |
|---|---|
| University ID | Must reference an active university or be null |
| Category ID | Must reference an active category |
| Template ID | Must reference an active template |
| Submission type | `individual` or `group` |
| Assignment title | Required, maximum 300 characters |
| Course title | Required, maximum 200 characters |
| Course code | Optional, maximum 50 characters |
| Semester | Optional, maximum 100 characters |
| Section | Optional, maximum 50 characters |
| Student name | Required, maximum 150 characters |
| Student ID | Required, maximum 100 characters |
| Instructor name | Required, maximum 150 characters |
| Instructor designation | Optional, maximum 150 characters |
| Additional information | Optional, maximum 1,000 characters |
| Group members | Maximum 10 members |

The server must reject unexpected or malformed values.

Do not impose unnecessarily restrictive name or student-ID character rules that could exclude legitimate students.

## 10. Template Compatibility Validation

The backend must verify that the selected template is compatible with the selected university.

Rules:

- Universal templates can be used without a university selection.
- University-specific templates require the matching university.
- Inactive templates cannot be used for new submissions.
- Inactive universities cannot be selected for new submissions.

Never trust compatibility information sent by the frontend.

## 11. Group Submission Validation

For `individual` submissions:

- The members array must be empty.
- No additional member records should be created.

For `group` submissions:

- Require at least one additional group member if the representative student is counted separately.
- Allow a maximum of 10 total members, including the representative student.
- Validate each member's name and student ID.
- Preserve member order.

The implementation must use one consistent rule for the representative student across the editor, API, and database.

## 12. Database Transaction

A submission and its group members must be stored atomically.

Recommended process:

1. Validate request payload.
2. Verify category, university, and template.
3. Apply abuse controls.
4. Generate or validate an idempotency key.
5. Save the parent submission.
6. Save group-member records if applicable.
7. Commit the transaction.
8. Return the submission ID.

Use a database transaction or a carefully designed Supabase database function/RPC for related inserts.

If any required insert fails, roll back the complete operation.

Do not leave incomplete group submissions in the database.

## 13. Idempotency

Repeated requests should not create duplicate records unintentionally.

Requirements:

- Accept an idempotency key generated for the logical submission attempt.
- Enforce uniqueness on the database side.
- Handle concurrent requests safely.
- Return the existing result for a valid repeated request where appropriate.
- Reject reuse of a key with a different payload.
- Allow a genuinely new submission to use a new key.

Do not rely only on disabling the frontend button.

## 14. Privacy and Submission Notice

Before submitting academic information, show a clear notice explaining that the information will be sent to Undergraduate Hub and stored in Supabase.

The notice must identify:

- Information collected.
- Purpose of collection.
- Storage destination.
- Retention policy.
- Deletion request process.

The API must not collect:

- Passwords.
- Email addresses.
- Phone numbers.
- Home addresses.
- Unnecessary device information.
- Unnecessary location information.

Do not log full request bodies.

## 15. Rate Limiting and Abuse Protection

Because student authentication is not required, the API must include abuse controls.

Requirements:

- Rate limiting.
- Request body size limits.
- Input length limits.
- Strict JSON parsing.
- Server-side schema validation.
- Protection against repeated automated submissions.
- Appropriate monitoring of suspicious activity.

Do not rely on browser-based CAPTCHA alone as the security mechanism.

If an external abuse-prevention provider is introduced, review its privacy implications before integration.

Do not trust arbitrary client-supplied IP addresses or forwarding headers.

## 16. Error Handling Standards

Use consistent HTTP status codes.

| Status | Meaning |
|---|---|
| 200 | Successful GET or operation |
| 201 | Submission created |
| 400 | Invalid request |
| 404 | Resource not found |
| 409 | Idempotency conflict |
| 413 | Request too large |
| 422 | Semantically invalid submission |
| 429 | Rate limit exceeded |
| 500 | Internal server error |
| 503 | Temporarily unavailable |

The exact distinction between 400 and 422 should be applied consistently throughout the application.

### Error Handling Rules

- Keep messages understandable.
- Preserve form values after failures.
- Do not expose internal errors.
- Log only necessary diagnostic information.
- Never return secrets.
- Provide retry guidance when appropriate.

## 17. API Response Standards

All endpoints should follow a consistent response structure.

Success:

```json
{
  "success": true,
  "data": {}
}
```

Failure:

```json
{
  "success": false,
  "message": "A clear error message."
}
```

Validation failures may additionally contain field-level errors.

Avoid returning different undocumented response formats from different endpoints.

## 18. Health Endpoint

Suggested endpoint:

`GET /api/health`

Purpose:

Provide a minimal indication that the application is responding.

Example:

```json
{
  "success": true,
  "status": "ok"
}
```

Do not expose:

- Environment variable values.
- Supabase keys.
- Database connection details.
- Internal deployment identifiers.
- Detailed infrastructure configuration.

Do not make the endpoint a public database diagnostic interface.

## 19. Future Administrative API

Administrative functionality is not part of the MVP.

Possible future capabilities:

- View submissions.
- Search submissions.
- Delete submissions.
- Manage universities.
- Manage templates.
- Manage categories.
- Review system statistics.

Before implementation, define:

- Administrator authentication.
- Role-based authorization.
- Audit logging.
- Access restrictions.
- Data deletion workflow.

Never create public administrative endpoints.

## 20. API Testing Requirements

Test every endpoint.

### GET Endpoint Tests

- Correct response structure.
- Correct filtering.
- Inactive records excluded.
- Invalid query parameters rejected.
- Database errors handled safely.

### Submission Tests

- Valid individual submission.
- Valid group submission.
- Missing required fields.
- Excessive field lengths.
- Invalid UUIDs.
- Inactive university.
- Inactive template.
- Incompatible template and university.
- Too many group members.
- Empty group submission.
- Duplicate idempotency key.
- Conflicting idempotency payload.
- Rate-limited request.
- Database failure.
- Transaction rollback.

### Security Tests

- No public access to submitted student records.
- No privileged key in frontend bundles.
- No unrestricted write access.
- No raw SQL errors in API responses.
- Request size limits enforced.
- Server-side validation cannot be bypassed.

## 21. API Acceptance Criteria

The API implementation is complete when:

- [ ] All approved GET endpoints work.
- [ ] Submission endpoint works.
- [ ] Request schemas are implemented.
- [ ] Server-side validation works.
- [ ] Template compatibility is checked.
- [ ] Individual submissions work.
- [ ] Group submissions work.
- [ ] Database transactions are safe.
- [ ] Duplicate submission protection works.
- [ ] Rate limiting is implemented.
- [ ] Error responses are consistent.
- [ ] Privacy notice is connected to submission workflow.
- [ ] No unnecessary personal information is collected.
- [ ] API security tests pass.
- [ ] No production deployment or infrastructure changes occur without approval.

---

**End of API Specification Document**
