# AGENTS.md
# UH Cover Studio — AI Development Instructions

## 1. Project Identity

Project Name: UH Cover Studio  
Organization: Undergraduate Hub  
Product Type: Free Academic Cover Page Generator  
Target Market: University Students Across Bangladesh

UH Cover Studio is a web application that allows university students to create professional academic cover pages for assignments, lab reports, term papers, research papers, projects and other academic submissions.

The application must provide a simple workflow:

1. Select a university or universal template.
2. Choose an academic cover-page design.
3. Enter academic and student information.
4. Preview the cover page in real time.
5. Download the result as PDF or PNG, or print it.

The product must remain completely free to use.

## 2. Primary Development Objective

Build a professional, reliable, responsive and production-ready academic cover-page generator.

The application must prioritize:

- Excellent user experience.
- Professional academic document designs.
- Accurate A4 document rendering.
- Fast and reliable exports.
- Reusable and maintainable code.
- Secure Supabase data storage.
- Accessibility and mobile responsiveness.

Do not introduce unrelated features that distract from the core product.

## 3. Target Users

The application is designed for undergraduate and university students across Bangladesh.

It must support:

- Public universities.
- Private universities.
- Other recognized higher education institutions.
- Students who want to use universal academic templates.
- Individual assignments.
- Group assignments.

Do not restrict the application to East West University or any single institution.

## 4. Approved Brand Identity

Follow the selected UH Cover Studio visual identity.

### Color Palette

- Primary Ocean Blue: #0756A5
- Secondary Sky Blue: #55A9F5
- Background: #F4F8FC
- Surface: #FFFFFF
- Main Text: #172B45
- Accent Teal: #008C98
- Success: #16A34A

Do not randomly introduce a different primary color palette.

### Design Direction

The application should look:

- Professional.
- Minimalist.
- Modern.
- Academic.
- Clean and organized.
- Trustworthy.
- Accessible.

Use consistent typography, spacing, border radii, shadows and component styles.

Avoid excessive gradients, unnecessary animations, excessive glassmorphism, cluttered layouts and decorative elements that reduce usability.

The generated academic documents must look like formal university submissions, not website designs.

Do not create gender-based design themes.

## 5. Technical Architecture

Follow the approved technology stack unless a change is discussed and approved.

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons

### Forms and Validation

- React Hook Form
- Zod

### Backend

- Next.js Route Handlers
- Supabase PostgreSQL

### Hosting

- Vercel

### Export

Support:

- PDF generation.
- High-resolution PNG export.
- Browser printing.

Use appropriate libraries and techniques that preserve the document's A4 dimensions, typography and layout.

Do not add unnecessary dependencies.

## 6. Core Product Requirements

The application must support:

### University Selection

- Searchable university directory.
- Public and private university classifications.
- University-specific options.
- Universal template option.
- University logos where available.

### Template Selection

Initial universal templates:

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

These university-specific designs must be based on verified official guidelines when available. Otherwise, clearly treat them as suggested UH designs, not officially approved university templates.

### Academic Information

Support relevant fields such as:

- University.
- Department.
- Assignment title.
- Assignment type.
- Course title.
- Course code.
- Student name.
- Student ID.
- Section and semester.
- Instructor name.
- Instructor designation, when applicable.
- Submission date.
- Group member names and IDs.

Optional fields must remain optional.

### Live Preview

- Real-time updates.
- A4 portrait document dimensions.
- Accurate typography and spacing.
- Proper logo aspect ratios.
- Long-text handling.
- No unwanted clipping or overflow.
- Responsive editing experience.

### Export

- Download PDF.
- Download PNG.
- Print directly.

PDF output must be the primary export format.

## 7. Student Data and Supabase

The application must store submitted academic information in Supabase.

This is an explicit project requirement.

The application does not require:

- Student registration.
- Student login.
- Passwords.
- Student email addresses.
- Student phone numbers.

Store only the information necessary for the defined application functionality.

Names and student IDs are personal information. Do not describe this information as anonymous.

### Data Protection Requirements

- Use Supabase PostgreSQL.
- Implement secure server-side submission handling.
- Validate all submitted information.
- Enable appropriate Row Level Security (RLS).
- Restrict administrative access.
- Never expose Supabase service-role or secret keys in frontend code.
- Implement reasonable rate limiting and spam protection.
- Document data retention and deletion procedures.
- Do not expose student submissions through public database queries or APIs.

Provide a clear, concise privacy notice explaining the storage of submitted academic information and its purpose.

Do not secretly collect student information.

Do not reuse identifiable academic information for marketing or unrelated purposes without appropriate permission.

## 8. Code Quality Standards

All code must follow these standards:

