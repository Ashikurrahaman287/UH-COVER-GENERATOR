# UH Cover Studio — Testing and Quality Assurance

**Project:** UH Cover Studio  
**Organization:** Undergraduate Hub  
**Document:** Testing and Quality Assurance Specification  
**Status:** Development Specification  
**Version:** 1.0

---

## 1. Purpose

This document defines the testing and quality assurance standards for UH Cover Studio.

The objective is to ensure that the application is reliable, secure, accessible, responsive, and suitable for real university students.

The AI development agent must not consider a feature complete simply because it looks correct or compiles successfully.

Every implemented feature must be tested against its requirements.

## 2. Testing Principles

1. Test functionality, not just appearance.
2. Test both successful and unsuccessful scenarios.
3. Test on desktop and mobile.
4. Test Bangla and English content.
5. Test real PDF and PNG output.
6. Test backend validation independently from frontend validation.
7. Test database permissions and privacy.
8. Test accessibility and keyboard navigation.
9. Do not claim tests passed without executing them.
10. Document known issues and unresolved failures.

## 3. Testing Strategy

Use the following testing levels:

| Testing level | Purpose |
|---|---|
| Unit testing | Test individual functions and components |
| Component testing | Test UI component behavior |
| Integration testing | Test interactions between frontend, API, and database |
| API testing | Test endpoints, validation, and error responses |
| End-to-end testing | Test complete student journeys |
| Visual testing | Verify UI consistency and document appearance |
| Security testing | Check permissions, input handling, and data exposure |
| Regression testing | Ensure existing functionality remains operational |

## 4. Recommended Testing Tools

Use tools compatible with the approved technology stack.

- **Vitest or Jest:** Unit testing.
- **React Testing Library:** Component testing.
- **Playwright:** End-to-end browser testing.
- **Zod:** Validation schema testing.
- **ESLint:** Code quality.
- **TypeScript:** Static type checking.
- **Browser developer tools:** Layout and runtime debugging.
- **Supabase test environment:** Database and permission testing.

The AI agent should inspect the existing repository before installing additional testing dependencies.

Avoid unnecessary dependencies.

## 5. Project Foundation Tests

Verify:

- [ ] Project installs successfully.
- [ ] Development server starts.
- [ ] Production build completes.
- [ ] TypeScript checks pass.
- [ ] ESLint checks pass.
- [ ] Application routes load.
- [ ] No unexpected runtime errors appear.
- [ ] Environment variables are documented.
- [ ] No private credentials are committed.
- [ ] README setup instructions work.

## 6. Landing Page Tests

Verify:

- [ ] Logo and brand name display correctly.
- [ ] Main headline is readable.
- [ ] Create Cover Page CTA works.
- [ ] Explore Templates CTA works.
- [ ] Navigation links work.
- [ ] Footer links work.
- [ ] Landing page adapts to mobile.
- [ ] Images load correctly.
- [ ] No broken links exist.
- [ ] Loading and error states are handled.

## 7. University Directory Tests

Verify:

- [ ] University list loads.
- [ ] Search works.
- [ ] Search is case-insensitive.
- [ ] Partial names return relevant results.
- [ ] Selecting a university updates application state.
- [ ] Unknown universities can use universal templates.
- [ ] Invalid university identifiers are rejected by the backend.
- [ ] University-specific templates appear only when configured.
- [ ] Missing university logos do not break the UI.

Initial university priorities:

- East West University.
- BRAC University.
- North South University.

These priorities do not imply official partnership or approval.

## 8. Template System Tests

Verify all six initial universal templates:

- [ ] UH Classic.
- [ ] UH Modern.
- [ ] UH Professional.
- [ ] UH Technical.
- [ ] UH Research.
- [ ] UH Group.

For each template:

- [ ] Correct template name appears.
- [ ] Correct layout renders.
- [ ] Template receives academic information correctly.
- [ ] Optional fields are handled correctly.
- [ ] Long titles do not overlap.
- [ ] Logo placement is correct.
- [ ] A4 proportions are maintained.
- [ ] Bangla text renders correctly.
- [ ] English text renders correctly.
- [ ] Exported output matches the selected design.

### Template switching

- [ ] Switching templates updates the preview.
- [ ] Existing form values remain unchanged.
- [ ] Optional fields remain preserved in state.
- [ ] No duplicate or unexpected information appears.
- [ ] Invalid template identifiers are handled safely.

## 9. Form Testing

Test all academic fields:

