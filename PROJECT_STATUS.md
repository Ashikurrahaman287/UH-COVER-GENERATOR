# UH Cover Studio — Project Status

> This document tracks the verified development progress of UH Cover Studio.
>
> The AI coding agent must update this file after completing every assigned task.
>
> Never mark a task complete without implementing and verifying its acceptance criteria.

---

## 1. Current Project Information

| Property | Current Status |
|---|---|
| Project | UH Cover Studio |
| Organization | Undergraduate Hub |
| Project Phase | Core Product Foundation |
| Total Development Tasks | 14 |
| Completed Tasks | 11 |
| Current Task | Task 16 — Production Preparation and Vercel Deployment |
| Next Development Task | Task 16 Phase B — Non-Production Validation (awaiting separate approval) |
| Frontend | Next.js + TypeScript |
| Backend | Supabase |
| Database | Supabase PostgreSQL |
| Hosting | Vercel |
| Deployment Authorized | No |

## 2. Overall Progress

**Current progress: 11 / 14 development tasks completed.**

The documentation preparation process is separate from the 14 development tasks.

Do not count a drafted document as a completed application development task.

---

## 3. Development Task Tracker

### Phase 1 — Foundation & Design

- [x] Task 01 — Repository Audit and Project Foundation
- [x] Task 01.1 — Repository Initialization and Application Foundation
- [x] Task 02 — UI/UX Design System & Application Shell
- [x] Task 03 — Landing Page

### Phase 2 — Core Product Development

- [x] Task 04 — Bangladesh University Directory
- [x] Task 05 — Template Management System
- [x] Task 06 — Universal Cover Templates
- [x] Task 07 — University-Specific Templates
- [x] Task 08 — Cover Information Editor
- [x] Task 09 — Live A4 Preview Engine
- [x] Task 10 — PDF, PNG & Print Export

### Phase 3 — Backend & Security

- [ ] Task 11 — Supabase Backend & Database (implementation complete; live credentials pending)
- [ ] Task 12 — Admin OTP Login Portal and Admin Dashboard (implementation complete; live credentials pending)

### Phase 4 — Quality Assurance & Launch

- [ ] Task 13 — Submission Management, Search and Filters (implemented locally; live credentials pending)
- [ ] Task 14 — Privacy, Security and Data Protection (local audit/hardening complete; live verification pending)
- [ ] Task 15 — Complete Testing and Quality Assurance (local QA complete; live Supabase/OTP blockers remain)

---

## 4. Documentation Preparation Tracker

- [x] AGENTS.md
- [x] README.md
- [x] PROJECT_STATUS.md
- [x] docs/01-PROJECT-OVERVIEW.md
- [x] docs/02-PRODUCT-REQUIREMENTS.md
- [x] docs/03-DESIGN-SYSTEM.md
- [x] docs/04-TECHNICAL-ARCHITECTURE.md
- [x] docs/05-DATABASE-SCHEMA.md
- [x] docs/06-API-SPECIFICATION.md
- [x] docs/07-TEMPLATE-SPECIFICATION.md
- [x] docs/08-USER-FLOWS.md
- [x] docs/09-VALIDATION-AND-ERROR-HANDLING.md
- [x] docs/10-TESTING-AND-QA.md
- [x] docs/11-DEPLOYMENT-AND-RELEASE.md
- [x] docs/12-IMPLEMENTATION-ROADMAP.md

Future task documents referenced by older instruction text:

- [x] docs/13-UI-UX-GUIDELINES.md — approved Task 02 UI/UX reference.
- [ ] docs/07-PRIVACY-AND-SECURITY.md — required for Task 12.
- [x] docs/09-UNIVERSITY-DIRECTORY.md — created for Task 04.
- [ ] docs/11-TASK-ROADMAP.md — outdated reference; docs/12-IMPLEMENTATION-ROADMAP.md is canonical.

---

## 5. Approved Project Decisions

The following decisions have been established.

### Product

- Product name: UH Cover Studio.
- Organization: Undergraduate Hub.
- Target audience: University students across Bangladesh.
- Pricing: Completely free.
- Product focus: Academic cover-page generation.
- Templates: Universal and university-specific.

### Branding

