# UH Cover Studio — Design System

**Organization:** Undergraduate Hub  
**Product:** UH Cover Studio  
**Document:** Design System  
**Version:** 1.0

---

## 1. Design Philosophy

UH Cover Studio should feel like a professional academic productivity platform.

The interface must be:

- Professional and trustworthy.
- Modern and minimalist.
- Clean, structured, and easy to navigate.
- Accessible to students with different levels of technical knowledge.
- Responsive across desktop, tablet, and mobile.
- Consistent throughout every page and component.

Avoid unnecessary decoration, excessive gradients, distracting animations, and cluttered layouts.

The interface should prioritize usability over visual effects.

## 2. Brand Identity

### Product Name

UH Cover Studio

### Parent Brand

Undergraduate Hub

### Brand Personality

- Academic
- Innovative
- Reliable
- Student-friendly
- Professional
- Accessible

### Visual Direction

Use a modern SaaS dashboard aesthetic with a strong academic identity.

The website interface and generated academic documents have separate design requirements:

1. Website: modern, clean, and user-friendly.
2. Academic covers: formal, structured, readable, and suitable for university submissions.

Do not apply the website's decorative interface styling to academic document templates.

## 3. Color System

Use the following approved color palette.

| Token | Color | Hex Code | Usage |
|---|---|---|---|
| Primary | Ocean Blue | `#0756A5` | Primary buttons, links, active states |
| Secondary | Sky Blue | `#55A9F5` | Secondary actions, highlights |
| Background | Light Blue-Gray | `#F4F8FC` | Main application background |
| Surface | White | `#FFFFFF` | Cards, panels, modals |
| Main Text | Deep Navy | `#172B45` | Headings and primary text |
| Accent | Teal | `#008C98` | Selected highlights and accents |
| Success | Green | `#16A34A` | Successful operations |
| Error | Red | `#DC2626` | Validation and error states |
| Warning | Amber | `#D97706` | Warnings and notices |
| Border | Soft Gray | `#E2E8F0` | Dividers and component borders |
| Muted Text | Slate Gray | `#64748B` | Descriptions and secondary information |

### Color Usage Rules

- Use Ocean Blue as the main brand color.
- Use white surfaces for content areas.
- Maintain sufficient contrast between text and backgrounds.
- Use semantic colors consistently.
- Do not introduce additional brand colors without a clear reason.
- Avoid large, saturated color backgrounds.
- Do not use gradients as the default visual treatment.

## 4. Typography

Use a modern, highly readable sans-serif font system.

### Preferred Fonts

- Primary: Inter
- Alternative: Geist Sans
- Monospace: Geist Mono

Use fonts that support Bangla and other Unicode characters where needed.

If the selected Latin font does not adequately support Bangla, use an appropriate Bangla-compatible fallback, such as Noto Sans Bengali.

### Typography Scale

| Element | Suggested Size | Weight |
|---|---:|---|
| Main page heading | 32–40px | 700 |
| Section heading | 24–28px | 600 |
| Subsection heading | 18–20px | 600 |
| Card heading | 16–18px | 600 |
| Body text | 14–16px | 400 |
| Supporting text | 12–14px | 400 |
| Button text | 14–15px | 600 |
| Form labels | 13–14px | 500 |

### Typography Rules

- Maintain a clear heading hierarchy.
- Avoid excessive font sizes.
- Use consistent line heights.
- Avoid unnecessary uppercase text.
- Ensure academic document typography remains independently configurable per template.
- Verify Bangla text rendering in previews and exported documents.

## 5. Spacing System

Use a consistent spacing scale based on multiples of four.

| Token | Size |
|---|---:|
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 20px |
| 6 | 24px |
| 8 | 32px |
| 10 | 40px |
| 12 | 48px |
| 16 | 64px |

Use consistent spacing between:

- Page sections.
- Cards and panels.
- Form fields.
- Buttons.
- Headings and descriptions.
- Navigation elements.

Avoid cramped interfaces and excessive empty space.

## 6. Border Radius and Shadows

### Border Radius

