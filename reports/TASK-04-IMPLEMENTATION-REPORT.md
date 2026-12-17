# TASK 04 - Bangladesh University Directory

**Project:** UH Cover Studio
**Task:** 04
**Status:** Completed
**Completion date:** 2026-12-17

## 1. Summary of Implementation

Task 04 implemented a typed, centralized Bangladesh university directory and a responsive `/universities` selection interface. It also connects `/create` to the university-selection step.

The implementation supports directory browsing, case-insensitive name and abbreviation search, stable selection state, Universal selection, Other University custom input, validation, empty results, and coming-soon status messaging.

## 2. Exact Repository-Relative Files Created

- `lib/universities.ts`
- `app/universities/page.tsx`
- `app/universities/university-directory.tsx`
- `app/create/page.tsx`
- `tests/universities.test.ts`
- `docs/09-UNIVERSITY-DIRECTORY.md`
- `reports/TASK-04-IMPLEMENTATION-REPORT.md`
- `reports/TASK-04-desktop-1440.png`
- `reports/TASK-04-mobile-375.png`

## 3. Exact Repository-Relative Files Modified

- `package.json` - Added the unit test script and package module type.
- `tsconfig.json` - Enabled `.ts` import extensions for Node unit tests.
- `PROJECT_STATUS.md` - Marked Task 04 completed and advanced the next-task gate.

## 4. University Records Included

1. East West University (EWU)
2. BRAC University (BRACU)
3. North South University (NSU)
4. American International University-Bangladesh (AIUB)
5. Independent University, Bangladesh (IUB)
6. United International University (UIU)
7. University of Dhaka (DU)
8. Bangladesh University of Professionals (BUP)
9. Jahangirnagar University (JU)
10. Jagannath University (JNU)
11. Universal
12. Other University

Eight university records contain verified official website URLs. North South University and Independent University, Bangladesh have `undefined` website fields because official-domain evidence could not be established by the available verification sources. No university logos are used. All university-specific template statuses are identified as coming soon.

### Official-Domain Evidence and Reachability

| University | URL field | Official-source evidence | Automated reachability |
|---|---|---|---|
| East West University (EWU) | `https://www.ewubd.edu` | The official EWU website identifies East West University and publishes institutional notices and EWU-branded services. | 200 on HEAD; content retrieved successfully. |
| BRAC University (BRACU) | `https://www.bracu.ac.bd` | The official BRAC University website identifies BRAC University and publishes leadership, academics, admissions, and contact information. | Content retrieved successfully; automated HEAD returned 403. |
| North South University (NSU) | Undefined | Official-page extraction failed for the candidate domain, and no independent official source explicitly linking the institution to the domain was captured. | Not verified; no URL field claimed. |
| American International University-Bangladesh (AIUB) | `https://www.aiub.edu` | The official AIUB website identifies itself as AIUB and names American International University-Bangladesh in institutional content. | 200 on HEAD; content retrieved successfully. |
| Independent University, Bangladesh (IUB) | Undefined | Official-page extraction failed, and no independent official source explicitly linking the institution to the candidate domain was captured. | Not verified; no URL field claimed. |
| United International University (UIU) | `https://www.uiu.ac.bd` | The official UIU website identifies United International University and provides institutional academic and contact content. | 200 on HEAD; content retrieved successfully. |
| University of Dhaka (DU) | `https://www.du.ac.bd` | The official DU website identifies University of Dhaka and publishes institutional notices and contact information. | 200 on HEAD; content retrieved successfully. |
| Bangladesh University of Professionals (BUP) | `https://www.bup.edu.bd` | The official BUP website identifies Bangladesh University of Professionals and publishes leadership and academic content. | 200 on HEAD; content retrieved successfully. |
| Jahangirnagar University (JU) | `https://juniv.edu` | The official JU website identifies Jahangirnagar University and provides faculties and institutional services. | 200 on HEAD; content retrieved successfully. |
| Jagannath University (JNU) | `https://jnu.ac.bd` | The official JNU website identifies Jagannath University and publishes academic and contact content. | 200 on HEAD; content retrieved successfully. |

