# UH Cover Studio — Product Requirements Document (PRD)

**Product:** UH Cover Studio  
**Organization:** Undergraduate Hub  
**Document Type:** Product Requirements Document  
**Version:** 1.0  
**Status:** Initial Specification

---

# 1. Purpose

This document defines the functional and non-functional requirements of UH Cover Studio.

The AI development agent must use this document to understand what the application must do and how its features should behave.

Do not independently remove, modify or expand the requirements without approval.

# 2. Product Summary

UH Cover Studio is a free academic cover-page generator for university students across Bangladesh.

Students must be able to:

1. Select a university or universal option.
2. Select an academic document category.
3. Choose an appropriate cover-page template.
4. Enter academic and student information.
5. Preview the cover page in real time.
6. Download the document as PDF or PNG.
7. Print the document.

The application must store submitted academic information in Supabase, following the approved privacy and security requirements.

Student accounts are not required.

# 3. User Types

## 3.1 Student

The primary application user.

A student can:

- Access the application.
- Select a university.
- Browse templates.
- Enter academic information.
- Add group members.
- Preview a cover page.
- Change templates.
- Download or print a document.

Students do not need an account.

## 3.2 Administrator

An administrator may access authorized submission records for legitimate operational purposes.

Administrative access must be separate from the public student interface.

The initial implementation must not assume a public admin dashboard is required. Admin access can use a secure database management workflow until a dedicated interface is approved.

# 4. Functional Requirements

## FR-01: Landing Page

The homepage must introduce UH Cover Studio and make the primary action obvious.

Required sections:

- Header and navigation.
- Hero section.
- Main call-to-action.
- How-it-works section.
- Feature highlights.
- Template showcase.
- University coverage section.
- Frequently asked questions.
- Footer.

### Expected Behavior

- The primary action takes users into the creation workflow.
- The page must clearly communicate that the service is free.
- The layout must work on mobile and desktop.
- Navigation must be functional.
- Avoid unnecessary content and excessive animations.

### Acceptance Criteria

- Homepage loads without critical errors.
- All navigation links work.
- Main call-to-action opens the correct workflow.
- Responsive layout is verified.

## FR-02: University Directory

The application must provide a searchable university directory.

### Requirements

- Support public universities.
- Support private universities.
- Allow additional institution categories where necessary.
- Display university names clearly.
- Display logos where verified assets are available.
- Provide a universal template option.
- Support universities without university-specific templates.

### Expected Behavior

- Users can search by university name.
- Search results update appropriately.
- Selecting a university updates available templates.
- Users can continue using universal templates if their institution is unavailable.

### Acceptance Criteria

- Search works correctly.
- University categories are identifiable.
- The universal option remains available.
- Selecting a university does not erase previously entered information.

## FR-03: Academic Document Categories

The application must support these categories:

1. Assignment.
2. Lab Report.
3. Term Paper.
4. Research Paper.
5. Project Report.
6. Presentation.
7. Case Study.
8. Other.

### Expected Behavior

- The user can select a document category.
- Available templates can be filtered by category.
- The category can influence suggested templates.
- Users can change the category without losing unrelated information.

## FR-04: Template Gallery

The application must provide a visual gallery of available templates.

### Initial Universal Templates

- UH Classic.
- UH Modern.
- UH Professional.
- UH Technical.
- UH Research.
- UH Group.

### Initial University-Specific Priorities

- East West University.
- BRAC University.
- North South University.

### Gallery Requirements

Each template should have:

- Template name.
- Preview image or thumbnail.
- Short description.
- Template category.
- University association, if applicable.
- Availability status.
- Select action.

### Expected Behavior

- Users can inspect templates before choosing.
- Templates can be filtered by category.
- University-specific templates appear when relevant.
- Universal templates remain accessible.

Do not claim that a template is officially approved by a university without verification.

## FR-05: Academic Information Editor

The editor is the central input interface.

Organize fields into understandable sections.

### A. University Information

| Field | Required |
|---|---|
| University | Yes |
| Department | Yes |
| University logo | No |

The selected university may automatically populate the university name.

### B. Assignment Information

| Field | Required |
|---|---|
| Assignment title | Yes |
| Document category | Yes |
| Course title | Yes |
| Course code | No |
| Semester | No |
| Section | No |

### C. Student Information

| Field | Required |
|---|---|
| Student name | Yes |
| Student ID | Yes |

### D. Instructor Information

| Field | Required |
|---|---|
| Instructor name | Yes |
| Instructor designation | No |

### E. Submission Information

| Field | Required |
|---|---|
| Submission date | Yes |
| Additional information | No |

