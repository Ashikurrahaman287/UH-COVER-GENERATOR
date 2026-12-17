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

Completion and live preview converge on `toCoverTemplateData()` in `lib/cover-information.ts`. `lib/live-preview-data.ts` supplies placeholder-safe live input, then delegates final renderer conversion to `toCoverTemplateData()`.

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
- `toLivePreviewData()` to prepare placeholder-safe live input.
- `toCoverTemplateData()` for the actual shared renderer conversion used by live preview and completion.
- `TemplatePreview` for renderer lookup and A4 scaling.
- `templateRendererRegistry` for Universal and university-specific renderers.
- The existing `/templates/[templateId]` route for sample and preview inspection.

No preview-only competing renderer data model was introduced.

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

Actual browser/UI verification:

- UH Group enabled successfully and accepted two members: the preview showed both members.
- Representative switching showed the second member marked representative in the UH Group preview.
- Disabling UH Group removed `GROUP MEMBERS` and member names from the preview.
- A one-member UH Group was accepted; direct browser/member controls reached 10 members for the maximum-group check.
- The in-editor `Switch template` control switched UH Classic to UH Modern and EWU Cover while preserving department, student, course, and title values.
- EWU and BRACU university-specific selections rendered their selected contexts and preserved entered values.
- Student name, course title, assignment title, department, and Bangla text updated live.
- Mobile Preview tab opened the live A4 preview and switching back to Edit preserved the department field without a reload.
- Missing/invalid template selection returned the selection-needed recovery state.

## 8. Responsive Testing

Browser automation passed with no unintended horizontal overflow:

| Requested viewport width | Document/scroll width | Client width | Overflow |
|---:|---:|---:|---|
| 320px | 305px | 305px | No |
| 375px | 360px | 360px | No |
| 768px | 753px | 753px | No |
| 1024px | 1009px | 1009px | No |
| 1440px | 1425px | 1425px | No |

## 9. Automated Test Results

- `npm test`: 50 tests passed.
- Added live placeholder, representative/group preview, and live/completion converter parity tests.
- Existing Task 01–08 tests remain covered and passed.
- Renderer registry, hidden-group, Unicode, date, and compatibility tests passed.

## 10. Quality Gates

| Check | Result |
|---|---|
| `npm test` | Passed; 50 tests passed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed with 6 existing optional-logo `<img>` warnings; no errors |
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

Source inspection confirmed `/create` sessionStorage reads/writes are limited to stable university/template selection IDs and the custom Other University name. Live preview and form completion do not call an API, URL, localStorage, or console logging API.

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