- University.
- Department.
- Document title.
- Document category.
- Course title.
- Course code.
- Semester.
- Section.
- Student name.
- Student ID.
- Instructor name.
- Instructor designation.
- Submission date.
- Additional information.

Verify:

- [ ] Required fields are enforced.
- [ ] Optional fields can be empty.
- [ ] Character limits work.
- [ ] Whitespace is handled correctly.
- [ ] Bangla text is accepted.
- [ ] English text is accepted.
- [ ] Mixed-language text is accepted.
- [ ] Leading zeros in student IDs are preserved.
- [ ] Invalid dates are rejected.
- [ ] Form state survives navigation.
- [ ] Form state survives backend errors.

## 10. Group Submission Tests

The maximum group size is 10 students, including the representative.

Verify:

- [ ] Individual submission mode works.
- [ ] Group submission mode works.
- [ ] Representative details are included.
- [ ] At least one additional group member is required.
- [ ] Maximum of 10 total students is enforced.
- [ ] Eleven students are rejected.
- [ ] Member names are validated.
- [ ] Member IDs are validated.
- [ ] Empty rows are handled correctly.
- [ ] Member ordering is preserved.
- [ ] Group information renders correctly in every compatible template.

## 11. Live Preview Tests

Verify:

- [ ] Preview appears after selecting a template.
- [ ] Form changes update the preview.
- [ ] A4 dimensions remain correct.
- [ ] Text wraps correctly.
- [ ] Long names do not overflow.
- [ ] Long course titles do not overflow.
- [ ] Missing optional fields do not create awkward gaps.
- [ ] Logos maintain aspect ratio.
- [ ] Bangla fonts render correctly.
- [ ] Preview remains usable on mobile.
- [ ] Preview updates do not cause excessive lag.

## 12. PDF Export Tests

Verify:

- [ ] PDF generation completes.
- [ ] Downloaded file opens.
- [ ] Page size is A4.
- [ ] Orientation is portrait.
- [ ] Typography is readable.
- [ ] Bangla text renders correctly.
- [ ] English text renders correctly.
- [ ] No text is clipped.
- [ ] No elements overlap.
- [ ] Margins are correct.
- [ ] Logo is not distorted.
- [ ] Output matches the preview.
- [ ] Multiple downloads work.
- [ ] Failed exports display an error.
- [ ] Failed exports preserve form data.

A PDF that downloads successfully but contains broken fonts, missing text, or incorrect page dimensions must be considered a failed test.

## 13. PNG Export Tests

Verify:

- [ ] PNG generation completes.
- [ ] File opens correctly.
- [ ] Resolution is suitable for digital submission.
- [ ] Page proportions match A4.
- [ ] Text is readable.
- [ ] Bangla rendering works.
- [ ] No clipping or overlap occurs.
- [ ] Logo remains sharp and proportional.
- [ ] No application UI appears in the image.
- [ ] Failed exports can be retried.

## 14. Print Tests

Verify:

- [ ] Print action opens browser print dialog.
- [ ] Output is A4 portrait.
- [ ] Navigation and editor controls are hidden.
- [ ] Only the academic document is printed.
- [ ] Margins are appropriate.
- [ ] Background and text remain readable.
- [ ] No unexpected extra pages appear.
- [ ] Browser print behavior is tested on supported browsers.

## 15. Supabase and Database Tests

Use a separate development or test environment.

Do not run destructive tests against production data.

Verify:

- [ ] Database migrations apply successfully.
- [ ] Reference data is available.
- [ ] Submission endpoint stores valid records.
- [ ] Invalid submissions are rejected.
- [ ] Required fields are stored correctly.
- [ ] Optional fields can be null.
- [ ] Group member relationships are correct.
- [ ] Foreign keys work.
- [ ] Database constraints work.
- [ ] Duplicate retries do not create duplicate submissions.
- [ ] Public users cannot read private submissions.
- [ ] Unauthenticated access cannot bypass intended restrictions.
- [ ] Server-side operations use approved credentials.
- [ ] Deletion and retention procedures are testable.

### Database privacy tests

Student names and IDs are personally identifiable academic information.

Verify:

- [ ] Submission records are not publicly readable.
- [ ] Public APIs return only intended reference data.
- [ ] Private database credentials are not exposed.
- [ ] Access policies are enabled and tested.
- [ ] Server-side authorization is correctly enforced.
- [ ] No unnecessary personal data is stored.
- [ ] Database errors do not reveal sensitive information.

## 16. API Tests

Test every endpoint defined in `docs/06-API-SPECIFICATION.md`.

### Reference endpoints