- Primary: Ocean Blue `#0756A5`.
- Secondary: Sky Blue `#55A9F5`.
- Accent: Teal `#008C98`.
- Background: `#F4F8FC`.
- Surface: `#FFFFFF`.
- Text: `#172B45`.
- Success: `#16A34A`.

### Technology

- Frontend: Next.js App Router.
- Language: TypeScript.
- Styling: Tailwind CSS.
- Components: shadcn/ui and Lucide.
- Forms: React Hook Form and Zod.
- Backend: Supabase.
- Database: PostgreSQL.
- Hosting: Vercel.

### Student Experience

- No student registration.
- No student login.
- No passwords.
- No email collection.
- No phone number collection.
- Individual and group assignment support.
- Live A4 preview.
- PDF, PNG and print export.

### Data Storage

- Submitted academic information must be stored in Supabase.
- Student names and IDs are treated as personal information.
- The application must disclose data collection and its purpose.
- Access to submitted information must be restricted.
- No public exposure of student submissions.

### Deployment

- Production deployment is not yet authorized.
- No production infrastructure changes without explicit permission.

---

## 6. Current Blockers & Pending Decisions

| Item | Status |
|---|---|
| Documentation preparation | Partial — 12 specifications organized under `docs/`; 4 referenced documents remain missing |
| Initial repository inspection | Completed |
| Application foundation | Completed — Next.js App Router foundation installed and verified |
| Supabase project selection for UH | Pending confirmation |
| Supabase database schema | Pending |
| Official university template guidelines | Pending research |
| University logo collection | Pending |
| Privacy policy | Pending preparation |
| Production deployment | Not authorized |

### Important Supabase Decision

The user previously confirmed that Supabase will be the backend and database.

However, it is not yet confirmed whether UH Cover Studio will use:

1. A separate Supabase project.
2. An existing Supabase project used by another application.

Do not connect, modify or create production infrastructure until the user confirms the appropriate setup.

---

## 7. Task Completion History

Record every completed development task below.

### Task 01 — Repository Audit and Project Foundation

Status: Completed

Completion date: 2026-12-16

Implementation summary: Audited the complete tracked repository, verified that only planning/specification Markdown files exist, documented all missing application and infrastructure foundations, classified the feature inventory, reviewed security/Supabase readiness, ran safe available environment checks, and recorded the findings in `reports/TASK-01-AUDIT-REPORT.md`.

Files changed: `reports/TASK-01-AUDIT-REPORT.md` created; `PROJECT_STATUS.md` updated.

Tests performed: Git file/status checks, Node/npm version checks, `npm run`, and `npm audit --omit=dev --audit-level=low`. No application build, lint, type-check, or test suite exists.

Known issues: No application source or package baseline, no `.gitignore`, no `.env.example`, no required `docs/` hierarchy or `AI-START-HERE.md`, and no Supabase integration or migrations.

---

### Task 01.1 — Repository Initialization and Application Foundation

Status: Completed

Completion date: 2026-12-16

Implementation summary: Initialized the Next.js App Router foundation at repository root, configured strict TypeScript and Tailwind design tokens, created the minimal application shell and shadcn-compatible structure, installed approved foundation dependencies, organized 12 existing specifications under `docs/`, created placeholder environment configuration and security ignore rules, and preserved existing instructions and audit reports.

Files changed: Application and configuration files, 12 moved specification documents, `AI-START-HERE.md`, `components.json`, directory structure, `.env.example`, `PROJECT_STATUS.md`, and `reports/TASK-01.1-INITIALIZATION-REPORT.md`.

Tests performed: `npm run typecheck`, `npm run lint`, `npm run build`, local dev-server startup, root-route browser smoke check, and `npm ls --depth=0`.

Known issues: Supabase remains unconfigured; UI/UX guidance is now available, while Privacy/Security and University Directory documents remain missing; ESLint 9.39.5 is retained as the compatible Next plugin baseline.

---

### Task 02 — UI/UX Design System and Application Shell

Status: Completed

Completion date: 2026-12-16

Implementation summary: Implemented the reusable application shell, responsive header and footer, accessible mobile navigation, approved design tokens, typography foundations, and shared UI primitives. Verified desktop/mobile layouts and intentional not-found behavior for unimplemented routes.