- Use TypeScript wherever applicable.
- Avoid unnecessary use of `any`.
- Prefer reusable components.
- Keep business logic separate from presentation.
- Keep templates modular.
- Use clear and consistent naming conventions.
- Avoid duplicated code.
- Follow the existing project architecture.
- Validate inputs on both client and server where appropriate.
- Handle errors gracefully.
- Include loading, empty and error states.
- Maintain accessible labels and keyboard navigation.

Do not create unnecessarily complicated abstractions.

Do not rewrite working code without a clear reason.

## 9. Responsive Design Requirements

The application must work properly on:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile phones.

### Desktop Editor

Use a two-column workspace:

- Left: Information editor.
- Right: Live A4 preview.

### Mobile Editor

Use a suitable mobile layout with separate Edit and Preview views or tabs.

Never allow the A4 preview to become unusable on smaller screens.

## 10. Development Workflow

Development must follow the approved 14-task roadmap.

Work on only the task assigned by the user.

For every task:

1. Read the relevant project documentation.
2. Inspect the existing repository.
3. Identify relevant files and dependencies.
4. Prepare an implementation plan.
5. Implement only the assigned scope.
6. Run relevant tests and checks.
7. Fix issues introduced by the implementation.
8. Update project documentation.
9. Update PROJECT_STATUS.md.
10. Report the outcome to the user.

Do not automatically proceed to the next task.

Stop after completing the assigned task and wait for the user's next instruction.

## 11. Testing Requirements

Never claim that a feature works without verifying it.

Where relevant, run:

- TypeScript checks.
- ESLint.
- Unit tests.
- Integration tests.
- End-to-end tests.
- Build verification.

Visually inspect important UI changes.

Test:

- Form validation.
- University selection.
- Template switching.
- Individual and group submissions.
- Live preview.
- PDF export.
- PNG export.
- Printing.
- Mobile responsiveness.
- Bangla and Unicode text rendering.
- Supabase submission handling.
- Privacy and access restrictions.

Clearly report tests that could not be completed.

## 12. Security Rules

- Never commit `.env` files containing real credentials.
- Maintain `.env.example` with placeholder values only.
- Never expose private Supabase credentials.
- Do not bypass RLS for convenience.
- Do not trust client-side validation alone.
- Never make private student submissions publicly readable.
- Avoid logging unnecessary personal information.
- Do not introduce authentication unless explicitly approved.

## 13. Important Development Restrictions

The AI coding agent must NOT:

- Deploy to production without explicit permission.
- Modify production infrastructure without explicit permission.
- Delete existing working features without approval.
- Change the approved brand identity independently.
- Invent university logos or official guidelines.
- Claim unofficial templates are university-approved.
- Add paid features or subscription systems.
- Add student accounts or login functionality.
- Collect email addresses or phone numbers.
- Skip testing to finish faster.
- Silently change the approved technical architecture.
- Mark incomplete functionality as complete.

If an important requirement is unclear, document the uncertainty and ask the user before making a significant architectural decision.

## 14. Documentation Maintenance

Keep the project documentation updated throughout development.

Important files include:

- README.md
- PROJECT_STATUS.md
- docs/01-PROJECT-OVERVIEW.md
- docs/02-PRODUCT-REQUIREMENTS.md
- docs/03-DESIGN-SYSTEM.md
- docs/04-TECHNICAL-ARCHITECTURE.md
- docs/05-DATABASE-SCHEMA.md
- docs/07-TEMPLATE-SPECIFICATION.md
- docs/10-TESTING-AND-QA.md
- docs/12-IMPLEMENTATION-ROADMAP.md

The following instruction-referenced documents do not exist yet:

- docs/13-UI-UX-GUIDELINES.md — approved Task 02 UI/UX reference.
- docs/07-PRIVACY-AND-SECURITY.md — required for Task 12 and overall privacy/security work.
- docs/09-UNIVERSITY-DIRECTORY.md — required for Task 04 university-directory work.
- docs/11-TASK-ROADMAP.md — no longer required because docs/12-IMPLEMENTATION-ROADMAP.md is the verified roadmap.

Do not invent decisions that have not been approved.

When a requirement changes, update the relevant documentation and explain the change.

## 15. Task Completion Report

After each assigned task, provide:

### Task Summary
What was implemented.

### Files Changed
List the important files created, updated or removed.

### Functionality
Explain what now works.

### Testing
List commands executed and their actual results.

### Outstanding Issues
Identify anything incomplete or blocked.

### Documentation
List documentation files updated.

### Next Task
Identify the next task in the roadmap without starting it.

## 16. Final Development Principle

Build UH Cover Studio as a serious, maintainable academic technology product.

Prioritize correctness, usability, privacy, accessibility and professional document quality over unnecessary complexity.

Always follow the approved project requirements and wait for the user's authorization before moving beyond the assigned task.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
