# UH Cover Studio — User Flows

**Project:** UH Cover Studio  
**Organization:** Undergraduate Hub  
**Document:** User Flows  
**Status:** Development Specification  
**Version:** 1.0

---

## 1. Purpose

This document defines the expected user journeys and interactions throughout UH Cover Studio.

The AI development agent must use these flows when implementing the frontend, form behavior, template selection, live preview, document export, and backend submission process.

The goal is to make the application simple enough for a first-time student while providing a professional experience.

## 2. Core User Journey

The primary journey is:

1. Student visits the website.
2. Student understands what UH Cover Studio does.
3. Student selects their university or the universal option.
4. Student chooses a document category.
5. Student browses available templates.
6. Student selects a template.
7. Student enters academic information.
8. Student previews the A4 cover page.
9. Student adjusts information or changes the template.
10. Student generates and downloads the document.
11. Student can print the document if desired.

The journey should not require account creation, login, email verification, or a password.

## 3. Flow A — Landing Page

### Entry point

`/`

### Steps

1. Display the UH Cover Studio brand and navigation.
2. Present a clear headline explaining the service.
3. Show a primary CTA: **Create Cover Page**.
4. Show a secondary CTA: **Explore Templates**.
5. Present a short explanation of how it works.
6. Display selected template previews.
7. Display supported document categories.
8. Provide links to About, Contact, Privacy Policy, and Terms.

### Expected behavior

- Clicking Create Cover Page navigates to `/create`.
- Clicking Explore Templates navigates to `/templates`.
- The landing page must be responsive.
- Do not force users to register or log in.

## 4. Flow B — University Selection

### Entry point

`/create`

### Steps

1. Display the university selection interface.
2. Allow the student to search for their institution.
3. Display matching university results.
4. Allow the student to select an institution.
5. Provide a **Universal Template** option for students whose university is not listed.
6. Continue to document category selection.

### Requirements

- Search must support partial university names.
- Search should be case-insensitive.
- Students must be able to choose the universal option without selecting a listed institution.
- University selection must not block access to universal templates.
- Do not imply official university approval without verified guidelines.

### Expected result

The application stores the selected university identifier or universal selection in the form state.

## 5. Flow C — Document Category Selection

### Available categories

- Assignment
- Lab Report
- Term Paper
- Research Paper
- Project Report
- Presentation
- Case Study
- Other

### Steps

1. Display document category cards or a selection list.
2. Student chooses one category.
3. The application identifies compatible templates.
4. Student proceeds to template selection.

### Requirements

- Each category should have a short description.
- Selected category must be visually clear.
- Category selection must not erase previously entered information.
- If a category has no specialized template, display compatible universal templates.

## 6. Flow D — Template Selection

### Entry point

`/templates` or the template selection stage in `/create`.

### Steps

1. Display available templates.
2. Show a thumbnail or preview of each template.
3. Display template name and a short description.
4. Indicate whether the template is universal or university-specific.
5. Allow the student to select a template.
6. Continue to the information editor.

### Initial universal templates

- UH Classic
- UH Modern
- UH Professional
- UH Technical
- UH Research
- UH Group

### Requirements

- Template cards must use consistent dimensions.
- Template previews must represent the actual output design.
- Selected templates must be clearly indicated.
- Templates must be compatible with the selected document category.
- Changing templates later must preserve entered form values.

## 7. Flow E — Academic Information Entry

### Entry point

`/create` — information editor.

### Desktop layout

Use a two-column layout:

- Left: Academic information form.
- Right: Live A4 preview.

### Mobile layout

Use an accessible Edit/Preview switch or tabs.

### Information sections

#### A. Institution information

- University
- Department
- Optional university logo

#### B. Document information

- Assignment or document title
- Document category
- Course title
- Course code
- Semester
- Section

#### C. Student information

- Student name
- Student ID

#### D. Instructor information

- Instructor name
- Instructor designation (optional)

#### E. Submission information

- Submission date
- Additional information (optional)

#### F. Group information

When group mode is selected:

- Representative student information
- Additional member names
- Additional member IDs

Maximum group size: 10 students total, including the representative.

### Form behavior

- Validate required fields.
- Clearly indicate optional fields.
- Preserve data while navigating between sections.
- Provide understandable validation messages.
- Do not clear the form when switching templates.
- Prevent accidental data loss during navigation.
- Support Bangla and English text.
- Use appropriate input types and length limits.

### Required field behavior

Only fields necessary to create a usable cover page should be mandatory.

