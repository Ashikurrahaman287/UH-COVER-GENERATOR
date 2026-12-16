# UH Cover Studio — UI/UX Guidelines

**Project:** UH Cover Studio  
**Organization:** Undergraduate Hub  
**Document:** UI/UX Guidelines  
**Version:** 1.0  
**Status:** Approved Design Direction  
**Purpose:** Design and User Experience Implementation Reference

---

# 1. DESIGN VISION

UH Cover Studio must provide a professional, modern, accessible, and straightforward academic document creation experience.

The interface should communicate:

- Academic professionalism.
- Simplicity.
- Reliability.
- Clarity.
- Trust.
- Ease of use.

The product should feel like a modern SaaS application rather than a traditional academic website.

The primary objective is to help students create professional academic cover pages without unnecessary steps or confusion.

## 1.1 Core Design Principles

1. Simplicity over decoration.
2. Functionality over visual complexity.
3. Consistency across every page.
4. Clear information hierarchy.
5. Responsive design across devices.
6. Accessible interactions.
7. Minimal cognitive load.
8. Professional academic document output.
9. Fast and predictable interactions.
10. Privacy transparency.

Avoid visual elements that do not improve usability or communicate useful information.

# 2. BRAND AND VISUAL IDENTITY

## 2.1 Product Identity

Product name: UH Cover Studio

Organization: Undergraduate Hub

The interface should use the Undergraduate Hub identity in a restrained, professional manner.

The product should have its own recognizable identity while remaining consistent with the parent brand.

Do not invent or redesign the official Undergraduate Hub logo.

Use the approved logo asset when provided.

If the logo asset is unavailable, use a clean text-based brand treatment temporarily.

## 2.2 Color Palette

Use the following approved palette.

| Color Token | Hex Code | Purpose |
|---|---|---|
| Primary Ocean Blue | #0756A5 | Primary actions and brand |
| Secondary Sky Blue | #55A9F5 | Secondary emphasis |
| Background | #F4F8FC | Application background |
| Surface | #FFFFFF | Cards and content surfaces |
| Main Text | #172B45 | Primary text |
| Accent Teal | #008C98 | Supporting emphasis |
| Success | #16A34A | Successful actions |
| Error | #DC2626 | Errors and destructive states |
| Warning | #D97706 | Warnings |
| Border | #E2E8F0 | Dividers and outlines |
| Muted | #64748B | Secondary text |

### Color usage rules

- Primary blue should dominate important actions.
- White surfaces should provide clear separation.
- Background colors should remain subtle.
- Teal should be used sparingly.
- Success, error, and warning colors must have clear meanings.
- Maintain sufficient text contrast.
- Never communicate status through color alone.

Avoid excessive gradients and multicolor backgrounds.

# 3. TYPOGRAPHY SYSTEM

## 3.1 Application Typography

Preferred fonts:

- Geist Sans.
- Inter.
- Noto Sans Bengali as a Bengali fallback.

Use Geist Mono for technical or code-like information only when appropriate.

Recommended CSS font stack:

```css
font-family:
  var(--font-geist-sans),
  "Noto Sans Bengali",
  Arial,
  sans-serif;
```

The actual font configuration must be verified during implementation.

## 3.2 Typography Hierarchy

| Element | Recommended Size |
|---|---:|
| Main page heading | 30–36px |
| Section heading | 22–26px |
| Subsection heading | 18–20px |
| Card heading | 16–18px |
| Body text | 14–16px |
| Supporting text | 12–14px |
| Form labels | 13–14px |
| Small metadata | 11–12px |

Use consistent font weights.

- Main headings: 600–700.
- Section headings: 600.
- Body: 400.
- Important labels: 500–600.

Avoid unnecessarily small text.

## 3.3 Bengali Typography

The interface must support Bangla and English Unicode text.

Requirements:

- Bengali characters must render correctly.
- Bengali font fallback must be configured.
- Form fields must accept Bengali text.
- Preview rendering must preserve Bengali characters.
- PDF and PNG output must preserve Bengali typography.
- Avoid clipping, overlapping glyphs, and broken conjunct characters.

# 4. DESIGN LANGUAGE

The preferred design style is:

**Modern Academic SaaS**

Characteristics:

