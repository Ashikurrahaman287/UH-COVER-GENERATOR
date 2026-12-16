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
| Project Phase | Application Foundation |
| Total Development Tasks | 14 |
| Completed Tasks | 1 |
| Current Task | Task 01.1 — Repository Initialization and Application Foundation |
| Next Development Task | Task 02 — UI/UX Design System & Application Shell (awaiting owner approval) |
| Frontend | Next.js + TypeScript |
| Backend | Supabase |
| Database | Supabase PostgreSQL |
| Hosting | Vercel |
| Deployment Authorized | No |

## 2. Overall Progress

**Initial progress: 0 / 14 development tasks completed.**

The documentation preparation process is separate from the 14 development tasks.

Do not count a drafted document as a completed application development task.

---

## 3. Development Task Tracker

### Phase 1 — Foundation & Design

- [x] Task 01 — Repository Audit and Project Foundation
- [x] Task 01.1 — Repository Initialization and Application Foundation
- [ ] Task 02 — UI/UX Design System & Application Shell
- [ ] Task 03 — Landing Page

### Phase 2 — Core Product Development

- [ ] Task 04 — Bangladesh University Directory
- [ ] Task 05 — Template Management System
- [ ] Task 06 — Universal Cover Templates
- [ ] Task 07 — University-Specific Templates
- [ ] Task 08 — Cover Information Editor
- [ ] Task 09 — Live A4 Preview Engine
- [ ] Task 10 — PDF, PNG & Print Export

### Phase 3 — Backend & Security

- [ ] Task 11 — Supabase Backend & Database
- [ ] Task 12 — Privacy, Security & Admin Data Access

### Phase 4 — Quality Assurance & Launch

- [ ] Task 13 — Complete Testing & Quality Assurance
- [ ] Task 14 — Production Preparation & Deployment

---

## 4. Documentation Preparation Tracker

These files must be prepared before the main development tasks begin.

- [x] File 01 — AGENTS.md (Draft prepared)
- [x] File 02 — README.md (Draft prepared)
- [ ] File 03 — PROJECT_STATUS.md (Current document)
- [ ] File 04 — docs/01-PROJECT-OVERVIEW.md
- [ ] File 05 — docs/02-PRODUCT-REQUIREMENTS.md
- [ ] File 06 — docs/03-DESIGN-SYSTEM.md
- [ ] File 07 — docs/04-UI-UX-GUIDELINES.md
- [ ] File 08 — docs/05-TECHNICAL-ARCHITECTURE.md
- [ ] File 09 — docs/06-DATABASE-SCHEMA.md
- [ ] File 10 — docs/07-PRIVACY-AND-SECURITY.md
- [ ] File 11 — docs/08-TEMPLATE-SPECIFICATIONS.md
- [ ] File 12 — docs/09-UNIVERSITY-DIRECTORY.md
- [ ] File 13 — docs/10-TESTING-AND-QA.md
- [ ] File 14 — docs/11-TASK-ROADMAP.md

**Note:** The checkboxes above indicate documentation drafts prepared in the planning conversation, not files verified as committed to GitHub. Confirm each file exists in the repository before marking it committed.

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

Known issues: Supabase remains unconfigured; four instruction-referenced documentation files remain missing; ESLint 9.39.5 is retained as the compatible Next plugin baseline.

---

## 8. Known Issues

1. **High:** Supabase project selection, client setup, migrations, RLS, and submission storage remain absent and require explicit owner infrastructure approval.
2. **Medium:** Four documentation files referenced by the instruction set remain missing: UI/UX Guidelines, Privacy/Security, University Directory, and Task Roadmap.
3. **Medium:** The template specification is named `docs/07-TEMPLATE-SPECIFICATION.md`, while some instruction text refers to `08-TEMPLATE-SPECIFICATIONS.md`.
4. **Low:** ESLint 9.39.5 is the compatible peer baseline for Next 16.5.2; npm reports that ESLint 9 is no longer supported by the registry even though this package combination passes lint.
5. **Informational:** No PDF, PNG, export, or Supabase dependencies were intentionally installed.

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