- [ ] GET `/api/universities`
- [ ] GET `/api/categories`
- [ ] GET `/api/templates`
- [ ] GET `/api/templates/[templateId]`

### Submission endpoint

- [ ] POST `/api/submissions`

### Health endpoint

- [ ] GET `/api/health`

Verify:

- Correct HTTP status codes.
- Correct response structure.
- Correct error codes.
- Server-side validation.
- Invalid request rejection.
- Unsupported HTTP methods are rejected.
- Oversized requests are rejected.
- Rate limiting works.
- Sensitive data is not returned unnecessarily.

The health endpoint must not reveal secrets, credentials, database connection strings, or detailed infrastructure information.

## 17. Security Testing

Perform security checks before any production release.

### Input security

- [ ] Test HTML injection.
- [ ] Test script injection.
- [ ] Test malformed JSON.
- [ ] Test oversized payloads.
- [ ] Test unexpected field types.
- [ ] Test invalid template identifiers.
- [ ] Test invalid university identifiers.
- [ ] Test unsupported file types.
- [ ] Test malicious filenames.
- [ ] Verify safe rendering of user-provided text.

### Database security

- [ ] Verify RLS policies.
- [ ] Verify public users cannot read submissions.
- [ ] Verify unauthorized requests cannot access private data.
- [ ] Verify server-only credentials stay server-side.
- [ ] Verify database errors do not expose sensitive information.

### Application security

- [ ] Check dependencies for known vulnerabilities.
- [ ] Verify security-related response headers where appropriate.
- [ ] Check rate limiting.
- [ ] Check request validation.
- [ ] Check file handling.
- [ ] Check logs for accidental personal information.
- [ ] Check environment variables.
- [ ] Check that no secrets are committed to Git.

Do not describe the application as fully secure based only on automated scans.

## 18. Responsive Testing

Test at the following representative viewport sizes:

| Device class | Viewport |
|---|---|
| Small mobile | 320 × 568 |
| Standard mobile | 375 × 812 |
| Large mobile | 430 × 932 |
| Tablet | 768 × 1024 |
| Laptop | 1366 × 768 |
| Desktop | 1440 × 900 |
| Large desktop | 1920 × 1080 |

Verify:

- [ ] No horizontal overflow.
- [ ] Navigation works.
- [ ] Form fields remain usable.
- [ ] Preview fits the screen.
- [ ] Edit/Preview switching works on mobile.
- [ ] Buttons remain accessible.
- [ ] Text remains readable.
- [ ] No overlapping elements.
- [ ] Touch targets are usable.
- [ ] Template cards adapt correctly.

## 19. Cross-Browser Testing

Test supported browsers:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari where available.

Verify:

- Layout consistency.
- Form behavior.
- Preview rendering.
- PDF generation.
- PNG generation.
- Print behavior.
- Font rendering.
- Navigation.
- Error handling.

If a feature behaves differently across browsers, document the limitation and provide a reliable fallback where possible.

## 20. Accessibility Testing

Verify:

- [ ] Keyboard navigation works.
- [ ] Inputs have accessible labels.
- [ ] Buttons have descriptive names.
- [ ] Focus indicators are visible.
- [ ] Errors are associated with relevant fields.
- [ ] Color contrast is sufficient.
- [ ] Screen-reader announcements work for important state changes.
- [ ] Images have appropriate alternative text.
- [ ] Reduced-motion preferences are respected.
- [ ] Interface is usable without a mouse.

Target WCAG 2.2 AA where applicable.

## 21. Performance Testing

Verify:

- [ ] Landing page loads efficiently.
- [ ] Template gallery does not load unnecessarily large assets.
- [ ] Search remains responsive.
- [ ] Preview updates efficiently.
- [ ] Export does not freeze the interface unnecessarily.
- [ ] API responses are reasonably fast.
- [ ] Images are optimized.
- [ ] No unnecessary repeated database requests occur.
- [ ] No major console errors occur.
- [ ] No major layout shifts occur.

Performance targets should be measured rather than assumed.

Use appropriate tools such as Lighthouse and browser performance profiling.

## 22. End-to-End Student Journey Tests

### Journey A — Individual student

1. Open the landing page.
2. Click Create Cover Page.
3. Select a university.
4. Select Assignment.
5. Choose UH Classic.
6. Enter student and academic details.
7. Review the preview.
8. Download PDF.
9. Open the downloaded PDF.
10. Verify document accuracy.

Expected result: The student successfully creates a valid individual cover page.

### Journey B — Universal template user