Files changed: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `components/`, `docs/13-UI-UX-GUIDELINES.md`, `AGENTS.md`, `README.md`, `PROJECT_STATUS.md`, and `reports/TASK-02-IMPLEMENTATION-REPORT.md`.

Tests performed: `npm run typecheck`, `npm run lint`, `npm run build`, complete `npm audit`, browser overflow/navigation checks, and `git diff --check`.

Known issues: Privacy/Security and University Directory documents remain future dependencies. Dialog, dropdown, and tooltip primitives remain deferred because no real Task 02 workflow currently requires them.

---

### Task 03 — Landing Page Implementation

Status: Completed

Completion date: 2026-12-17

Implementation summary: Built the complete responsive landing page with hero, value strip, how-it-works, features, university showcase, template showcase, privacy trust section, keyboard-accessible FAQ accordion, and final CTA. Added page title, description, and Open Graph metadata while reusing the Task 02 shell.

Files changed: `app/page.tsx`, `components/layout/footer.tsx`, `components/landing/`, `PROJECT_STATUS.md`, `reports/TASK-03-IMPLEMENTATION-REPORT.md`, and two screenshot artifacts in `reports/`.

Tests performed: `npm run typecheck`, `npm run lint`, `npm run build`, complete `npm audit`, desktop/mobile Playwright viewport checks, FAQ keyboard interaction, CTA destination checks, footer link checks, and `git diff --check`.

Known issues: `/create`, `/templates`, `/universities`, `/about`, `/privacy`, and `/contact` remain future or intentionally not-found destinations until their roadmap tasks implement them. Export, editor, preview, university search, and database functionality remain deferred.

---

### Task 04 — Bangladesh University Directory

Status: Completed

Completion date: 2026-12-17

Implementation summary: Implemented a centralized typed university directory, responsive `/universities` selection interface, `/create` redirect, stable selection data, search with aliases, Universal and Other University options, Other University validation, unit tests, and desktop/mobile screenshots.

Files changed: `lib/universities.ts`, `app/universities/page.tsx`, `app/universities/university-directory.tsx`, `app/create/page.tsx`, `tests/universities.test.ts`, `docs/09-UNIVERSITY-DIRECTORY.md`, `package.json`, `tsconfig.json`, `PROJECT_STATUS.md`, and `reports/TASK-04-IMPLEMENTATION-REPORT.md`.

Tests performed: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git diff --check`, unit tests, and Playwright desktop/mobile/search/selection checks.

Known issues: University-specific templates and the cover editor remain deferred. Directory selections are temporary browser session state and are not persisted in Supabase.

---

### Task 05 — Template Management System

Status: Completed

Completion date: 2026-12-17

Implementation summary: Implemented a centralized typed template registry for all six Universal template entries, pure search/filter utilities, `/templates` gallery with filters and empty states, placeholder previews, selection eligibility rules, and a session handoff contract preserving university selection.

Files changed: `lib/templates.ts`, `app/templates/page.tsx`, `app/templates/template-gallery.tsx`, `tests/templates.test.ts`, `PROJECT_STATUS.md`, `reports/TASK-05-IMPLEMENTATION-REPORT.md`, and two Task 05 screenshot artifacts.

Tests performed: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git diff --check`, unit tests, and Playwright desktop/mobile/gallery/filter checks.

Known issues: Actual template renderers were completed in Task 06. University-specific templates, editor, and export functionality remain deferred.

---

### Task 06 — Universal Cover Templates

Status: Completed

Completion date: 2026-12-17

Implementation summary: Implemented six genuine A4 React/CSS Universal cover renderers, a shared cover-data contract, keyed renderer registry, real gallery previews, sample preview routes, long-text and group handling, tests, and screenshots.

Files changed: `lib/cover-template-types.ts`, `lib/template-renderer-ids.ts`, `components/templates/`, `app/templates/[templateId]/page.tsx`, `app/templates/template-gallery.tsx`, `lib/templates.ts`, `app/globals.css`, `tests/cover-templates.test.ts`, `PROJECT_STATUS.md`, and `reports/TASK-06-IMPLEMENTATION-REPORT.md`.