### F. Group Information

For group assignments:

- Group member name.
- Group member ID.

The initial maximum is 10 members.

### Form Behavior

- Clearly display required fields.
- Mark optional fields appropriately.
- Validate required fields.
- Display understandable validation errors.
- Preserve values when switching templates.
- Preserve values when changing preview mode.
- Allow group members to be added and removed.
- Prevent invalid group member entries.
- Handle long names and titles without breaking the document.
- Do not require email, phone number, password or account registration.

### Important Field Rules

- Do not force students to fill optional fields.
- Do not display empty optional fields in the generated document.
- Do not invent missing academic information.
- Do not silently replace user-entered information.
- Use appropriate input types and validation limits.

## FR-06: Individual and Group Assignment Modes

The application must provide two modes:

1. Individual submission.
2. Group submission.

### Individual Mode

Display one student's name and ID.

### Group Mode

Allow multiple student entries.

Each member must have:

- Name.
- Student ID.

### Expected Behavior

- Switching modes must preserve applicable data.
- The user can add and remove members.
- At least one valid member must exist.
- The template must render the member list correctly.
- Long group lists must not overflow the A4 document.

## FR-07: Live A4 Preview

The application must provide a real-time document preview.

### Requirements

- A4 portrait dimensions.
- Accurate margins.
- Correct alignment.
- Correct logo proportions.
- Appropriate academic typography.
- Correct line spacing.
- Proper handling of long text.
- Correct individual/group rendering.
- No unintended clipping.

### Desktop Layout

Use a two-column workspace:

- Left: Editor.
- Right: Live preview.

### Mobile Layout

Use separate Edit and Preview views or tabs.

### Preview Controls

Provide suitable controls such as:

- Zoom in.
- Zoom out.
- Fit to screen.
- Preview refresh, if needed.

### Acceptance Criteria

The preview must reflect the actual final document layout.

## FR-08: Template Switching

Users must be able to change their selected template.

### Expected Behavior

- Previously entered form information must remain available.
- The preview updates to the new template.
- Template-specific optional fields must be handled correctly.
- Missing optional fields must not break the layout.
- Changing templates must not create duplicate submissions.

## FR-09: PDF Export

PDF is the primary export format.

### Requirements

- A4 portrait page size: 210 × 297 mm.
- Correct margins.
- Embedded or reliably supported fonts.
- Correct Unicode rendering.
- Proper image quality.
- No clipped content.
- No unwanted blank pages.
- Consistent output across supported browsers.

### Acceptance Criteria

The downloaded PDF must visually match the approved A4 preview.

## FR-10: PNG Export

The application must support high-resolution PNG output.

### Requirements

- Print-appropriate image resolution.
- Correct A4 aspect ratio.
- Sharp typography.
- Correct logo quality.
- No clipping.
- Transparent or white background only when appropriate to the template.

## FR-11: Browser Printing

Provide a direct print option.

### Requirements

- Use print-specific styles.
- Hide unnecessary application interface elements.
- Print only the document.
- Preserve A4 dimensions.
- Avoid browser navigation and editor controls in the printed output.

## FR-12: Supabase Submission Storage

The application must store submitted academic information in Supabase.

### Information to Store

- University identifier or name.
- Department.
- Student name.
- Student ID.
- Course title.
- Course code.
- Assignment title.
- Document category.
- Semester and section.
- Instructor information.
- Submission date.
- Group member information.
- Selected template identifier.
- Submission timestamp.
- Necessary technical metadata.

### Requirements

- Submit data through a secure server-side endpoint.
- Validate submitted values on the server.
- Use appropriate database constraints.
- Protect stored records.
- Restrict access using RLS.
- Prevent public users from reading other submissions.
- Do not store unnecessary personal or technical information.
- Document retention and deletion procedures.

### Submission Timing

Save the submitted information as part of the Generate/Download workflow, rather than silently storing every keystroke.

The system should avoid duplicate records when users download the same document in multiple formats or retry an operation.

The exact submission lifecycle and retry strategy must be documented during backend implementation.

## FR-13: Privacy Notice

Provide a clear privacy notice explaining:

- What academic information is collected.
- Why the information is stored.
- Where it is processed or stored.
- Who can access it.
- How long it is retained.
- How users can request deletion or information about their records.

Display a concise notice near the Generate or Download action and link to the full Privacy Policy.

No separate data-saving checkbox is required by the current product decision, but collection must not be hidden.

## FR-14: Error and Loading States

The application must provide understandable feedback for:

