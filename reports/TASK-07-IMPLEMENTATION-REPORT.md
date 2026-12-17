# TASK 07 - University-Specific Cover Templates

**Project:** UH Cover Studio
**Task:** 07
**Status:** Completed
**Completion date:** 2026-12-17

## 1. Implementation Summary

Task 07 added one functional UH-designed university-oriented template for each of the 10 priority universities. The templates reuse the Task 06 A4 cover contract, renderer registry, and sample preview infrastructure.

The implementation includes a typed university-template registry, 10 isolated university renderer variants, gallery university filtering and search integration, and dynamic A4 preview routes. No university-specific design is represented as officially approved or compliant.

## 2. Files Created

- `lib/university-template-registry.ts`
- `components/templates/university/university-cover-template.tsx`
- `components/templates/university/ewu/ewu-university.tsx`
- `components/templates/university/bracu/bracu-university.tsx`
- `components/templates/university/nsu/nsu-university.tsx`
- `components/templates/university/aiub/aiub-university.tsx`
- `components/templates/university/iub/iub-university.tsx`
- `components/templates/university/uiu/uiu-university.tsx`
- `components/templates/university/du/du-university.tsx`
- `components/templates/university/bup/bup-university.tsx`
- `components/templates/university/ju/ju-university.tsx`
- `components/templates/university/jnu/jnu-university.tsx`
- `tests/university-templates.test.ts`
- `reports/TASK-07-IMPLEMENTATION-REPORT.md`
- `reports/TASK-07-gallery-desktop-1440.png`
- `reports/TASK-07-gallery-mobile-375.png`
- `reports/TASK-07-ewu.png`
- `reports/TASK-07-bracu.png`
- `reports/TASK-07-nsu.png`
- `reports/TASK-07-aiub.png`
- `reports/TASK-07-iub.png`
- `reports/TASK-07-uiu.png`
- `reports/TASK-07-du.png`
- `reports/TASK-07-bup.png`
- `reports/TASK-07-ju.png`
- `reports/TASK-07-jnu.png`

## 3. Files Modified

- `lib/templates.ts` - Added all 10 university-specific records to the central registry and university-name/acronym search context.
- `components/templates/renderer-registry.tsx` - Added centralized university renderer lookup.
- `components/templates/template-preview.tsx` - Added university renderer lookup support.
- `app/templates/[templateId]/page.tsx` - Added all 10 university preview routes and university-specific sample identity.
- `app/templates/template-gallery.tsx` - Added university filtering and university/origin metadata.
- `PROJECT_STATUS.md` - Marked Task 07 complete and advanced the next-task gate.

## 4. University Template Registry

The registry is in `lib/university-template-registry.ts`. It contains one available template for each priority university, with stable template IDs, stable university IDs, shared categories, group support, UH-original design origin, optional guideline URL, and optional logo asset reference.

## 5. All 10 University Template IDs

| Template ID | University | Status |
|---|---|---|
| `ewu-university` | East West University (EWU) | `available` |
| `bracu-university` | BRAC University (BRACU) | `available` |
| `nsu-university` | North South University (NSU) | `available` |
| `aiub-university` | American International University-Bangladesh (AIUB) | `available` |
| `iub-university` | Independent University, Bangladesh (IUB) | `available` |
| `uiu-university` | United International University (UIU) | `available` |
| `du-university` | University of Dhaka (DU) | `available` |
| `bup-university` | Bangladesh University of Professionals (BUP) | `available` |
| `ju-university` | Jahangirnagar University (JU) | `available` |
| `jnu-university` | Jagannath University (JNU) | `available` |

## 6. Official Guideline Research and Source URLs

No official university cover-page or assignment-format guideline URL was verified for these 10 universities within the implementation evidence. Consequently:

- Every `officialGuidelineUrl` remains undefined.
- Every `logoAssetRef` remains undefined.
- Every template uses `designOrigin: "uh-original"`.
- Every preview clearly states that it is an UH-designed university-oriented template and is not an official university template.

The directory's existing official website URLs are retained independently of template-format claims:

