# TASK 09 - Live A4 Preview Engine

**Project:** UH Cover Studio
**Task:** 09
**Status:** Completed
**Completion date:** 2026-12-17

## 1. Implementation Summary

Task 09 completed the Task 08 verification gate and implemented a live A4 preview on `/create`. The preview subscribes to React Hook Form values with `useWatch`, converts them through the shared cover data contract, and renders the exact Universal or university-specific renderer selected by the existing stable template ID.

The preview updates in memory as the student edits fields. It includes a desktop two-column layout and accessible mobile Edit/Preview tabs.

## 2. Phase A — Task 08 Verification

Verified:

- Required, optional, whitespace, Unicode, date, and length validation.
- Valid and invalid form submission behavior.
- One-member, multiple-member, and ten-member group data.
- Eleven-member rejection.
- Add/remove controls and final-member removal protection.
- Exactly-one-representative validation.
- Stale group-member exclusion when group mode is disabled.
- Universal and compatible university-specific template combinations.
- Missing and incompatible selection recovery.

Defects found and corrected:

- The initial editor used `crypto.randomUUID()` during client prerender, causing Next.js unstable-value errors. Member IDs now use a deterministic in-memory counter.
- Hidden member rows could be validated while group mode was disabled. Group member name/ID requirements are now enforced only when group mode is enabled.
- The university selection flow did not set `uh-university-selection=other` for custom institutions. It now preserves the stable `other` ID and custom display name separately.
- The form relied on resolver timing for completion. Submission now parses authoritative Zod values directly and maps field-level errors into RHF.

## 3. Shared Data Contract Verification

The shared conversion is implemented in `lib/cover-information.ts` and `lib/live-preview-data.ts`.

It preserves:

- University name and acronym
- Department
- Academic category
- Cover title
- Course title and code
- Semester and section
- Student name and ID as strings
- Instructor name and designation
- Submission date
- Additional information
- Group mode and group member values
- Representative identity

Incomplete values receive useful preview placeholders. Hidden group data becomes `undefined` in renderer data when group mode is disabled.

## 4. Live Preview Architecture

The editor uses:

- `useWatch` from React Hook Form for live form values.
- `toLivePreviewData()` as the preview-only transformation boundary.
- `TemplatePreview` for renderer lookup and A4 scaling.
- `templateRendererRegistry` for Universal and university-specific renderers.
- The existing `/templates/[templateId]` route for sample and preview inspection.

No preview-only competing data model was introduced.

## 5. A4 Dimensions and Scaling

- Physical width: 210 mm
- Physical height: 297 mm
- Aspect ratio: 210 / 297
- Desktop preview scale: 0.52
- Mobile preview scale: 0.32
- Mobile and desktop A4 pages use CSS physical units
- Preview shell scales the actual page without changing renderer dimensions
- A4 overflow is contained within the preview shell

Browser measurement at 1440px returned a width/height ratio of approximately 0.7071 for the live page, consistent with A4 portrait.

## 6. Desktop and Mobile Layout

Desktop:

- Left editor panel
- Right sticky A4 preview panel
- Selected university/template status
- Live update label
- Clear preview disclaimer

Mobile:

- Accessible Edit/Preview tablist
- One view at a time
- Preserved form values across tab changes
- 0.32 A4 preview scale
- Internal preview container overflow instead of page distortion

## 7. Live Browser Verification

Verified:

- Student name updates.
- Course title updates.
- Assignment title updates.
- Bangla text rendering.
- Department and submission values update.
- Group mode adds and removes member values.
- Representative state is preserved in preview data.
- EWU university-specific preview selection.
- BRACU university-specific preview selection.
- Template switching to UH Modern preserves values.
- Mobile Preview tab opens the live A4 page.
- Missing selections show the recovery state.

## 8. Responsive Testing

Browser automation passed with no unintended horizontal overflow:

- 320px: `scrollWidth = 305`, `clientWidth = 305`
- 375px: `scrollWidth = 360`, `clientWidth = 360`
- 768px: `scrollWidth = 753`, `clientWidth = 753`
- 1024px: `scrollWidth = 1009`, `clientWidth = 1009`
- 1440px: `scrollWidth = 1425`, `clientWidth = 1425`

## 9. Automated Test Results

- `npm test`: 49 tests passed.
- Added live placeholder and representative/group preview converter tests.
- Existing Task 01–08 tests remain covered and passed.
- Renderer registry, hidden-group, Unicode, date, and compatibility tests passed.

## 10. Quality Gates

| Check | Result |
|---|---|
| `npm test` | Passed; 49 tests passed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed with 6 existing `<img>` warnings; no errors |
| `npm run build` | Passed; `/create` and template routes prerendered |
| `git diff --check` | Passed |

## 11. Screenshots

- [Desktop live preview](TASK-09-live-preview-desktop-1440.png)
- [Mobile live preview](TASK-09-live-preview-mobile-375.png)
- [Bangla live preview](TASK-09-live-preview-bangla.png)
- [Group live preview](TASK-09-live-preview-group.png)
- [University live preview](TASK-09-live-preview-university.png)
- [Template-switch live preview](TASK-09-live-preview-template-switch.png)

## 12. Privacy and Data Handling

The live preview remains frontend-only:

- No API submission
- No Supabase connection
- No database write
- No authentication
- No localStorage academic form storage
- No academic form values in sessionStorage
- No student information console logging

Session storage remains limited to stable university/template selection IDs and an Other University display name.

## 13. Known Limitations

- Content exceeding the A4 area is not fully measured by an automatic fit engine.
- The preview uses useful placeholders for incomplete values.
- PDF, PNG, print, persistence, and export functionality remain deferred.
- University logos remain omitted when no verified asset was available.

## 14. Security and Infrastructure

- No Supabase integration or database migration
- No authentication or account system
- No export or printing implementation
- No production configuration or deployment change
- No Git commit or push

## 15. Task 09 Completion Status

**Completed.**

Phase A Task 08 verification and Phase B Live A4 Preview Engine implementation are complete. Task 10 must not begin automatically.