| Component | Suggested Radius |
|---|---:|
| Small controls | 6px |
| Buttons | 8px |
| Input fields | 8px |
| Cards | 12px |
| Large panels | 16px |
| Modal dialogs | 16px |

### Shadows

Use subtle shadows only where they improve visual hierarchy.

Recommended:
- Cards: subtle shadow or light border.
- Dropdowns: moderate shadow.
- Modals: moderate shadow.
- Buttons: generally no shadow.

Avoid heavy shadows and excessive glassmorphism.

## 7. Application Layout

### Desktop Layout

Use a centered application container with a maximum width appropriate to the page.

Suggested structure:

- Top navigation.
- Main content area.
- Consistent horizontal margins.
- Footer.

The editor should use a two-column layout:

**Left column:**
- Academic information form.
- Student information.
- Course information.
- Instructor information.
- Group member fields when applicable.
- Template controls.

**Right column:**
- Live A4 cover preview.
- Preview zoom controls.
- Export actions.
- Print action.

The preview must remain visually accurate to the final exported document.

### Tablet Layout

- Reduce horizontal spacing.
- Preserve clear form sections.
- Keep preview usable.
- Avoid narrow or overflowing controls.
- Stack columns when necessary.

### Mobile Layout

Use a mobile-first responsive design.

For the editor:

- Provide separate Edit and Preview views or tabs.
- Keep form controls full-width where appropriate.
- Make export actions easy to access.
- Avoid horizontal scrolling.
- Ensure the A4 preview can be viewed at a usable scale.

Do not simply shrink the desktop interface to fit mobile screens.

## 8. Navigation Design

The main navigation should remain simple.

Suggested navigation:

- Home
- Create Cover
- Templates
- Universities
- About

Additional links may appear in the footer:

- Privacy Policy
- Contact
- Terms of Use

Navigation requirements:

- Clear active states.
- Consistent spacing.
- Responsive mobile navigation.
- Accessible keyboard navigation.
- Meaningful link labels.

## 9. Component Design Rules

Use reusable UI components.

### Buttons

Button variants:

- Primary
- Secondary
- Outline
- Ghost
- Destructive

Requirements:

- Consistent heights.
- Clear labels.
- Visible hover and focus states.
- Disabled states.
- Loading states for asynchronous actions.

Primary actions should use Ocean Blue.

### Input Fields

All form fields should include:

- Clear labels.
- Appropriate placeholders.
- Validation messages when necessary.
- Visible focus states.
- Consistent heights and spacing.

Never rely on placeholders as the only field labels.

### Select Fields

Use consistent dropdown styling.

Examples:

- University selection.
- Department selection.
- Document category.
- Template selection.
- Semester selection.

### Cards

Cards should use:

- White backgrounds.
- Soft borders.
- Consistent padding.
- Rounded corners.
- Clear titles and descriptions.

### Alerts and Notifications

Provide consistent styles for:

- Success messages.
- Error messages.
- Warnings.
- Informational notices.

Messages should explain what happened and what the user can do next.

### Dialogs and Modals

Use dialogs for important confirmations and focused interactions.

Avoid unnecessary modal interruptions.

## 10. Template Gallery Design

The template gallery should make it easy to compare available cover designs.

Each template card should contain:

- Template thumbnail.
- Template name.
- Short description.
- Template category.
- University compatibility where applicable.
- Preview action.
- Select Template action.

Suggested template categories:

- Classic
- Modern
- Professional
- Technical
- Research
- Group

Template thumbnails should show realistic academic cover layouts.

Do not use misleading previews that differ significantly from exported documents.

## 11. Academic Cover Document Design

Academic cover pages require a separate design system.

### Page Specifications

- Paper size: A4.
- Width: 210mm.
- Height: 297mm.
- Orientation: Portrait.
- Background: White by default.
- Print-safe margins.
- No unintended clipping or overflow.

### Document Layout Principles

- Formal and academic appearance.
- Clear visual hierarchy.
- Readable typography.
- Consistent alignment.
- Appropriate spacing.
- Correct logo proportions.
- Balanced use of whitespace.

### Template Variation

Each template may have its own:

