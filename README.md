# UH Cover Studio   

### A Free Academic Cover Page Generator for University Students in Bangladesh

**UH Cover Studio** is a free web-based academic cover-page generator developed by **Undergraduate Hub**.

It helps university students create professional, well-formatted academic cover pages for assignments, lab reports, term papers, research papers, projects and other university submissions.

Students can select their university, choose a suitable template, enter their academic information, preview the document and download it in PDF or PNG format.

---

## 1. Project Overview

| Property | Details |
|---|---|
| Product Name | UH Cover Studio |
| Organization | Undergraduate Hub |
| Product Type | Academic Web Application |
| Target Audience | University Students Across Bangladesh |
| Pricing | Completely Free |
| Frontend | Next.js |
| Programming Language | TypeScript |
| UI Framework | Tailwind CSS |
| Component Library | shadcn/ui |
| Backend | Supabase |
| Database | Supabase PostgreSQL |
| Hosting | Vercel |

## 2. Vision

Our vision is to make academic document preparation easier, faster and more accessible for university students across Bangladesh.

Students should not need to spend unnecessary time designing assignment cover pages manually.

UH Cover Studio aims to provide a simple platform where students can generate professional academic cover pages within minutes.

The long-term vision is to expand Undergraduate Hub into a wider digital student ecosystem. However, the initial development priority is the cover-page generator.

## 3. Target Audience

The application is intended for students from:

- Public universities in Bangladesh.
- Private universities in Bangladesh.
- Other recognized higher education institutions.
- Students who prefer universal academic templates.

The application must not be restricted to a particular university.

## 4. Main Features

### 4.1 University Selection

Students can:

- Search for their university.
- Browse public and private universities.
- Select their institution.
- Choose universal templates when their university is unavailable.

### 4.2 Academic Cover Templates

The initial universal templates are:

1. UH Classic.
2. UH Modern.
3. UH Professional.
4. UH Technical.
5. UH Research.
6. UH Group.

Initial university-specific template priorities:

- East West University (EWU).
- BRAC University (BRACU).
- North South University (NSU).

University-specific templates must follow verified official guidelines where available. Otherwise, they must be identified as suggested UH designs.

### 4.3 Academic Document Categories

The generator should support:

- Assignment.
- Lab Report.
- Term Paper.
- Research Paper.
- Project Report.
- Presentation.
- Case Study.
- Other.

### 4.4 Student Information

Students can enter:

- University.
- Department.
- Student name.
- Student ID.
- Course title.
- Course code.
- Assignment title.
- Assignment type.
- Semester and section.
- Instructor name.
- Instructor designation.
- Submission date.

Optional fields must remain optional.

### 4.5 Group Assignment

The application should support group submissions with multiple students.

Each member can provide:

- Name.
- Student ID.

The initial recommended maximum is 10 group members.

### 4.6 Live Preview

Students should see their cover page update as they enter information or change templates.

The preview must accurately represent the final exported document.

### 4.7 Export Options

Students can:

- Download PDF.
- Download high-resolution PNG.
- Print directly.

The generated document must use A4 portrait dimensions.

---

## 5. User Journey

The primary workflow is:

1. Open UH Cover Studio.
2. Select a university or universal template option.
3. Browse available templates.
4. Select a template.
5. Enter academic information.
6. Review the live A4 preview.
7. Generate and download the cover page.

The process should be simple, fast and intuitive.

Students should not need to create an account or log in.

---

## 6. Design Identity

The selected design identity is **Ocean Blue + Teal + White**.

### Brand Colors

| Color | Hex Code |
|---|---|
| Ocean Blue | `#0756A5` |
| Sky Blue | `#55A9F5` |
| Background | `#F4F8FC` |
| Surface | `#FFFFFF` |
| Main Text | `#172B45` |
| Accent Teal | `#008C98` |
| Success | `#16A34A` |

### Visual Direction

The application should have:

- A professional SaaS-style interface.
- Minimal and clean layouts.
- Clear visual hierarchy.
- Consistent spacing.
- Modern typography.
- Accessible colors and controls.
- Responsive layouts.
- Professional academic document templates.

Avoid unnecessary animations, cluttered layouts and excessive decorative effects.

The web application and generated cover pages must have distinct design purposes: the web interface should feel like a modern SaaS product, while the exported documents should look like formal academic submissions.

---

## 7. Technical Architecture

### Frontend

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Lucide icons.

### Forms

- React Hook Form.
- Zod validation.

### Backend and Database

- Supabase.
- PostgreSQL.
- Next.js Route Handlers for secure server-side operations.

### Hosting

- Vercel.

### Document Generation

Support reliable:

- PDF generation.
- PNG generation.
- Browser printing.

The generated files must preserve A4 dimensions, typography, logos and layout.

---

## 8. Supabase Data Storage

UH Cover Studio must store submitted academic information in its Supabase database.

The application does not require student accounts.

The application must not require:

- Email addresses.
- Phone numbers.
- Passwords.
- Student registration.

