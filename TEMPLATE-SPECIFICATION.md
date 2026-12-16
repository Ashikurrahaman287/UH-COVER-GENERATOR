# UH Cover Studio — Template Specification

**Organization:** Undergraduate Hub  
**Product:** UH Cover Studio  
**Document:** Template Specification  
**Version:** 1.0  
**Status:** Design and implementation specification

---

## 1. Purpose

This document defines the requirements for academic cover-page templates in UH Cover Studio.

Templates are a core product feature. They must be professional, visually distinct, editable through the same academic information form, and exportable as accurate A4 documents.

The system must support:

- Universal academic templates.
- University-specific templates.
- Individual submissions.
- Group submissions.
- Multiple document categories.
- Live preview.
- PDF export.
- PNG export.
- Browser printing.

## 2. Core Template Principles

Every template must:

1. Follow A4 portrait dimensions.
2. Use the same normalized academic information model.
3. Support optional fields.
4. Preserve all entered information.
5. Support Bangla and Unicode text.
6. Render consistently in preview and exports.
7. Avoid unnecessary decoration.
8. Maintain readable typography.
9. Preserve university logo proportions.
10. Work on desktop and mobile preview screens.

Templates must be modular components, not separate independent forms.

## 3. Template Categories

Initial universal templates:

| Template ID | Name | Design Direction |
|---|---|---|
| `uh-classic` | UH Classic | Traditional academic |
| `uh-modern` | UH Modern | Contemporary minimalist |
| `uh-professional` | UH Professional | Corporate academic |
| `uh-technical` | UH Technical | Structured technical |
| `uh-research` | UH Research | Formal research |
| `uh-group` | UH Group | Team submission |

All six templates must be selectable by students regardless of university, subject to their supported document types.

## 4. Shared Academic Information Model

All templates must receive the same normalized data structure.

### University Information

- University name.
- University logo, when available.
- Department name.

### Document Information

- Assignment or document title.
- Document category.
- Course title.
- Course code.
- Semester.
- Section.

### Student Information

- Student name.
- Student ID.

### Instructor Information

- Instructor name.
- Instructor designation.

### Submission Information

- Submission date.
- Additional information.

### Group Information

- Group member names.
- Group member student IDs.

Optional information must not create empty labels or awkward blank spaces.

## 5. A4 Page Specifications

Every template must use:

| Property | Specification |
|---|---|
| Paper | A4 |
| Width | 210mm |
| Height | 297mm |
| Orientation | Portrait |
| Background | White |
| Coordinate consistency | Same layout in preview and export |

### Margins

Use safe content margins.

Recommended initial values:

- Top: 18–22mm.
- Bottom: 18–22mm.
- Left: 18–22mm.
- Right: 18–22mm.

Individual templates may adjust margins slightly, but content must remain within print-safe boundaries.

### Overflow Prevention

- Long titles must wrap naturally.
- Long university names must not overlap logos.
- Large group lists must remain readable.
- Optional fields must collapse cleanly.
- No content should be cut off.
- No unintended second page should be generated.

## 6. Template 01 — UH Classic

**Template ID:** `uh-classic`

<badge>Traditional academic</badge>

### Design Objective

Create a formal, traditional academic cover page suitable for common university submissions.

### Visual Style

- Formal.
- Minimal.
- Symmetrical.
- Structured.
- Conservative academic typography.

### Layout

1. University logo near the top center.
2. University name beneath or beside the logo.
3. Department name.
4. Document category and title.
5. Course information.
6. Student information.
7. Instructor information.
8. Submission date near the bottom.

### Design Rules

- Center-aligned layout.
- Strong title hierarchy.
- Thin divider lines where appropriate.
- Generous whitespace.
- Dark navy or black typography.
- Minimal decorative elements.

### Recommended Typography

- University name: 18–22pt.
- Document title: 18–22pt.
- Section labels: 11–13pt.
- Body information: 11–13pt.

### Best Use Cases

- Assignments.
- Term papers.
- Lab reports.
- General academic submissions.

## 7. Template 02 — UH Modern

**Template ID:** `uh-modern`

<badge>Contemporary minimalist</badge>

### Design Objective

Create a modern academic cover page with clean visual hierarchy and refined spacing.

### Visual Style

- Contemporary.
- Minimalist.
- Clean.
- Professional.
- Balanced asymmetry.

### Layout

1. University name at the top.
2. Small logo positioned near the top section.
3. Accent line or restrained geometric element.
4. Large document title.
5. Course information in a structured block.
6. Student information in a separate block.
7. Instructor and submission information near the bottom.

### Design Rules

- Use Ocean Blue as a restrained accent.
- Use left-aligned text where appropriate.
- Avoid excessive decoration.
- Use clear spacing between information groups.
- Preserve readability.

### Recommended Typography