- Loading university information.
- Loading templates.
- Form validation.
- Preview generation.
- PDF export.
- PNG export.
- Submission storage.
- Network failures.
- Server errors.

Avoid silent failures.

Provide retry options where appropriate.

## FR-15: About, Contact and Privacy Pages

Provide:

- About Undergraduate Hub.
- Contact information.
- Privacy Policy.

Do not invent contact details or organizational claims.

Use approved information supplied by the user.

# 5. Non-Functional Requirements

## NFR-01: Performance

- Keep the application responsive.
- Optimize images and fonts.
- Avoid unnecessary client-side processing.
- Load only necessary resources.
- Avoid unnecessarily large dependencies.

## NFR-02: Accessibility

- Use semantic HTML.
- Provide accessible form labels.
- Support keyboard navigation.
- Maintain sufficient contrast.
- Display clear validation errors.
- Provide accessible button names.

## NFR-03: Compatibility

Test supported current versions of:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari where available.

## NFR-04: Responsive Design

The application must remain usable across desktop, tablet and mobile devices.

## NFR-05: Data Security

- Secure server-side validation.
- Appropriate RLS policies.
- Protected secrets.
- Restricted administrative access.
- Abuse prevention.
- Safe error handling.

## NFR-06: Document Accuracy

The preview, PDF, PNG and print output must preserve the intended document layout.

## NFR-07: Unicode Support

Support English and Bangla text where appropriate.

Verify font availability and export behavior rather than assuming browser rendering guarantees correct PDF output.

# 6. Form State and Data Preservation

The application must maintain user-entered information during the creation workflow.

Examples:

- Switching templates must not erase form information.
- Changing preview modes must not erase form information.
- Adding group members must not erase existing members.
- Removing one member must not affect other members.
- Changing document categories must not erase unrelated fields.

If a user refreshes or closes the page, persistence behavior should be deliberately designed and documented.

Do not persist sensitive student information in browser storage unnecessarily. Any local draft persistence must have an explicit purpose, safe implementation and clear lifecycle.

# 7. Template Rendering Requirements

Templates must be modular and reusable.

Every template must define:

- Template identifier.
- Template name.
- University association.
- Applicable document categories.
- Supported fields.
- Layout rules.
- Typography rules.
- Logo placement.
- Spacing and margin rules.
- Group member rendering behavior, where supported.

The template renderer must use a consistent data structure.

Do not duplicate the entire editor or export engine for each template.

# 8. Document Formatting Requirements

All generated cover pages must follow these baseline rules:

| Property | Requirement |
|---|---|
| Page size | A4 |
| Width | 210 mm |
| Height | 297 mm |
| Orientation | Portrait |
| Output | PDF, PNG and Print |
| Text handling | Unicode-aware |
| Logos | Preserve aspect ratio |
| Layout | No unintended overflow |
| Background | Print-friendly |

Individual templates may define their own margins, typography and academic layout, provided they remain within the page boundaries.

# 9. Out-of-Scope Requirements

Do not implement these in the initial MVP without approval:

- Student authentication.
- User profiles.
- Email or SMS verification.
- Password recovery.
- Subscription management.
- Payment gateway.
- AI assignment writing.
- Document collaboration.
- Public student submission sharing.
- Student social networking.
- Unrelated Undergraduate Hub services.

# 10. Acceptance and Completion Rules

A feature is complete only when:

1. Its requirements are implemented.
2. Its expected behavior is verified.
3. Validation and error states work.
4. Relevant responsive behavior is tested.
5. No critical regression is introduced.
6. Documentation is updated.
7. Test results are reported accurately.

A visual placeholder is not a completed feature.

A button without a working action is not a completed feature.

A mocked database response is not a completed Supabase integration.

An untested export is not a verified export feature.

# 11. Priority Levels

Use these priorities during implementation.

| Priority | Meaning |
|---|---|
| P0 | Essential for core functionality or security |
| P1 | Important for a complete MVP |
| P2 | Useful enhancement |
| P3 | Future possibility |

Core creation workflow, A4 preview, exports and secure submission handling are P0.

Responsive behavior, university selection and template coverage are essential MVP requirements.

# 12. AI Development Instructions

Before implementing a feature:

1. Read this document.
2. Read the relevant architecture and design documentation.
3. Inspect the repository.
4. Identify dependencies.
5. Confirm the feature's scope.
6. Implement only the assigned task.
7. Test actual behavior.
8. Update project documentation.

Do not change the product requirements without approval.

When an implementation decision is unclear, record the assumption and ask before making significant changes.

**Primary objective: Deliver a reliable, professional and completely free academic cover-page generator for university students across Bangladesh.**