Information that may be stored includes:

- University.
- Department.
- Student name.
- Student ID.
- Course information.
- Assignment information.
- Instructor information.
- Submission date.
- Group member information.
- Selected template.
- Relevant submission metadata.

### Privacy Requirements

Student names and student IDs are personal information.

The application must clearly disclose that submitted academic information is stored and explain its purpose.

The privacy notice should be concise and visible near the Generate or Download action.

Database access must be restricted and secured through appropriate RLS policies and server-side operations.

Do not expose private student information publicly.

Do not collect unnecessary information.

---

## 9. Responsive Experience

The application must work on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

### Desktop Editor

Use a two-column layout:

- Left panel: Information editor.
- Right panel: Live A4 preview.

### Mobile Editor

Provide a mobile-friendly layout with accessible Edit and Preview views.

The A4 document must remain readable and properly scaled.

---

## 10. Initial Page Structure

Recommended application pages:

| Page | Purpose |
|---|---|
| `/` | Landing page |
| `/universities` | University selection |
| `/templates` | Template gallery |
| `/generator` | Cover information editor |
| `/generator/preview` | Final document preview |
| `/privacy` | Privacy policy |
| `/about` | About Undergraduate Hub |
| `/contact` | Contact information |

The exact routing architecture can be refined during implementation.

---

## 11. Development Roadmap

The project will be developed in 14 tasks.

| Task | Development Scope |
|---|---|
| 01 | Project Documentation & Foundation |
| 02 | UI/UX Design System & Application Shell |
| 03 | Landing Page |
| 04 | Bangladesh University Directory |
| 05 | Template Management System |
| 06 | Universal Cover Templates |
| 07 | University-Specific Templates |
| 08 | Cover Information Editor |
| 09 | Live A4 Preview Engine |
| 10 | PDF, PNG & Print Export |
| 11 | Supabase Backend & Database |
| 12 | Privacy, Security & Admin Data Access |
| 13 | Complete Testing & Quality Assurance |
| 14 | Production Preparation & Deployment |

Each task must be completed and tested before proceeding to the next task.

Refer to `docs/12-IMPLEMENTATION-ROADMAP.md` for the detailed development plan.

---

## 12. Repository Documentation

The repository documentation is the source of truth for the project.

Important files:

- `AGENTS.md` — Permanent AI development instructions.
- `PROJECT_STATUS.md` — Current development progress.
- `docs/01-PROJECT-OVERVIEW.md` — Product vision and overview.
- `docs/02-PRODUCT-REQUIREMENTS.md` — Detailed feature requirements.
- `docs/03-DESIGN-SYSTEM.md` — Visual identity and design tokens.
- `docs/04-TECHNICAL-ARCHITECTURE.md` — Technical architecture.
- `docs/05-DATABASE-SCHEMA.md` — Supabase database structure.
- `docs/07-TEMPLATE-SPECIFICATION.md` — Template requirements.
- `docs/10-TESTING-AND-QA.md` — Testing requirements.
- `docs/12-IMPLEMENTATION-ROADMAP.md` — Development roadmap.

Additional future task documents: `docs/07-PRIVACY-AND-SECURITY.md` and `docs/09-UNIVERSITY-DIRECTORY.md`. The UI/UX guidance is available at `docs/13-UI-UX-GUIDELINES.md`. `docs/11-TASK-ROADMAP.md` is an outdated reference; `docs/12-IMPLEMENTATION-ROADMAP.md` is canonical.

Read `AGENTS.md` before making project changes.

---

## 13. Local Development

### Prerequisites

- Node.js (supported LTS version).
- npm.
- Git.
- Supabase project credentials for backend tasks.

### Installation

```bash
git clone <YOUR_REPOSITORY_URL>
cd uh-cover-studio
npm install
```

### Environment Variables

Create a local `.env.local` file when required.

Example placeholders:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

SUPABASE_SECRET_KEY=your_server_only_secret_key
```

Never commit actual credentials.

Never expose server-only secrets through client-side code.

The exact required environment variables must be documented before implementing backend functionality.

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 14. Development Rules

- Follow `AGENTS.md`.
- Work on one assigned task at a time.
- Do not skip development tasks.
- Do not introduce unapproved features.
- Do not change the brand identity without approval.
- Do not expose student information.
- Do not expose private Supabase credentials.
- Test implementations before reporting completion.
- Update documentation after each task.
- Do not deploy without explicit authorization.

---

## 15. Project Status

Initial status:

**Documentation and planning phase.**

No production deployment is authorized by this document.

The AI coding agent must inspect the actual repository and update this status based on verified implementation progress.

---

## 16. About Undergraduate Hub

UH Cover Studio is a product initiative of **Undergraduate Hub**, a Bangladesh-focused student brand dedicated to academic essentials and student convenience.

The platform aims to make academic preparation more convenient through accessible and useful digital tools.

**UH Cover Studio — Create. Preview. Download.** ASHIK