The AI agent must follow the field requirements defined in `docs/02-PRODUCT-REQUIREMENTS.md` and the data model in `docs/07-TEMPLATE-SPECIFICATION.md`.

## 8. Flow F — Live A4 Preview

### Purpose

Students should see the cover page update as they enter information.

### Steps

1. Student enters information.
2. Form state updates.
3. Preview receives the latest valid form values.
4. Selected template renders the document.
5. Student checks the document.
6. Student returns to the form if corrections are required.

### Requirements

- Preview must use A4 portrait dimensions.
- Preview must maintain the selected template's design.
- Text must remain inside safe margins.
- Long titles must wrap correctly.
- University logos must preserve aspect ratio.
- Missing optional information must not create awkward empty spaces.
- Bangla and English text must render correctly.
- Preview must not show unnecessary website UI inside the document.

### Performance

Preview updates should feel responsive. Avoid expensive full-document rendering on every keystroke when a more efficient update strategy is possible.

## 9. Flow G — Change Template

### Steps

1. Student opens template selection or the Change Template control.
2. Application displays compatible templates.
3. Student chooses another template.
4. Application updates the preview.
5. Existing academic information remains unchanged.

### Important rule

**Changing a template must never reset the student's entered information.**

If the new template does not support a specific optional field, preserve that field in the form state even if it is not displayed in the selected design.

## 10. Flow H — Generate and Download

### Purpose

Allow students to export their completed academic cover page.

### Steps

1. Student completes the required information.
2. Student reviews the A4 preview.
3. Student clicks Generate or Download.
4. Application validates the form.
5. Application displays a clear data-storage notice before submission.
6. Application sends the submission to the secure backend.
7. Backend validates and stores the permitted submission data in Supabase.
8. Application generates the requested document format.
9. Student receives the download.

### Supported export options

- Download PDF
- Download PNG
- Print

### Data-storage notice

Before the first submission, show a concise notice near the Generate/Download action.

Suggested text:

"Your submitted cover-page information, including academic details, may be securely stored by Undergraduate Hub in Supabase to operate and improve this service. Please review our Privacy Policy before continuing."

The Privacy Policy must explain:

- What information is collected.
- Why the information is collected.
- Where it is stored.
- Who can access it.
- How long it is retained.
- How students can request deletion.
- Whether information is used for any additional purpose.

Do not describe identifiable student submissions as anonymous.

Do not collect form data on every keystroke. Submit only through the intended generation workflow.

### Important implementation rules

- Avoid duplicate database records when a student downloads multiple formats.
- Use an idempotency mechanism for retries.
- Do not expose Supabase secret keys in browser code.
- Do not claim a download succeeded until the file has actually been generated.
- Handle backend and export failures separately.
- Do not lose the student's form data if submission or export fails.

## 11. Flow I — PDF Export

### Steps

1. Student selects Download PDF.
2. Application validates the information.
3. Application completes the required submission workflow.
4. PDF is generated using the selected template.
5. Student downloads the PDF.

### Requirements

- A4 portrait: 210 × 297 mm.
- Correct margins and typography.
- No clipped or overlapping content.
- Correct Bangla and English font rendering.
- Logo aspect ratio preserved.
- Text must remain readable when printed.
- PDF should match the A4 preview as closely as technically possible.

## 12. Flow J — PNG Export

### Steps

1. Student selects Download PNG.
2. Application validates the information.
3. Application completes the required submission workflow.
4. Application renders the selected template as a high-resolution image.
5. Student downloads the PNG.

### Requirements

- High-resolution output suitable for digital submission.
- No unwanted browser interface or preview controls.
- Correct page dimensions and proportions.
- Correct Bangla and English rendering.
- No clipped text or distorted logos.

## 13. Flow K — Print

### Steps

1. Student clicks Print.
2. Application prepares a print-friendly document.
3. Browser print dialog opens.
4. Student chooses printer or Save as PDF.
5. Student prints or saves the document.

### Requirements

- Print output must use A4 portrait.
- Hide application navigation and controls.
- Avoid printing unnecessary backgrounds or UI elements.
- Preserve document layout.
- Include appropriate print margins.
- Provide a helpful message if the browser does not support the expected print behavior.

## 14. Flow L — Error and Recovery

The application must provide recovery paths for common errors.