- University name: 17–20pt.
- Document title: 22–26pt.
- Section headings: 11–12pt.
- Body information: 11–13pt.

### Best Use Cases

- Assignments.
- Presentations.
- Project reports.
- General academic work.

## 8. Template 03 — UH Professional

**Template ID:** `uh-professional`

<badge>Corporate academic</badge>

### Design Objective

Create a polished and formal design suitable for business, management, economics, and professional academic submissions.

### Visual Style

- Executive.
- Refined.
- Corporate.
- Restrained.
- Professional.

### Layout

1. University identity section.
2. Department name.
3. Large title block.
4. Course details.
5. Submitted-by section.
6. Submitted-to section.
7. Date and semester details.

### Design Rules

- Use navy and white as the dominant colors.
- Use subtle horizontal rules.
- Use consistent label alignment.
- Avoid unnecessary graphic elements.
- Keep the page formal.

### Recommended Typography

- University name: 17–20pt.
- Document title: 20–24pt.
- Section labels: 10–12pt.
- Body: 11–13pt.

### Best Use Cases

- Business assignments.
- Case studies.
- Management reports.
- Project reports.
- Term papers.

## 9. Template 04 — UH Technical

**Template ID:** `uh-technical`

<badge>Structured technical</badge>

### Design Objective

Create a structured academic cover page suitable for engineering, computer science, laboratory work, and technical reports.

### Visual Style

- Structured.
- Technical.
- Precise.
- Modern.
- Information-focused.

### Layout

1. University name and logo.
2. Department or faculty name.
3. Technical document title.
4. Course name and code.
5. Student information.
6. Instructor information.
7. Submission information.

### Design Rules

- Use consistent alignment.
- Use structured information blocks.
- Use subtle blue accent lines.
- Use a restrained technical aesthetic.
- Avoid excessive borders or boxes.

### Recommended Typography

- University name: 17–20pt.
- Document title: 19–24pt.
- Section labels: 10–12pt.
- Body: 10.5–12pt.

### Best Use Cases

- Lab reports.
- Programming assignments.
- Engineering reports.
- Technical projects.
- Computer science submissions.

## 10. Template 05 — UH Research

**Template ID:** `uh-research`

<badge>Formal research</badge>

### Design Objective

Create a formal, research-oriented cover page suitable for research papers, term papers, and extended academic reports.

### Visual Style

- Scholarly.
- Formal.
- Minimal.
- Balanced.
- Research-focused.

### Layout

1. University identity.
2. Department.
3. Research or paper title.
4. Course or research information.
5. Author information.
6. Supervisor or instructor information.
7. Submission date.

### Design Rules

- Use restrained typography.
- Allow longer titles.
- Maintain clear title hierarchy.
- Use generous whitespace.
- Avoid decorative illustrations.
- Do not assume every research paper requires the same institutional fields.

### Recommended Typography

- University name: 17–20pt.
- Research title: 20–24pt.
- Body: 11–13pt.
- Section labels: 10–12pt.

### Best Use Cases

- Research papers.
- Term papers.
- Academic reports.
- Extended projects.

## 11. Template 06 — UH Group

**Template ID:** `uh-group`

<badge>Team submission</badge>

### Design Objective

Provide a dedicated cover page layout for group assignments and team projects.

### Visual Style

- Organized.
- Balanced.
- Academic.
- Professional.
- Team-oriented.

### Layout

1. University identity.
2. Department name.
3. Document title.
4. Course information.
5. Group member section.
6. Instructor information.
7. Submission date.

### Group Member Display

Use a structured table or aligned list.

Suggested columns:

| No. | Student Name | Student ID |
|---|---|---|

### Design Rules

- Maintain readable member names and IDs.
- Support multiple members.
- Use consistent row spacing.
- Avoid oversized tables.
- Keep the entire cover page within one A4 page.
- Reduce unnecessary whitespace if the group list becomes long.

### Member Limit

Maximum: 10 total group members, including the representative student.

The editor and backend must follow the same rule.

### Best Use Cases

- Group assignments.
- Group projects.
- Case studies.
- Team reports.
- Collaborative academic submissions.

## 12. University-Specific Templates

University-specific templates will be developed after the universal templates.

Initial priorities:

1. East West University.
2. BRAC University.
3. North South University.

### University-Specific Requirements

For each university:

- Verify university name.
- Verify department formatting where required.
- Verify logo asset and usage permission.
- Research available official cover-page guidelines.
- Record verified requirements.
- Build a separate configuration.
- Test actual A4 output.

### Approval and Accuracy

Do not claim a design is officially approved unless verified.

If no official guidelines are available, label it:

**Suggested UH Design**

Do not fabricate official seals, signatures, accreditation marks, or institutional endorsements.

## 13. Logo Handling

University logos must be handled carefully.