- Clean layouts.
- Generous whitespace.
- Subtle borders.
- Balanced typography.
- Carefully aligned components.
- Clear primary actions.
- Consistent corner radii.
- Restrained shadows.
- Professional blue-based visual identity.

Avoid:

- Excessive glassmorphism.
- Heavy gradients.
- Excessive animations.
- Overly rounded interfaces.
- Unnecessary decorative illustrations.
- Cluttered dashboards.
- Excessive icons.
- Unnecessary visual effects.

The product must look professional on both a desktop monitor and a mobile phone.

# 5. APPLICATION INFORMATION ARCHITECTURE

The application should use a simple and understandable structure.

## 5.1 Main Pages

| Page | Purpose |
|---|---|
| Home | Introduce UH Cover Studio |
| Create Cover | Main document creation workflow |
| Templates | Browse available templates |
| Universities | Browse supported institutions |
| About | Explain the product |
| Privacy Policy | Explain academic data collection |
| Contact | Provide contact information |

The Create Cover workflow is the most important application experience.

Do not make secondary pages more prominent than the primary creation action.

## 5.2 Navigation

The navigation should include:

- Brand/logo.
- Home.
- Create Cover.
- Templates.
- Universities.
- About.

The navigation must remain simple.

Use a prominent primary action for creating a cover.

On smaller screens, use an accessible mobile navigation menu.

Do not create unnecessary dashboard navigation because students do not need accounts.

# 6. APPLICATION SHELL

## 6.1 Header

The header should contain:

- Undergraduate Hub branding.
- Product name or identity.
- Primary navigation.
- Create Cover action.

Recommended characteristics:

- White or light surface.
- Subtle bottom border.
- Consistent horizontal alignment.
- Responsive navigation.
- Accessible focus and hover states.

The header must not consume excessive vertical space.

## 6.2 Main Content

The main content area should:

- Use a consistent maximum content width.
- Maintain readable line lengths.
- Provide sufficient whitespace.
- Use consistent spacing.
- Avoid unnecessary nested cards.

## 6.3 Footer

The footer may include:

- Undergraduate Hub identity.
- About link.
- Contact link.
- Privacy Policy.
- Copyright information.

Do not invent legal details or official contact information.

# 7. RESPONSIVE DESIGN

Responsive design is mandatory.

Use the following target viewport categories:

| Device | Width |
|---|---:|
| Small mobile | 320–374px |
| Standard mobile | 375–767px |
| Tablet | 768–1023px |
| Desktop | 1024–1439px |
| Large desktop | 1440px and above |

These are testing categories, not rigid design breakpoints.

## 7.1 Desktop

- Full navigation.
- Spacious content layout.
- Multi-column sections where useful.
- Two-column cover editor.
- Persistent preview visibility where space permits.

## 7.2 Tablet

- Reduced column widths.
- Adaptable navigation.
- Form and preview layout adjusted to available space.
- No horizontal overflow.

## 7.3 Mobile

- Single-column layout.
- Compact navigation.
- Full-width primary actions where appropriate.
- Readable form fields.
- Touch-friendly controls.
- Edit and Preview views or tabs.
- No horizontal scrolling caused by the interface.

Do not simply shrink the desktop layout.

Design mobile interactions intentionally.

# 8. CREATE COVER WORKSPACE

The Create Cover workspace is the core product experience.

It must prioritize accurate information entry and clear document preview.

## 8.1 Desktop Layout

Use a two-column editor.

**Left column: Information Editor**

Contains:

- Institution information.
- Document information.
- Student information.
- Instructor information.
- Submission information.
- Group information when applicable.
- Template selection.

**Right column: Document Preview**

Contains:

- Live A4 document preview.
- Preview controls where useful.
- Generate or download actions.
- Clear privacy disclosure.

Recommended behavior:

- The preview should remain visible while editing when screen space allows.
- The editor should have sufficient width for readable labels and fields.
- The document preview must preserve A4 proportions.
- Long forms must remain easy to navigate.

Do not compress the form to make the preview unnecessarily large.

## 8.2 Mobile Layout

Use either:

- Edit and Preview tabs.
- A clearly separated editor and preview navigation.

The user must be able to switch between editing and previewing without losing entered information.

Template changes must preserve all form values.