| Situation | Expected behavior |
|---|---|
| Required field missing | Highlight the field and explain what is needed |
| Invalid student ID format, if format validation is configured | Explain the expected format without rejecting valid institution-specific IDs unnecessarily |
| University not found | Offer the Universal Template option |
| No matching templates | Show compatible universal templates |
| Backend unavailable | Show a retry option and preserve form values |
| Submission rejected | Explain the issue and allow correction |
| PDF generation fails | Show an error and allow retry |
| PNG generation fails | Show an error and allow retry |
| Print unavailable | Explain the browser limitation |
| Invalid or missing logo | Use a safe placeholder or omit the logo |
| Long text | Wrap text or show a clear validation message |

Never silently discard student information.

## 15. Flow M — Privacy Policy

### Entry point

`/privacy`

Students must be able to access the Privacy Policy from:

- Website footer.
- Relevant submission notice.
- Other appropriate information areas.

### Requirements

- Use plain language.
- Explain Supabase data storage.
- Explain the information collected.
- Explain retention and deletion.
- Explain the purpose of collection.
- Explain how to contact Undergraduate Hub about privacy requests.
- Do not make unsupported claims about security or anonymity.

The Privacy Policy must be published and reviewed before production data collection begins.

## 16. Flow N — About and Contact

### About

`/about`

Explain:

- What UH Cover Studio is.
- Why Undergraduate Hub created it.
- Who can use it.
- What types of academic documents it supports.
- Whether templates are official or suggested designs.

### Contact

`/contact`

Provide a reliable contact method for:

- General questions.
- Technical issues.
- Template correction requests.
- Privacy and data deletion requests.

Do not invent contact information. Use verified Undergraduate Hub contact details when available.

## 17. Navigation Structure

Recommended primary navigation:

- Home
- Create Cover
- Templates
- Universities
- About

Footer navigation:

- Privacy Policy
- Terms
- Contact

Navigation must remain consistent across all pages.

## 18. State Management Requirements

The application should maintain a consistent form state throughout the creation journey.

Important state includes:

- Selected university.
- Selected category.
- Selected template.
- Individual/group mode.
- Academic information.
- Student information.
- Instructor information.
- Submission information.
- Preview state.
- Submission status.
- Export status.

### Persistence rules

- Switching templates must preserve all entered information.
- Moving between editor and preview must preserve all entered information.
- Changing document category must preserve compatible information.
- Failed submissions must not erase form values.
- Do not persist sensitive form information in browser storage by default.
- If session recovery is implemented later, it must be explicitly designed with privacy and retention considerations.

## 19. Accessibility Requirements

- All controls must have accessible labels.
- Forms must be keyboard navigable.
- Focus indicators must be visible.
- Errors must be understandable and associated with their fields.
- Do not rely on color alone to communicate status.
- Buttons must have clear action labels.
- Mobile controls must be usable on small screens.
- Respect reduced-motion preferences.

## 20. Analytics and Event Tracking

Do not introduce third-party tracking or marketing analytics without an approved privacy design.

If basic product analytics are introduced later:

- Track only necessary events.
- Avoid sending student names, IDs, course details, or document contents to analytics.
- Explain relevant collection in the Privacy Policy.
- Do not use submitted academic information for marketing without separate, valid authorization.

## 21. User Flow Acceptance Criteria

The implementation is acceptable when:

- A first-time student can create a cover page without registration.
- A student can select a university or universal option.
- All initial document categories are accessible.
- All six universal templates are selectable.
- Academic information can be entered and validated.
- Individual and group submission modes work.
- Group size is limited to 10 total members.
- Live A4 preview reflects form changes.
- Template switching preserves form data.
- PDF export works.
- PNG export works.
- Print works.
- Supabase submission works through a secure backend.
- Students receive clear information about data storage.
- Errors do not silently destroy form data.
- The application is usable on desktop and mobile.
- Bangla and English text render correctly.
- Privacy Policy and Contact pages are accessible.

## 22. AI Development Instructions

The AI development agent must:

1. Read this document before implementing user-facing flows.
2. Follow the product requirements and template specification.
3. Implement the core student journey before optional enhancements.
4. Keep form state separate from template rendering.
5. Keep export functionality separate from form validation.
6. Preserve form data during navigation and errors.
7. Implement accessible loading, success, and error states.
8. Never introduce authentication unless the project owner explicitly changes the requirement.
9. Never collect unnecessary personal information.
10. Never expose private Supabase credentials.
11. Test each flow independently.
12. Update `PROJECT_STATUS.md` after completing an assigned task.
13. Stop after the assigned task and wait for further authorization.

---

**End of User Flows Specification**