URL-field format validation is separate from official-domain verification and automated reachability. Unit tests validate HTTPS URL syntax for the eight defined website fields.

## 5. Directory Architecture

`lib/universities.ts` contains the centralized typed record list and pure search functions. Records use stable IDs and include names, short names, optional public/private type, status, template status, aliases, display order, and optional future-compatible website/logo fields.

## 6. Routes Implemented

- `/universities` - University directory and selection interface.
- `/create` - Redirects to `/universities` as the next appropriate existing step.

## 7. Search and Selection Behavior

- Search ignores case and repeated or surrounding whitespace.
- Search matches full names, acronyms, and aliases.
- BRACU matched BRAC University in browser verification.
- Empty queries return the complete directory.
- Unmatched searches show an accessible empty state.
- University, Universal, and Other University use radio controls.
- Selecting Other University reveals a required custom institution field.
- Empty and oversized custom names show inline validation.
- Selection and custom names are preserved temporarily in browser session storage.
- Continue shows an inline workflow selection confirmation.

## 8. Accessibility Checks

- Search input has an accessible label.
- University choices use native radio inputs inside labels.
- Selected state is indicated by both border/background styling and radio state.
- Template availability is communicated through text, not color alone.
- Custom input validation uses `aria-invalid`, `aria-describedby`, and an alert message.
- Status updates use `role="status"` and `aria-live="polite"`.
- Heading hierarchy begins with a page `h1`.
- Visible focus indicators are inherited from the shared design system.

## 9. Tests Executed

- `npm test` - Passed: 8 tests, 8 passed.
- Node test coverage includes stable IDs, whitespace/case normalization, full-name search, acronym and alias search, empty results, all 10 full-name/acronym combinations, HTTPS URL format validation for defined website fields, Universal, and Other University records.
- Browser automation verified BRAC abbreviation search, empty search state, Other University field, empty-name validation, successful temporary selection, `/create` redirect, and mobile navigation behavior.

## 10. Command Results

| Command | Result |
|---|---|
| `npm test` | Passed; 8 tests passed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; `/`, `/universities`, `/create`, and `/_not-found` statically prerendered |
| `git diff --check` | Passed |

## 11. Responsive Testing

Browser automation passed at:

- 320px: `scrollWidth = 305`, `clientWidth = 305`
- 375px: `scrollWidth = 360`, `clientWidth = 360`
- 768px: `scrollWidth = 753`, `clientWidth = 753`
- 1024px: `scrollWidth = 1009`, `clientWidth = 1009`
- 1440px: `scrollWidth = 1425`, `clientWidth = 1425`

## 12. Screenshots

- [Desktop 1440px](TASK-04-desktop-1440.png)
- [Mobile 375px](TASK-04-mobile-375.png)

## 13. Known Limitations

- Continue confirmation does not open a template or editor workflow because those features belong to later tasks.
- Directory status is local and not backed by Supabase.
- Eight official university website URLs are included; NSU and IUB remain undefined pending official-domain evidence; official logos remain omitted.
- No university-specific template is marked available.
- Custom institution names are temporary browser state and are not added to the permanent directory.

## 14. Deferred Functionality

Deferred to later roadmap tasks:

- Template gallery and university-specific templates
- Cover editor and forms
- Live A4 preview
- PDF, PNG, and print export
- Supabase storage
- Authentication or student accounts

## 15. Security and Infrastructure

- No Supabase package or integration was added.
- No database migration or schema change occurred.
- No student data was submitted or stored server-side.
- No environment secret or analytics service was added.
- No production configuration changed.
- No application was deployed.
- No Git commit or push was created.

## 16. Task 04 Completion Status

**Completed.**

Task 04 is implementation-complete and verified. Task 05 must not begin automatically.