# 9. FORM DESIGN

Forms must feel organized, predictable, and easy to complete.

## 9.1 Field Organization

Group fields into logical sections:

1. University Information.
2. Document Information.
3. Student Information.
4. Instructor Information.
5. Submission Information.
6. Group Information, when applicable.

Use clear section headings.

Avoid displaying every possible field as one unstructured list.

## 9.2 Input Design

Every input must have:

- A visible label.
- Appropriate input type.
- Clear focus state.
- Helpful placeholder where useful.
- Validation feedback.
- Appropriate required/optional indication.

Do not rely on placeholders as the only labels.

## 9.3 Required and Optional Fields

Clearly distinguish required fields from optional fields.

Do not make optional information mandatory merely to fill space.

Keep the form as short as possible while preserving the required academic information.

## 9.4 Validation Feedback

Validation messages must:

- Identify the affected field.
- Explain what needs correction.
- Use clear language.
- Appear near the relevant field.
- Be accessible to assistive technologies.

Avoid generic error messages when a specific explanation is available.

## 9.5 Form State Preservation

The application must preserve entered information when:

- Changing templates.
- Switching preview modes.
- Changing supported document categories.
- Navigating within the editor.
- Recovering from validation errors.

Do not clear the form unexpectedly.

# 10. TEMPLATE SELECTION EXPERIENCE

The template selection interface should make differences easy to understand.

Initial universal templates:

1. UH Classic.
2. UH Modern.
3. UH Professional.
4. UH Technical.
5. UH Research.
6. UH Group.

Each template should have:

- Template name.
- Visual thumbnail.
- Short description.
- Selection state.
- Preview where appropriate.

Use clear selection indicators.

Avoid excessive animations.

Do not imply that a university-specific template is officially approved unless verified.

# 11. A4 DOCUMENT PREVIEW

The document preview must represent the final academic cover page accurately.

## 11.1 Document Dimensions

A4 portrait:

- Width: 210 mm.
- Height: 297 mm.
- Aspect ratio: approximately 0.707.

## 11.2 Preview Requirements

- Preserve A4 proportions.
- Keep content within safe margins.
- Prevent clipping.
- Maintain consistent alignment.
- Preserve university logo aspect ratio.
- Support Bangla and English.
- Display long names and titles correctly.
- Handle optional fields without awkward empty gaps.

The preview must not distort the actual document dimensions.

## 11.3 Preview Controls

Where useful, provide:

- Zoom in.
- Zoom out.
- Fit to screen.
- Reset zoom.

Controls must not alter the exported document dimensions.

## 11.4 Export Consistency

The final PDF, PNG, and print output must match the preview as closely as technically possible.

The preview is not successful if the exported file has different spacing, missing fonts, clipped text, or incorrect alignment.

# 12. BUTTONS AND INTERACTIVE COMPONENTS

Use consistent button variants.

### Primary

For important actions such as:

- Create Cover.
- Generate.
- Download PDF.

### Secondary

For:

- Preview.
- Change Template.
- Back.
- Other supporting actions.

### Destructive

For actions that remove or discard user information.

Destructive actions must provide appropriate confirmation.

### Interaction states

Every interactive component must support:

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading.
- Error, where applicable.

Do not make disabled controls look like active controls.

Avoid buttons that do not perform their advertised action.

# 13. PRIVACY AND TRUST EXPERIENCE

Students must understand how their academic information is handled.

A clear privacy notice must appear near the Generate/Download action.

It must explain:

- What information is submitted.
- Why it is collected.
- That academic submission information is stored in Supabase.
- How the information is protected.
- Where to find the Privacy Policy.

Do not describe identifiable student submissions as anonymous.

Do not hide data collection information inside an unrelated page.

Do not introduce an account or registration requirement.

The privacy disclosure must be readable on desktop and mobile.

# 14. ACCESSIBILITY

The interface must follow WCAG 2.2 AA as the accessibility target.

Implement:

- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Appropriate color contrast.
- Accessible form labels.
- Screen-reader-friendly error messages.
- Descriptive button labels.
- Logical heading hierarchy.
- Accessible navigation.
- Sufficient touch target sizes.
- Reduced-motion support.

Do not communicate information using color alone.

Ensure interactive controls remain usable without a mouse.

