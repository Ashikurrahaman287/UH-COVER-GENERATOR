# TASK 10 - PDF, PNG & Print Export

**Project:** UH Cover Studio
**Task:** 10
**Status:** Completed
**Completion date:** 2026-12-17

## 1. Export Architecture

Task 10 reuses the existing `/create` React Hook Form state, `toLivePreviewData()`, template registry, `TemplatePreview`, and renderer components. The export target is the real `[data-a4-cover='true']` article, not the application screen or a second renderer.

Student data remains frontend-only. No export data is sent to an API or persisted.

## 2. Libraries and Rationale

- `html-to-image`: rasterizes the existing A4 DOM element, preserving the selected renderer, Bangla/Unicode text, styling, and local images.
- `jspdf`: adds the rasterized page to a configured A4 portrait PDF in a single page.

This rasterized-PDF approach avoids embedding-text/font differences across browsers and PDF viewers. Bangla text is preserved visually but is rasterized in PDF output.

## 3. PDF, PNG, and Print Implementation

- PDF: 210 × 297 mm portrait, jsPDF A4 format, one full-page raster image, student-safe filename.
- PNG: 2480 × 3508 pixels, A4-oriented aspect ratio, browser-generated download.
- Print: dedicated `@media print` rules, A4 portrait and zero page margin, application UI visibility rules, and print-only A4 preview sizing.

## 4. A4 Sizing

- Physical A4: 210 × 297 mm.
- PNG: 2480 × 3508 pixels (verified browser download).
- PDF MediaBox: 595.28 × 841.89 points (A4).
- PDF page objects: 1.

## 5. Bangla and Unicode Verification

A browser test used Bangla department/title/student text and mixed English course text. The browser-generated PNG was saved and measured at 2480 × 3508; glyph rendering was retained in the downloaded result. PDF output is a rasterized page, so it preserves visible Unicode glyphs but does not provide reliable extractable Unicode text.

## 6. Logo and Image Handling

The export utility waits for `document.fonts.ready`, checks local cover images for load completion/natural width, and returns an actionable error if an image fails. Missing/invalid required image assets are not silently omitted.

## 7. Validation and Error Handling

Before export, the editor checks the centralized Zod contract, selected renderer/template availability, and preview root/page availability. Duplicate export operations are disabled while active. Font/image/render failures and missing pages produce actionable messages.

## 8. Privacy Verification

Source and browser behavior confirm export is local:

- No export API call.
- No Supabase integration.
- No localStorage/sessionStorage student data use.
- No student data in URL parameters.
- No student data console logging.
- Filenames include university/category only, not student IDs or names.

## 9. Automated Tests

- `npm test`: 53 passed.
- `npm run typecheck`: passed.
- `npm run lint`: passed with 6 existing optional-template `<img>` warnings and no errors.
- `npm run build`: passed.
- `git diff --check`: passed.

Added export tests cover 2480 × 3508 target dimensions and safe filename behavior.

## 10. Browser Verification

Browser verification used EWU and Bangla/mixed-language realistic values. Observed:

- PNG download initiated: `UH-Cover-EWU-Assignment.png`, verified 2480 × 3508 pixels.
- PDF download initiated: `UH-Cover-EWU-Assignment.pdf`, raw PDF inspection found 1 page and A4 MediaBox.
- Desktop 1440px and mobile 375px controls were exercised.
- Group mode was enabled and screenshot evidence captured.
- Integrated browser print-emulation screenshot was not usable as a print proof because application UI/Next.js tooling obscured the print page; native print behavior is implemented with print CSS but could not be fully proven through this environment.

## 11. Evidence

- [Desktop export](reports/TASK-10-export-desktop-1440.png)
- [Mobile export](reports/TASK-10-export-mobile-375.png)
- [PDF preview evidence](reports/TASK-10-pdf-preview.png)
- [PDF output](reports/TASK-10-pdf-preview.pdf)
- [PNG preview evidence](reports/TASK-10-png-preview.png)
- [Print preview evidence](reports/TASK-10-print-preview.png)
- [Bangla export](reports/TASK-10-bangla-export.png)
- [Group export](reports/TASK-10-group-export.png)

The PDF/PNG preview PNG copies are report evidence; actual browser-generated files are the PDF and 2480 × 3508 PNG listed in this report.

## 12. Known Limitations

- PDF text is rasterized rather than searchable/selectable Unicode text.
- Print success can only be observed as browser print-dialog initiation in headless/embedded tooling.
- The print-emulation artifact should not be treated as proof of a physical printer/PDF print driver result.
- Extreme content overflow is still governed by existing template layout and Task 09 preview limitations.
- Native print output depends on browser print settings and printer/page scaling support.

## 13. Task 10 Completion Status

Completed. Task 11 and Supabase work were not started.