Tests performed: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git diff --check`, unit tests, and Playwright gallery/A4 preview checks.

Known issues: Full cover editor, PDF/PNG/print, and Supabase storage remain deferred. No official university template guidelines or permitted logos were verified for Task 07.

---

### Task 07 — University-Specific Templates

Status: Completed

Completion date: 2026-12-17

Implementation summary: Added 10 UH-designed university-oriented A4 renderers, centralized university-template registry, university filtering/search integration, real gallery and sample preview routes, and 10 university screenshot artifacts.

Files changed: `lib/university-template-registry.ts`, `components/templates/university/`, `components/templates/renderer-registry.tsx`, `components/templates/template-preview.tsx`, `app/templates/[templateId]/page.tsx`, `app/templates/template-gallery.tsx`, `lib/templates.ts`, `tests/university-templates.test.ts`, `PROJECT_STATUS.md`, and `reports/TASK-07-IMPLEMENTATION-REPORT.md`.

Tests performed: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git diff --check`, registry/render tests, and Playwright gallery/A4 preview checks.

Known issues: Official university formatting guidelines and permitted logos were not verified. All 10 designs are explicitly UH-original and not official institutional templates. Editor, export, and Supabase work remain deferred.

---

### Task 08 — Cover Information Editor

Status: Completed

Completion date: 2026-12-17

Implementation summary: Added the frontend Cover Information Editor at `/create`, centralized Zod/RHF data contract, university/template selection display, required and optional fields, group-member handling, validation, and an in-memory preview-ready completion state.

Files changed: `lib/cover-information.ts`, `app/create/cover-editor.tsx`, `app/create/page.tsx`, `app/universities/university-directory.tsx`, `app/templates/template-gallery.tsx`, `tests/cover-information.test.ts`, `PROJECT_STATUS.md`, and `reports/TASK-08-IMPLEMENTATION-REPORT.md`.

Tests performed: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git diff --check`, editor validation tests, and Playwright desktop/mobile/validation/group checks.

Known issues: Live A4 preview, PDF/PNG/print export, Supabase storage, and production submission remain deferred. No academic form values are persisted.

---

### Task 09 — Live A4 Preview Engine

Status: Completed

Completion date: 2026-12-17

Implementation summary: Completed Phase A Task 08 verification, corrected group/selection/submit defects, added live RHF-to-renderer data conversion, desktop sticky preview, mobile Edit/Preview tabs, A4 scaling, and live university/template switching.

Files changed: `lib/live-preview-data.ts`, `app/create/cover-editor.tsx`, `lib/cover-information.ts`, `tests/cover-information.test.ts`, `PROJECT_STATUS.md`, and `reports/TASK-09-IMPLEMENTATION-REPORT.md`.

Tests performed: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git diff --check`, live converter tests, and Playwright desktop/mobile/live-update/switching checks.

Known issues: PDF/PNG/print, Supabase submission/storage, and production export remain deferred. Automatic fit for extreme content is not a PDF-level layout engine.

---

### Task 10 — PDF, PNG & Print Export

Status: Completed

Completion date: 2026-12-17

Implementation summary: Added local PDF/PNG/print export actions to `/create`, reused the real A4 preview article, added `html-to-image` and `jspdf`, validated centralized form data before export, added safe filenames and loading/error feedback, and implemented A4 print rules.

Files changed: `app/create/cover-editor.tsx`, `app/globals.css`, `components/templates/cover-page.tsx`, `components/templates/template-preview.tsx`, `lib/export-config.ts`, `lib/export-cover.ts`, `tests/export-config.test.ts`, `TASK-10-IMPLEMENTATION-REPORT.md`, report screenshots/output evidence, and `PROJECT_STATUS.md`.

