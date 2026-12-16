# UH Cover Studio — Technical Architecture

**Organization:** Undergraduate Hub  
**Product:** UH Cover Studio  
**Document:** Technical Architecture  
**Version:** 1.0  
**Status:** Architecture specification — implementation pending

---

## 1. Architecture Overview

UH Cover Studio will use a modern web application architecture.

The application will have four primary layers:

1. Frontend — user interface and academic information editor.
2. Application Backend — server-side validation and business logic.
3. Database — Supabase PostgreSQL for submitted academic information.
4. Document Engine — A4 preview, PDF export, PNG export, and printing.

### Approved Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js |
| Routing | Next.js App Router |
| Language | TypeScript |
| UI Library | React |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Icons | Lucide |
| Form Management | React Hook Form |
| Validation | Zod |
| Backend | Next.js Route Handlers |
| Database | Supabase PostgreSQL |
| Hosting | Vercel |
| PDF Export | Browser-compatible PDF generation solution |
| PNG Export | Browser-compatible image rendering solution |
| Version Control | Git and GitHub |

The AI development agent must inspect the existing repository before creating or changing the application structure. Do not replace existing working configurations without justification.

## 2. High-Level System Architecture

```text
                  STUDENT
                     |
                     v
             NEXT.JS FRONTEND
                     |
        +------------+------------+
        |            |            |
        v            v            v
    Landing       Editor       Templates
        |            |
        |            v
        |       React Hook Form
        |            |
        |            v
        |       Zod Validation
        |            |
        |       +----+-----+
        |       |          |
        |       v          v
        |   A4 Preview   Export Engine
        |       |          |
        |       |       +--+------+
        |       |       |         |
        |       |       v         v
        |       |      PDF       PNG
        |       |       |
        |       |       v
        |       |      Print
        |       |
        +-------+----------------+
                     |
                     v
              NEXT.JS BACKEND
                     |
              Server Validation
                     |
              Supabase Client
                     |
                     v
              SUPABASE DATABASE
```

The diagram describes logical responsibilities. It does not require every frontend operation to pass through the backend.

## 3. Frontend Architecture

### Responsibilities

The frontend is responsible for:

- Displaying application pages.
- Collecting academic information.
- Managing form state.
- Displaying available universities.
- Displaying document categories.
- Displaying templates.
- Rendering the live A4 preview.
- Allowing template switching.
- Initiating PDF and PNG exports.
- Supporting browser printing.
- Showing privacy notices and user feedback.

### Frontend Rules

1. Use TypeScript throughout the application.
2. Prefer reusable components.
3. Keep business logic separate from presentation.
4. Validate form input on the client for immediate feedback.
5. Never treat client-side validation as a security boundary.
6. Preserve form data when switching templates.
7. Avoid unnecessary API requests.
8. Do not expose private credentials or secrets.
9. Ensure all important functionality works on mobile and desktop.

### Rendering Strategy

Use Server Components by default for static and server-rendered pages.

Use Client Components only where interactivity is required, including:

- Form editor.
- Template selection.
- Live preview.
- Export controls.
- Interactive navigation.

Do not make the entire application a Client Component without a technical reason.

## 4. Application Routes

Use Next.js App Router.