- Heading hierarchy.
- Typography.
- Border treatment.
- Logo placement.
- Academic information arrangement.
- Decorative elements.

However, every template must preserve the information entered by the student.

### University-Specific Designs

University-specific templates must not be presented as officially approved unless the relevant university guidelines have been verified.

Otherwise, label them as:

**Suggested UH Design**

Do not invent university logos or distort official logos.

## 12. Iconography

Use Lucide icons consistently.

Preferred icon style:

- Simple.
- Minimal.
- Consistent stroke width.
- Recognizable.
- Appropriate to the action.

Examples:

- Home: house
- Templates: layout-grid
- University: graduation-cap
- Edit: pencil
- Download: download
- Print: printer
- Preview: eye
- Settings: settings
- Success: check-circle
- Error: alert-circle

Do not mix multiple unrelated icon styles.

Icons must not replace necessary text labels for important actions.

## 13. Animation and Interaction

Animations should be subtle and purposeful.

Acceptable examples:

- Button hover transitions.
- Dropdown opening.
- Tab transitions.
- Loading indicators.
- Small feedback animations.

Avoid:

- Excessive motion.
- Large animated backgrounds.
- Unnecessary page transitions.
- Distracting floating elements.

Respect reduced-motion accessibility preferences.

## 14. Accessibility

The application should follow WCAG 2.2 AA principles where practical.

Requirements:

- Semantic HTML.
- Keyboard-accessible controls.
- Visible focus indicators.
- Sufficient color contrast.
- Descriptive labels.
- Appropriate alt text.
- Accessible validation messages.
- Proper heading structure.
- Screen-reader-friendly interactions.

Do not communicate important information through color alone.

## 15. Responsive Breakpoints

Use Tailwind CSS responsive conventions.

Suggested breakpoints:

| Device | Breakpoint |
|---|---|
| Mobile | Below 640px |
| Tablet | 640px–1023px |
| Desktop | 1024px and above |
| Large desktop | 1280px and above |

These are layout guidelines, not rigid device restrictions.

Test the interface at intermediate screen widths to prevent layout breaks.

## 16. Empty, Loading, and Error States

Every major page and interactive component should have appropriate states.

### Empty States

Examples:

- No templates available.
- No university selected.
- No group members added.

Provide helpful instructions rather than blank screens.

### Loading States

Use:

- Skeleton loaders.
- Button loading indicators.
- Clear progress feedback.

### Error States

Errors should:

- Explain the problem.
- Avoid exposing technical secrets.
- Provide a recovery action where possible.
- Preserve user-entered form values whenever possible.

## 17. Design Consistency Rules

The AI development agent must:

1. Follow this design system across the application.
2. Reuse shared components.
3. Avoid creating inconsistent button styles.
4. Avoid introducing arbitrary colors.
5. Maintain consistent spacing and typography.
6. Ensure desktop and mobile experiences are both usable.
7. Keep website styling separate from academic cover styling.
8. Ensure preview and exported documents remain visually consistent.
9. Use accessible components and interaction patterns.
10. Update this document if an approved design decision changes.

## 18. Prohibited Design Practices

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Overloaded dashboards.
- Unnecessary decorative illustrations.
- Inconsistent typography.
- Random colors.
- Tiny text.
- Unclear buttons.
- Placeholder-only labels.
- Unresponsive layouts.
- Horizontal overflow on mobile.
- Misleading academic template previews.
- Distorted university logos.

## 19. Design Acceptance Criteria

The design system is considered implemented when:

- [ ] Approved brand colors are configured.
- [ ] Typography is consistent.
- [ ] Spacing and radius tokens are defined.
- [ ] Shared UI components follow common styles.
- [ ] Navigation is responsive.
- [ ] Desktop layout is usable.
- [ ] Mobile layout is usable.
- [ ] Forms have consistent styling.
- [ ] Template gallery has a consistent visual structure.
- [ ] A4 preview follows document specifications.
- [ ] Accessibility basics are implemented.
- [ ] Loading, empty, and error states are styled.
- [ ] No major visual inconsistency remains.

---

**End of Design System Document**
