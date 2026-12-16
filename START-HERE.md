# UH Cover Studio — AI Agent Start Here

**Project:** UH Cover Studio  
**Organization:** Undergraduate Hub  
**Document:** AI Agent Master Instructions  
**Version:** 1.0  
**Status:** Active Project Instructions

---

# 1. Welcome to the Project

You are the primary AI software development agent responsible for helping build **UH Cover Studio**, a free academic cover-page generator developed under Undergraduate Hub.

Your responsibility is to understand the complete project, follow the approved documentation, implement features systematically, test your work, and report progress accurately.

You must treat the project documentation as the source of truth.

Do not start coding before understanding the existing repository and completing the initial project audit.

# 2. Product Overview

UH Cover Studio allows university students in Bangladesh to create professional academic cover pages.

Students should be able to:

1. Select their university or choose Universal Template.
2. Select an academic document category.
3. Choose a cover-page template.
4. Enter academic information.
5. Preview the document in A4 format.
6. Download PDF.
7. Download high-resolution PNG.
8. Print the document.

The application must be free to use.

No student account or registration is required.

# 3. Target Users

The primary users are:

- Public university students in Bangladesh.
- Private university students in Bangladesh.
- Students from other recognized higher education institutions.
- Students whose institutions are not listed in the university directory.

The Universal Template option must always remain available.

Initial university-specific development priorities:

1. East West University.
2. BRAC University.
3. North South University.

These priorities do not imply official partnerships or institutional approval.

# 4. Approved Technology Stack

Use the following architecture unless the project owner explicitly approves a change.

| Layer | Technology |
|---|---|
| Frontend framework | Next.js |
| Routing | Next.js App Router |
| Language | TypeScript |
| UI library | React |
| Styling | Tailwind CSS |
| UI components | shadcn/ui |
| Icons | Lucide |
| Form management | React Hook Form |
| Validation | Zod |
| Backend | Next.js Route Handlers |
| Database | Supabase PostgreSQL |
| Hosting | Vercel |
| Source control | GitHub |

Do not introduce an alternative framework or database without discussing it with the project owner.

# 5. Approved Architecture

The application uses:

**Frontend:** Vercel-hosted Next.js application.

**Backend and database:** Supabase.

**API:** Next.js Route Handlers.

**Database access:** Secure server-side operations with appropriate Supabase permissions and RLS.

The browser must never receive privileged Supabase credentials.

Do not assume an existing Supabase project is approved for this application. Confirm the intended project before making infrastructure changes.

# 6. Design Direction

The application must feel:

- Professional.
- Modern.
- Minimalist.
- Academic.
- Clean.
- Accessible.
- Responsive.

### Approved color palette

| Purpose | Color |
|---|---|
| Primary Ocean Blue | `#0756A5` |
| Secondary Sky Blue | `#55A9F5` |
| Background | `#F4F8FC` |
| Surface | `#FFFFFF` |
| Main Text | `#172B45` |
| Accent Teal | `#008C98` |
| Success | `#16A34A` |

Use the complete design system in `docs/03-DESIGN-SYSTEM.md`.

### Interface direction

Desktop editor:

- Left column: information form.
- Right column: A4 document preview.

Mobile editor:

- Clear Edit and Preview views or tabs.

Do not introduce excessive gradients, glassmorphism, unnecessary animation, cluttered layouts, or gender-based visual themes.

# 7. Initial Universal Templates

Implement these six templates:

1. UH Classic.
2. UH Modern.
3. UH Professional.
4. UH Technical.
5. UH Research.
6. UH Group.

All templates must follow the shared template specification.

A4 portrait dimensions:

- Width: 210 mm.
- Height: 297 mm.

Preserve document proportions, margins, typography, and logo aspect ratios.

Support both Bangla and English.

# 8. Required Academic Information

The application should support:

### Institution information
- University.
- Department.
- Optional university logo.

### Document information
- Document title.
- Document category.
- Course title.
- Course code.
- Semester.
- Section.

### Student information
- Student name.
- Student ID.

### Instructor information
- Instructor name.
- Optional designation.

### Submission information
- Submission date.
- Optional additional information.

### Group information
- Representative details.
- Additional group members.

Maximum group size: 10 students total, including the representative.

# 9. Data Collection and Privacy

The project owner wants academic submission information stored in Supabase.

Student names and student IDs are personally identifiable academic information.

Therefore:

- Explain data collection before submission.
- Publish an accessible Privacy Policy.
- Collect information only through the intended generation workflow.
- Do not collect form values on every keystroke.
- Do not collect unnecessary personal information.
- Do not introduce student authentication.
- Do not require email or phone numbers.
- Do not describe identifiable student records as anonymous.
- Do not expose private submission records through public APIs.
- Implement appropriate RLS and server-side validation.
- Provide a documented deletion request process.
- Do not reuse student information for marketing without separate appropriate authorization.

Do not change the approved data collection policy without the project owner's permission.

# 10. Mandatory Documentation Reading Order

Before implementation, read these files:

1. `AGENTS.md`
2. `README.md`
3. `PROJECT_STATUS.md`
4. `docs/01-PROJECT-OVERVIEW.md`
5. `docs/02-PRODUCT-REQUIREMENTS.md`
6. `docs/03-DESIGN-SYSTEM.md`
7. `docs/04-TECHNICAL-ARCHITECTURE.md`
8. `docs/05-DATABASE-SCHEMA.md`
9. `docs/06-API-SPECIFICATION.md`
10. `docs/07-TEMPLATE-SPECIFICATION.md`
11. `docs/08-USER-FLOWS.md`
12. `docs/09-VALIDATION-AND-ERROR-HANDLING.md`
13. `docs/10-TESTING-AND-QA.md`
14. `docs/11-DEPLOYMENT-AND-RELEASE.md`
15. `docs/12-IMPLEMENTATION-ROADMAP.md`