| University | Existing official website field |
|---|---|
| EWU | https://www.ewubd.edu |
| BRACU | https://www.bracu.ac.bd |
| NSU | Undefined pending official-domain verification |
| AIUB | https://www.aiub.edu |
| IUB | Undefined pending official-domain verification |
| UIU | https://www.uiu.ac.bd |
| DU | https://www.du.ac.bd |
| BUP | https://www.bup.edu.bd |
| JU | https://juniv.edu |
| JNU | https://jnu.ac.bd |

These directory fields are not used as evidence of cover-format guidelines or official endorsement.

## 7. Logo and Brand Asset Status

No university logos or modified university marks are included. No logo asset reference is present in the 10 university records. The layouts use typographic university identities and restrained academic styling.

## 8. Renderer Architecture

`UniversityCoverTemplate` is the shared A4 university layout. Ten thin university components provide isolated accent, header, and title variants. The central renderer registry maps all 10 stable renderer keys to these components.

The university preview route supplies the university name and acronym from the existing university directory and uses fictional sample student data.

## 9. Gallery and Selection Integration

The `/templates` gallery now combines 6 Universal and 10 university-specific templates.

Added controls include:

- University filter
- Existing scope filter
- Existing category filter
- Existing availability filter
- University name/acronym search through template university metadata
- Template-name search

Each university card identifies the university and clearly states that the design is UH-original and not official. Universal templates remain independent of university selection.

## 10. A4 and Unicode Testing

- Every university route rendered a `.uh-a4-cover` article.
- Browser measurements for all 10 templates were 793.70 × 1122.51 px, matching 210 × 297 mm at 96 DPI.
- Long text uses wrapping and overflow-safe CSS.
- Missing logos add no broken image element.
- Bengali and English strings remain supported by the existing Unicode-safe font fallback.
- Student IDs remain strings and preserve leading zeros.

## 11. Group-Submission Testing

The university layout supports up to 10 group entries, representative marking, names, and student IDs. Individual data falls back to a representative entry without breaking the layout.

## 12. Automated Test Results

- `npm test`: 36 tests passed.
- 10/10 university IDs were resolved.
- 10/10 template IDs were unique.
- Every university reference matched a stable directory ID.
- Every university template was available.
- Every university template was identified UH-original.
- University search, university filter, Universal availability, and existing selection behavior were covered.

## 13. Command Results

| Command | Result |
|---|---|
| `npm test` | Passed; 36 tests passed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed with 6 existing optional-logo `<img>` warnings; no lint errors |
| `npm run build` | Passed; `/templates/[templateId]` generated all 16 template paths |
| `git diff --check` | Passed |

## 14. Responsive Testing

Browser automation passed with no unintended horizontal overflow:

- 320px: `scrollWidth = 305`, `clientWidth = 305`
- 375px: `scrollWidth = 360`, `clientWidth = 360`
- 768px: `scrollWidth = 753`, `clientWidth = 753`
- 1024px: `scrollWidth = 1009`, `clientWidth = 1009`
- 1440px: `scrollWidth = 1425`, `clientWidth = 1425`

All 10 university preview routes rendered the A4 article successfully.

## 15. Screenshots

- [University Gallery Desktop](TASK-07-gallery-desktop-1440.png)
- [University Gallery Mobile](TASK-07-gallery-mobile-375.png)
- [East West University](TASK-07-ewu.png)
- [BRAC University](TASK-07-bracu.png)
- [North South University](TASK-07-nsu.png)
- [AIUB](TASK-07-aiub.png)
- [IUB](TASK-07-iub.png)
- [UIU](TASK-07-uiu.png)
- [University of Dhaka](TASK-07-du.png)
- [BUP](TASK-07-bup.png)
- [Jahangirnagar University](TASK-07-ju.png)
- [Jagannath University](TASK-07-jnu.png)

## 16. Known Limitations

- No official university cover guideline was verified for these 10 institutions.
- No university logo is included.
- These templates are UH-designed originals, not official institutional formats.
- The cover editor, live form workflow, PDF/PNG export, print, and Supabase storage remain deferred.

## 17. Security and Infrastructure

- No Supabase package or integration was added.
- No database migration or schema change occurred.
- No student data was collected or saved.
- No authentication or analytics was introduced.
- No production configuration changed.
- No application was deployed.
- No Git commit or push was created.

## 18. Task 07 Completion Status

**Completed.**

All 10 university-specific renderers, registry integration, gallery filters, preview routes, tests, screenshots, and reporting are complete. Task 08 must not begin automatically.