Tests performed: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git diff --check`, and browser PNG/PDF initiation checks. Browser PNG was verified at 2480 × 3508; PDF raw structure showed 1 A4 page.

Known issues: PDF Unicode is rasterized; native print-dialog/physical printer output could not be fully proven in integrated print emulation; extreme-template overflow remains a layout limitation inherited from Task 09.

---

### Task 14.6 — Complete UGC University Directory

Status: Completed

Completion date: 2026-12-17

Implementation summary: Expanded the centralized directory using official UGC public, private and international CSV snapshots. Verified 61 public, 117 private and 3 international university records for 181 unique institutions, preserved all 10 existing priority IDs and university-specific template associations, corrected category/filter behavior, kept Universal and Other University separate, and added UGC-focused tests and desktop/mobile browser captures.

Files changed: `lib/universities.ts`, `app/universities/university-directory.tsx`, `tests/universities.test.ts`, `tests/university-templates.test.ts`, `docs/09-UNIVERSITY-DIRECTORY.md`, `tasks/TASK-14.6-COMPLETE-UGC-UNIVERSITY-DIRECTORY.md`, `tasks/TASK-14.6-UGC-UNIVERSITY-DIRECTORY-REPORT.md`, `reports/TASK-14.6-directory-desktop-1440.png`, `reports/TASK-14.6-directory-mobile-375.png`, and `PROJECT_STATUS.md`.

Tests performed: `npm test` (92/92 passing), `npm run typecheck` (passing), `npm run lint` (0 errors, 2 existing Next.js `<img>` warnings), `npm run build` (passing), `git diff --check` (passing), and local Playwright desktop/mobile directory captures.

Known issues: UGC source snapshots contain 6 public and 10 private records with missing or invalid official website values; these remain `null` instead of guessed URLs. Several additional private names may require future abbreviation or location verification. No unofficial logos or official university guidelines were added.

---

## 8. Known Issues

1. **High:** Supabase project selection, client setup, migrations, RLS, and submission storage remain absent and require explicit owner infrastructure approval.
2. **Medium:** Two future task documents remain missing: Privacy/Security and University Directory.
3. **Medium:** The template specification mismatch is resolved: `docs/07-TEMPLATE-SPECIFICATION.md` is canonical.
4. **Low:** ESLint 9.39.5 is the compatible peer baseline for Next 16.5.2; npm reports that ESLint 9 is no longer supported by the registry even though this package combination passes lint.
5. **Informational:** Export dependencies `html-to-image` and `jspdf` are installed for Task 10; Supabase dependencies/infrastructure remain deferred.

Record additional discovered issues here with:

- Issue description.
- Severity.
- Affected files or features.
- Reproduction steps.
- Resolution status.

Do not remove unresolved issues merely to make the project appear complete.

---

## 9. Development Session Log

Add a new entry after each completed task.

| Date | Task | Result | Notes |
|---|---|---|---|
| 2026-12-14 | Documentation planning | In progress | Initial project handbook preparation |
| 2026-12-16 | Task 01 — Repository Audit and Project Foundation | Completed | Repository and implementation audit completed; no application files or infrastructure changed; Task 02 awaiting owner approval |
| 2026-12-16 | Task 01.1 — Repository Initialization and Application Foundation | Completed | Next.js foundation initialized, dependencies and design tokens configured, documentation organized, and type/lint/build/runtime checks passed |
| 2026-12-16 | Task 02 — UI/UX Design System & Application Shell | Completed | Responsive header/footer, mobile navigation, design tokens, shared components, and root shell implemented and verified; Task 03 awaiting owner approval |
| 2026-12-17 | Task 03 — Landing Page Implementation | Completed | Complete responsive landing page, native FAQ accordion, SEO metadata, desktop/mobile screenshots, and all required content sections verified; Task 04 awaiting owner approval |
| 2026-12-17 | Task 04 — Bangladesh University Directory | Completed | Typed local directory, responsive selection route, search, aliases, Universal/Other options, validation, tests, and screenshots implemented; Task 05 awaiting owner approval |
| 2026-12-17 | Task 05 — Template Management System | Completed | Central template registry, pure utilities, responsive gallery, coming-soon statuses, selection handoff contract, tests, and screenshots implemented; Task 06 awaiting owner approval |
| 2026-12-17 | Task 06 — Universal Cover Templates | Completed | Six genuine A4 React/CSS renderers, keyed renderer registry, real gallery previews, sample preview routes, tests, and screenshots implemented; Task 07 awaiting owner approval |
| 2026-12-17 | Task 07 — University-Specific Templates | Completed | Ten UH-designed university-oriented A4 renderers, central university registry, gallery university filtering/search, preview routes, tests, and screenshots implemented; Task 08 awaiting owner approval |
| 2026-12-17 | Task 08 — Cover Information Editor | Completed | React Hook Form/Zod cover editor, centralized data contract, validation, group-member handling, in-memory completion state, tests, screenshots, and final quality gates implemented; Task 09 awaiting owner approval |
| 2026-12-17 | Task 09 — Live A4 Preview Engine | Completed | React Hook Form live subscription, shared renderer data conversion, desktop/mobile preview tabs, A4 scaling, university/template live switching, tests, screenshots, and final quality gates implemented; Task 10 awaiting owner approval |
| 2026-12-17 | Task 10 — PDF, PNG & Print Export | Completed | Local DOM raster/PDF/print export controls, A4 2480x3508 PNG output, one-page A4 PDF output, validation, filenames, privacy checks, tests, browser evidence, and quality gates implemented; Task 11 not started |
| 2026-12-17 | Task 11 — Supabase Backend & Database | Implemented; live verification pending | Server-only Supabase integration, migration/RPC, POST submission API, consent UI, idempotency, RLS baseline, tests, and honest missing-configuration behavior implemented; project credentials required for live insert verification |
| 2026-12-17 | Task 12 — Admin OTP Login Portal and Admin Dashboard | Implementation complete; live verification pending | Three-admin allowlist, Supabase Email OTP routes/UI, SSR session utilities, protected dashboard/details, admin RLS migration, tests, and configuration-state handling implemented; live project credentials/accounts required |
| 2026-12-17 | Task 14.6 — Complete UGC University Directory | Completed | 181 UGC university records integrated, category/filter behavior corrected, listing status marked unclear, and desktop/mobile browser captures added |
| 2026-12-17 | Task 15 — Complete Testing and Quality Assurance | Local QA complete; live blockers remain | 96 tests pass, typecheck/build/diff pass, lint has 2 existing `<img>` warnings, local browser evidence captured, UGC migration and professional-theme migration gaps fixed; live Supabase/OTP, persistent rate limiting and owner policy decisions remain unverified |
| 2026-12-18 | Task 16 — Production Preparation, Phase A | Audit complete; Phase B/C blocked | Repository, migrations, security, UGC, environment, Vercel, quality gates and rollback/readiness findings documented; no migrations applied and no deployment or infrastructure changes made |
| 2026-12-18 | Undergraduate Hub branding and footer update | Completed | Added the provided Undergraduate Hub logo to the header and app icon, and expanded the footer with products, social links, backed-by information and the 2026-2027 copyright statement |
| 2026-12-18 | Export consent placement update | Completed | Removed the always-visible privacy/consent block and preview notice from the template editor; PDF/PNG export opens consent confirmation only when required |
| 2026-12-17 | Task 14.6 — Complete UGC University Directory | Completed | 181 UGC university records organized by public/private/international category, stable IDs preserved, Universal/Other behavior corrected, directory tests passed, and desktop/mobile screenshots captured |

Keep historical entries. Do not overwrite previous session records.

---

## 10. Instructions for AI Agents

Before starting any task:

1. Read `AGENTS.md`.
2. Read `README.md`.
3. Read this `PROJECT_STATUS.md`.
4. Read the documentation relevant to the assigned task.
5. Inspect the actual repository state.
6. Compare the repository against the documented progress.

After completing a task:

1. Verify the implementation.
2. Run relevant tests.
3. Update the task checkbox.
4. Update the completed task count.
5. Record the completion date.
6. Record files changed.
7. Record test results.
8. Document unresolved issues.
9. Update the session log.
10. Identify the next task without starting it.

### Critical Rules

- Never assume a task is complete because documentation says it should be.
- Never mark untested features as verified.
- Never delete historical development records.
- Never change approved project decisions without recording the change.
- Never proceed to the next task without user authorization.
- Keep this document synchronized with the actual repository.

---

## 11. Definition of Project Completion

UH Cover Studio can be considered ready for production only when:

- All 14 development tasks are completed.
- All critical features are tested.
- All major security requirements are verified.
- PDF and PNG exports work correctly.
- A4 output is accurate.
- Desktop and mobile experiences are verified.
- Supabase data handling is secure.
- Privacy documentation is available.
- Production configuration has been reviewed.
- The user explicitly authorizes deployment.

**Project principle: Record verified progress, not assumed progress.**