# 15. ANIMATION AND MICRO-INTERACTIONS

Animations should be subtle and purposeful.

Appropriate examples:

- Button hover transitions.
- Small menu transitions.
- Loading indicators.
- Clear selection feedback.
- Short panel transitions.

Avoid:

- Continuous decorative animations.
- Large page transitions.
- Excessive motion.
- Animations that delay user actions.

Respect `prefers-reduced-motion`.

The application should feel fast, not animated for its own sake.

# 16. EMPTY, LOADING AND ERROR STATES

Design every important state intentionally.

## Empty states

Explain what the user should do next.

## Loading states

Show a clear progress indication during longer operations.

## Error states

Explain what went wrong and how to recover.

## Success states

Confirm successful actions, such as a completed download or submission.

## Network failures

Preserve entered information whenever possible and explain whether the user can retry.

Do not silently discard student data.

# 17. UNIVERSITY DIRECTORY EXPERIENCE

The university directory should be easy to browse.

Users should be able to:

- Search for a university.
- Browse supported institutions.
- Select an institution.
- Choose a Universal Template if their institution is unavailable.

Initial priorities:

- East West University.
- BRAC University.
- North South University.

The interface must not suggest official university endorsement.

University logos must use approved assets.

Provide a universal option prominently.

# 18. PERFORMANCE AND USABILITY

The interface should remain responsive during normal use.

Requirements:

- Avoid unnecessary client-side rendering.
- Avoid excessive dependencies.
- Avoid large unnecessary image assets.
- Use optimized fonts and images.
- Prevent layout shifts.
- Keep forms responsive.
- Keep preview updates efficient.
- Avoid unnecessary rerenders.

Performance must be considered throughout development, not only before release.

# 19. DESIGN CONSISTENCY RULES

All pages must follow the same:

- Color system.
- Typography system.
- Spacing scale.
- Border system.
- Button styles.
- Input styles.
- Icon conventions.
- Responsive behavior.
- Interaction states.

Do not create unrelated visual styles for individual pages.

Shared components should be reused where appropriate.

Avoid both unnecessary duplication and overengineering.

# 20. TASK 02 IMPLEMENTATION GUIDANCE

When implementing Task 02, the AI agent must:

1. Read this document.
2. Read `docs/03-DESIGN-SYSTEM.md`.
3. Read `docs/02-PRODUCT-REQUIREMENTS.md`.
4. Read `docs/04-TECHNICAL-ARCHITECTURE.md`.
5. Inspect the existing Next.js foundation.
6. Build reusable design tokens.
7. Establish typography.
8. Build the responsive application shell.
9. Create reusable UI components.
10. Implement accessible navigation.
11. Verify desktop, tablet, and mobile layouts.
12. Run type checking, linting, and production build.

Task 02 must not implement:

- Complete landing page content.
- University directory functionality.
- Academic cover templates.
- Cover generation logic.
- Supabase integration.
- Database migrations.
- PDF or PNG export.

Those features belong to later roadmap tasks.

# 21. ACCEPTANCE CRITERIA

The UI/UX foundation must satisfy:

- [ ] Approved colors are implemented.
- [ ] Typography system is configured.
- [ ] Bengali font fallback is prepared.
- [ ] Consistent spacing system exists.
- [ ] Responsive layout works.
- [ ] Desktop navigation works.
- [ ] Mobile navigation works.
- [ ] Shared UI components are reusable.
- [ ] Button states are consistent.
- [ ] Form components are accessible.
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] Color contrast is checked.
- [ ] Reduced-motion preferences are respected.
- [ ] No horizontal overflow at target viewports.
- [ ] Existing application foundation is preserved.
- [ ] Type checking passes.
- [ ] Lint passes.
- [ ] Production build passes.

# 22. FINAL DESIGN DIRECTION

UH Cover Studio must look like a professional academic SaaS product.

The interface should make students feel that creating a formal academic cover page is simple, reliable, and accessible.

The design must prioritize:

1. Usability.
2. Academic professionalism.
3. Visual consistency.
4. Accessibility.
5. Responsive behavior.
6. Performance.
7. Privacy transparency.

Do not add design elements merely to make the interface look complicated.

**A clean, functional, trustworthy academic experience is the final design goal.**