1. Open Create Cover Page.
2. Select Universal Template.
3. Select Term Paper.
4. Choose UH Research.
5. Enter required information.
6. Review preview.
7. Export PDF or PNG.

Expected result: A student without a listed university can complete the journey.

### Journey C — Group submission

1. Open Create Cover Page.
2. Select university.
3. Choose Project Report.
4. Select group mode.
5. Enter representative information.
6. Add group members.
7. Verify member count.
8. Review the group cover page.
9. Export the document.

Expected result: All group members appear correctly, with no more than 10 students total.

### Journey D — Template switching

1. Fill in academic information.
2. Select UH Modern.
3. Change to UH Professional.
4. Change to UH Technical.
5. Verify all previously entered information remains available.

Expected result: Template changes never erase the form.

### Journey E — Backend failure

1. Complete the form.
2. Simulate backend unavailability in the test environment.
3. Attempt submission.
4. Verify error feedback.
5. Verify form values remain intact.
6. Restore backend availability.
7. Retry.

Expected result: The student can recover without re-entering information.

### Journey F — Bangla content

1. Enter a Bangla student name.
2. Enter a Bangla document title.
3. Enter a Bangla department name.
4. Review preview.
5. Export PDF.
6. Export PNG.
7. Inspect the files.

Expected result: Bangla characters render correctly in preview and exports.

## 23. Regression Testing

Whenever a feature is modified, test related existing features.

Examples:

- Changing the template system requires preview and export regression tests.
- Changing form schemas requires validation and API tests.
- Changing database policies requires privacy and submission tests.
- Changing fonts requires preview, PDF, PNG, and print tests.
- Changing responsive styles requires desktop and mobile tests.

Do not assume an existing feature still works after unrelated-looking changes.

## 24. Bug Severity Classification

| Severity | Description | Expected priority |
|---|---|---|
| Critical | Data exposure, unauthorized access, major data loss | Stop release |
| High | Core functionality broken | Fix before release |
| Medium | Significant usability or visual defect | Fix before release where practical |
| Low | Minor cosmetic or non-blocking issue | Track for correction |

Critical security or privacy issues must never be ignored for the sake of completing a release.

## 25. Release Readiness Criteria

The application may be considered ready for a release candidate only when:

- [ ] All core student journeys pass.
- [ ] All six universal templates work.
- [ ] University and universal selection work.
- [ ] Individual and group modes work.
- [ ] Form validation works.
- [ ] Live A4 preview works.
- [ ] PDF export works.
- [ ] PNG export works.
- [ ] Print works.
- [ ] Supabase submission works.
- [ ] Database privacy checks pass.
- [ ] No unresolved critical security issue exists.
- [ ] No unresolved critical data-loss issue exists.
- [ ] Mobile and desktop layouts work.
- [ ] Bangla and English rendering work.
- [ ] Privacy Policy is available.
- [ ] Error recovery works.
- [ ] Production environment configuration has been reviewed.
- [ ] Release approval has been explicitly granted by the project owner.

A release candidate is not permission to deploy.

Production deployment requires separate explicit authorization.

## 26. Test Reporting Format

After completing an assigned development task, the AI agent must report:

### Task Information

- Task number:
- Feature:
- Date:
- Environment:

### Test Results

| Test | Result | Notes |
|---|---|---|
| Unit tests | Pass / Fail / Not run | |
| Component tests | Pass / Fail / Not run | |
| API tests | Pass / Fail / Not run | |
| Integration tests | Pass / Fail / Not run | |
| End-to-end tests | Pass / Fail / Not run | |
| Responsive tests | Pass / Fail / Not run | |
| Security checks | Pass / Fail / Not run | |
| Build | Pass / Fail / Not run | |

### Known Issues

List all unresolved issues.

### Changed Files

List all created, modified, and deleted files.

### Final Assessment

- Completed
- Partially completed
- Blocked
- Requires further testing

Never mark a test as passed if it was not executed.

## 27. AI Development Instructions

The AI development agent must:

1. Read this document before performing QA.
2. Follow the testing strategy appropriate to the assigned task.
3. Use isolated test data and a safe test environment.
4. Never run destructive tests against production data.
5. Test successful and unsuccessful scenarios.
6. Test Bangla and English content.
7. Test real exported files, not only preview components.
8. Report failures honestly.
9. Record unresolved issues.
10. Update `PROJECT_STATUS.md`.
11. Do not deploy or change production infrastructure without explicit authorization.
12. Stop after completing the assigned task and wait for further instructions.

---

**End of Testing and Quality Assurance Specification**