Requirements:

- Maintain original aspect ratio.
- Do not stretch or distort.
- Use high-quality assets.
- Use transparent backgrounds when appropriate.
- Provide sensible maximum dimensions.
- Preserve whitespace around logos.
- Avoid cropping important parts.

If a logo is unavailable, display the university name using typography instead.

Do not substitute an unrelated logo.

## 14. Typography and Unicode

Templates must support:

- English.
- Bangla.
- Common Unicode characters.
- Mixed English and Bangla text.

Requirements:

- Use appropriate font fallbacks.
- Test font loading before export.
- Prevent text clipping.
- Support long names and titles.
- Preserve line breaks.
- Verify that exported PDF and PNG output correctly display Bangla text.

A visually correct browser preview is not sufficient if exported documents show missing characters.

## 15. Template Rendering Architecture

Templates should use a shared component interface.

Suggested structure:

```text
src/features/templates/
├── registry.ts
├── types.ts
├── shared/
│   ├── UniversityHeader.tsx
│   ├── DocumentTitle.tsx
│   ├── CourseInformation.tsx
│   ├── StudentInformation.tsx
│   ├── InstructorInformation.tsx
│   ├── GroupMembers.tsx
│   └── SubmissionDate.tsx
│
├── universal/
│   ├── UHClassic.tsx
│   ├── UHModern.tsx
│   ├── UHProfessional.tsx
│   ├── UHTechnical.tsx
│   ├── UHResearch.tsx
│   └── UHGroup.tsx
│
└── university/
    ├── EWU/
    ├── BRACU/
    └── NSU/
```

The exact structure may be adjusted after repository inspection.

### Shared Components

Reusable components should manage common content.

Avoid duplicating field formatting across every template.

### Template Registry

The registry should map stable template identifiers to their components and metadata.

Do not use arbitrary dynamic imports based on untrusted user input.

## 16. Template Selection and Compatibility

Template selection must respect:

- Active status.
- University compatibility.
- Document category support.
- Individual or group mode.

When switching templates:

- Preserve entered information.
- Update the preview.
- Keep the selected document category.
- Display a clear selected state.
- Do not reload the entire application unnecessarily.

## 17. Preview Requirements

The preview must represent the actual template.

Requirements:

- Correct A4 dimensions.
- Stable layout.
- Accurate text wrapping.
- Correct logo proportions.
- No clipping.
- No overflow.
- Correct conditional field rendering.
- Correct group-member display.

The preview may be scaled visually to fit the editor screen, but its underlying document dimensions must remain A4.

## 18. Export Requirements

Each template must work with:

- PDF export.
- PNG export.
- Browser printing.

All exports must use the same selected template and normalized form values.

Test each template independently.

### PDF

- A4 page size.
- Correct margins.
- Readable text.
- Correct font rendering.
- No unintended second page.

### PNG

- High-resolution output.
- Correct A4 aspect ratio.
- Clean white background.
- No clipping.

### Print

- Hide application navigation.
- Hide form controls.
- Print only the academic document.
- Use A4 print settings.

## 19. Template Testing Matrix

Test all six universal templates against:

| Test Case | Expected Result |
|---|---|
| Short title | Clean layout |
| Long title | Natural wrapping |
| Long university name | No overlap |
| Missing optional course code | No empty label |
| Missing designation | No empty label |
| Bangla student name | Correct rendering |
| Long student name | No clipping |
| Group of 2 | Correct layout |
| Group of 10 | Fits one A4 page |
| Missing university logo | Text-based identity |
| PDF export | Accurate output |
| PNG export | Accurate output |
| Browser printing | Accurate output |

University-specific templates must receive the same testing.

## 20. Future Template Expansion

The architecture should allow additional templates without rewriting the editor.

Potential future templates:

- Minimal Academic.
- Elegant Research.
- Engineering Lab.
- Computer Science Project.
- Business Case Study.
- Thesis Cover.
- Presentation Cover.
- University-approved official formats.

Do not build future templates until the MVP requirements are satisfied or a later task explicitly authorizes them.

## 21. Template Acceptance Criteria

The template system is complete when:

- [ ] Six universal templates are implemented.
- [ ] Templates use a shared data model.
- [ ] Template registry is implemented.
- [ ] Template switching preserves form data.
- [ ] University compatibility works.
- [ ] Optional fields render correctly.
- [ ] Individual submissions render correctly.
- [ ] Group submissions render correctly.
- [ ] All templates use A4 dimensions.
- [ ] Bangla and Unicode are tested.
- [ ] University logos preserve their proportions.
- [ ] Previews match actual exports.
- [ ] PDF export works for every template.
- [ ] PNG export works for every template.
- [ ] Print output works for every template.
- [ ] No template makes unsupported official approval claims.

---

**End of Template Specification Document**