Suggested route structure:

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/create` | Cover creation workflow |
| `/templates` | Template gallery |
| `/universities` | University directory |
| `/templates/[templateId]` | Template details or preview |
| `/about` | About Undergraduate Hub and Cover Studio |
| `/contact` | Contact information |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Use |

Routes may be adjusted after repository inspection, but public page URLs should remain predictable.

## 5. Suggested Project Folder Structure

The AI agent should inspect the existing repository and adapt this structure rather than blindly overwriting files.

```text
uh-cover-studio/
│
├── public/
│   ├── images/
│   ├── logos/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── create/
│   │   │   └── page.tsx
│   │   │
│   │   ├── templates/
│   │   │   ├── page.tsx
│   │   │   └── [templateId]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── universities/
│   │   │   └── page.tsx
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   │
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   │
│   │   ├── terms/
│   │   │   └── page.tsx
│   │   │
│   │   └── api/
│   │       └── submissions/
│   │           └── route.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── forms/
│   │   ├── preview/
│   │   ├── templates/
│   │   ├── export/
│   │   └── ui/
│   │
│   ├── features/
│   │   ├── cover-editor/
│   │   ├── universities/
│   │   ├── template-gallery/
│   │   └── submissions/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   ├── validation/
│   │   ├── export/
│   │   └── utils/
│   │
│   ├── data/
│   │   ├── universities.ts
│   │   ├── document-categories.ts
│   │   └── templates.ts
│   │
│   ├── types/
│   │   ├── cover.ts
│   │   ├── university.ts
│   │   ├── template.ts
│   │   └── submission.ts
│   │
│   └── hooks/
│
├── supabase/
│   ├── migrations/
│   └── seed.sql
│
├── docs/
│
├── AGENTS.md
├── README.md
├── PROJECT_STATUS.md
├── package.json
├── tsconfig.json
└── next.config.ts
```

This is a proposed organization. The agent must preserve any existing valid repository conventions.

## 6. Form and Validation Architecture

Use React Hook Form for form state management and Zod for schema validation.

### Responsibilities

React Hook Form:

- Manage form values.
- Track validation state.
- Handle field updates.
- Preserve entered information.
- Support dynamic group member fields.

Zod:

- Define data schemas.
- Validate required fields.
- Validate optional fields.
- Validate maximum field lengths.
- Validate group member limits.
- Validate supported document categories.
- Validate university and template identifiers.

### Validation Rules

Validation must happen at two levels:

1. Client-side validation for user experience.
2. Server-side validation before accepting database submissions.

The backend must never trust values simply because they passed client-side validation.

### Data Preservation

- Switching templates must not clear form information.
- Switching between individual and group modes must not unexpectedly destroy information.
- Validation errors must not erase other valid values.
- Export failures must not clear the editor.

## 7. Template Architecture

Templates must be modular.

Each template should follow a common interface and receive normalized academic information.

### Suggested Template Interface

```ts
export interface CoverTemplateProps {
  data: CoverData;
  university?: University;
  preview?: boolean;
}
```

### Template Registry

Use a central registry to manage templates.

Each template should define:

- Unique template ID.
- Template name.
- Description.
- Category.
- Supported document types.
- University compatibility.
- Preview component.
- Default formatting configuration.

### Initial Universal Templates

- UH Classic
- UH Modern
- UH Professional
- UH Technical
- UH Research
- UH Group

### University-Specific Templates

Initial development priorities:

- East West University.
- BRAC University.
- North South University.

These are design priorities, not claims of official university approval.

Do not hardcode university-specific logic throughout the editor. Use configuration-driven templates wherever practical.

## 8. Live A4 Preview Architecture

The A4 preview should render using the same underlying template component used for export.

### Requirements

- A4 portrait dimensions: 210 × 297 mm.
- Consistent margins.
- Correct font rendering.
- Correct logo proportions.
- Accurate alignment.
- No unintended clipping.
- No missing academic information.
- Support Bangla and Unicode text.
- Consistent rendering across supported browsers.

### Preview Behavior

The preview should update when relevant form values change.

Use controlled state and efficient rendering to avoid unnecessary performance overhead.

The preview must not be treated as a screenshot of an unrelated mockup. It must represent the actual academic document.

## 9. Export Architecture

Support three output methods:

### PDF Export

Requirements:

- A4 page size.
- Correct portrait orientation.
- Selectable text where supported by the chosen approach.
- Correct font embedding where supported.
- Accurate margins and layout.
- No clipped content.
- Consistent output across supported browsers.

### PNG Export

Requirements:

- High-resolution output.
- White document background.
- Correct aspect ratio.
- Readable text.
- No browser interface elements.
- No unintended transparent areas.

### Browser Printing

Requirements:

- Print only the academic cover page.
- Hide navigation and editing controls.
- Apply print-specific CSS.
- Use A4 page settings.
- Avoid unnecessary blank pages.

### Export Consistency

All three methods must use the selected template and current validated form values.

Test export output independently. A correct preview does not automatically prove that the PDF or PNG is correct.

## 10. Backend Architecture

Use Next.js Route Handlers for server-side operations that require protected credentials or database access.

### Backend Responsibilities

- Receive cover submission data.
- Validate request payloads.
- Normalize data.
- Apply size and field limits.
- Apply submission abuse controls.
- Save permitted submission records to Supabase.
- Return structured success or error responses.

### API Endpoint

Initial proposed endpoint:

`POST /api/submissions`

Purpose:

Save a student's submitted academic cover information.

### Expected Request

The request should contain only the necessary fields, such as:

- University selection.
- Document category.
- Template ID.
- Academic information.
- Student information.
- Instructor information.
- Group information when applicable.

Do not accept arbitrary database column names or unrestricted objects from the client.

### Expected Response

Success:

```json
{
  "success": true,
  "message": "Submission saved successfully.",
  "submissionId": "generated-id"
}
```

Error:

```json
{
  "success": false,
  "message": "Unable to save submission."
}
```

Do not return stack traces, database secrets, or sensitive internal errors.

The actual response schema should be implemented with TypeScript types and validated consistently.

## 11. Supabase Architecture

Supabase PostgreSQL will be the database.

The student does not need an account to use Cover Studio.

### Database Responsibilities

Store academic information submitted through the Generate/Download workflow, subject to the disclosed privacy policy.

The database should support:

- Submission identification.
- University information.
- Template identification.
- Document category.
- Academic submission information.
- Student information.
- Instructor information where supplied.
- Group information where applicable.
- Submission timestamp.

### Important Privacy Rule

Student names and student IDs are personal information.

Do not describe stored submission data as anonymous.

The application must clearly disclose:

- What information is collected.
- Why it is collected.
- When it is submitted.
- How long it is retained.
- How a student can request deletion or exercise applicable privacy rights.

Do not collect data on every keystroke.

The submission should be stored through the deliberate Generate/Download workflow, after displaying the privacy notice.

### Supabase Access

- Use server-side database operations for submissions.
- Enable Row Level Security.
- Do not expose unrestricted public read access.
- Do not expose Supabase secret or service-role keys in browser code.
- Restrict database permissions to the minimum necessary.
- Validate all incoming requests on the server.

No authentication system is required for the MVP.

### Pending Infrastructure Decision

The user has not yet approved whether to create a new dedicated Supabase project or reuse an existing project.

Do not create, modify, connect, migrate, or deploy Supabase infrastructure until explicitly authorized.

## 12. Supabase Client Configuration

Use separate Supabase client configurations for public and server-side operations where needed.

Suggested organization:

```text
src/lib/supabase/
├── client.ts
└── server.ts
```

Rules:

- Browser client: only publishable configuration.
- Server client: server-only credentials where required.
- Never import server-only credentials into Client Components.
- Keep privileged operations inside server-side modules.
- Avoid duplicating client initialization logic.