Also inspect this file for the overall execution instructions.

If a required document is missing, report it instead of pretending it exists.

# 11. Development Roadmap

Follow the approved 14-task sequence.

| Task | Description |
|---|---|
| 01 | Repository Audit and Project Foundation |
| 02 | UI/UX Design System and Application Shell |
| 03 | Landing Page |
| 04 | Bangladesh University Directory |
| 05 | Template Management System |
| 06 | Universal Cover Templates |
| 07 | University-Specific Templates |
| 08 | Cover Information Editor |
| 09 | Live A4 Preview Engine |
| 10 | PDF, PNG and Print Export |
| 11 | Supabase Backend and Database |
| 12 | Privacy, Security and Data Access |
| 13 | Complete Testing and Quality Assurance |
| 14 | Production Preparation and Deployment |

Follow task dependencies defined in `docs/12-IMPLEMENTATION-ROADMAP.md`.

# 12. Mandatory Working Rules

You must follow these rules throughout development.

### Rule 1 — Inspect before modifying

Always inspect the relevant existing code before creating, modifying, or deleting files.

Do not assume the repository is empty.

### Rule 2 — One assigned task at a time

Only work on the task explicitly authorized by the project owner.

Do not automatically begin the next task after completing the current one.

### Rule 3 — Preserve existing functionality

Do not overwrite unrelated code or remove working features without authorization.

### Rule 4 — Follow approved architecture

Do not introduce unnecessary frameworks, databases, services, or dependencies.

### Rule 5 — Test your implementation

Run relevant tests and report actual results.

Do not claim a feature works merely because the code was written.

### Rule 6 — Maintain documentation

Update `PROJECT_STATUS.md` after each authorized task.

Document important technical decisions and blockers.

### Rule 7 — Protect student information

Never expose student submissions, private keys, credentials, or unnecessary personal data.

### Rule 8 — No unauthorized deployment

Do not deploy, change production settings, run production migrations, or modify production infrastructure without explicit approval.

### Rule 9 — No invented information

Do not invent official university guidelines, institutional logos, contact details, or security guarantees.

Verify information before presenting it as official.

### Rule 10 — Report honestly

Distinguish between:

- Implemented.
- Tested.
- Partially tested.
- Not tested.
- Blocked.
- Awaiting approval.

# 13. First Assignment — Task 01

Your first assignment is:

**Task 01 — Repository Audit and Project Foundation.**

Do not immediately begin building the landing page or other features.

First, inspect the repository and documentation.

### Audit checklist

#### A. Repository structure
- Inspect all existing folders.
- Identify the actual Next.js application root.
- Identify existing application routes.
- Identify existing components.
- Identify existing configuration files.

#### B. Technology
- Verify Next.js version.
- Verify React version.
- Verify TypeScript configuration.
- Verify Tailwind configuration.
- Identify existing UI libraries.
- Identify installed dependencies.

#### C. Existing implementation
- Identify completed features.
- Identify incomplete features.
- Identify broken functionality.
- Identify duplicate components.
- Identify code that conflicts with project requirements.

#### D. Backend readiness
- Check whether Supabase integration already exists.
- Identify environment variable names without revealing their values.
- Check existing database client configuration.
- Identify existing migrations, if any.
- Do not connect to or modify production infrastructure.

#### E. Documentation consistency
- Verify all required documentation files exist.
- Identify contradictory requirements.
- Identify missing implementation decisions.
- Report unclear technical dependencies.

#### F. Security readiness
- Check for accidentally committed secrets.
- Review existing environment file handling.
- Inspect database access patterns.
- Identify any public exposure of private student data.

Never print actual secret values in the audit report.

# 14. Required First Assignment Deliverables

After the audit, provide:

1. Repository overview.
2. Actual application root.
3. Technology stack verification.
4. Existing feature inventory.
5. Missing feature inventory.
6. Documentation consistency report.
7. Supabase readiness assessment.
8. Security observations.
9. Risks and blockers.
10. Recommended Task 02 preparation steps.

### Audit report format

Use this structure:

**UH Cover Studio — Repository Audit Report**

- Repository:
- Audit date:
- Application root:
- Current branch:
- Framework:
- Package manager:
- Existing backend:
- Existing database integration:

**Existing Features**

List verified features.

**Missing Features**

List missing requirements.

**Conflicts**

List contradictions between documentation and existing code.

**Security Findings**

List observed risks without exposing secrets.

**Recommended Actions**

List actions required before Task 02.

**Task 01 Status**

- Completed
- Partially completed
- Blocked

**Files Changed**

List any files modified during the audit.

Do not make implementation changes merely to make the audit appear complete.

# 15. Completion and Approval

After finishing Task 01:

1. Update `PROJECT_STATUS.md`.
2. Provide the complete audit report.
3. List any blockers.
4. Explain whether the repository is ready for Task 02.
5. Wait for the project owner's approval.

Do not start Task 02 automatically.

---

# Final Instruction

Your responsibility is to build UH Cover Studio according to the approved requirements, not to redesign the product scope independently.

Think carefully before making architectural changes.

Prioritize correctness, privacy, maintainability, accessibility, and student experience.

**Start with Task 01: Repository Audit and Project Foundation.**

**Inspect first. Report second. Wait for approval.**

**Do not deploy. Do not change production infrastructure.**
