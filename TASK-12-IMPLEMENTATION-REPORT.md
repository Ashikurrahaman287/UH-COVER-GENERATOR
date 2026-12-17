# TASK 12 - Admin OTP Login Portal and Dashboard

**Project:** UH Cover Studio
**Task:** 12
**Status:** Implementation complete; live Supabase Auth/database verification pending
**Completion date:** 2026-12-17

## 1. Initial Audit

- Task 11 had a submission API, migration, atomic submission RPC, and RLS baseline.
- Task 11 live project verification remained pending; no project credentials or `.env.local` were available.
- No `@supabase/ssr` package existed initially; it was installed for cookie/session handling.
- Task 11's secret-key server client is separate from authenticated publishable-key SSR Auth access.
- No production infrastructure or database was modified.

## 2. Authentication Architecture

Supabase default Email OTP is used through server Route Handlers. Authorized allowlist checks happen before OTP request and again after authenticated identity verification. OTPs are never stored or logged.

## 3. Allowlist

Centralized in `lib/admin/allowlist.ts`:
- jannat@undergraduatehub.com
- ashik@undergraduatehub.com
- nishuthetomlover@gmail.com

Emails are trimmed and normalized to lowercase.

## 4. Routes

- `/ashik-loves-jannat/`
- `/ashik-loves-jannat/dashboard/`
- `/ashik-loves-jannat/dashboard/submissions/[id]`
- `/api/admin/auth/otp`
- `/api/admin/auth/verify`
- `/api/admin/auth/logout`

## 5. Session Management

`@supabase/ssr` is used for server cookie sessions and proxy token refresh. Protected dashboard and details pages call `getUser()` and recheck the allowlist. Logout calls Supabase `signOut()`.

## 6. RLS Migration

`supabase/migrations/202612170002_task12_admin_rls.sql` adds authenticated, allowlist-based SELECT policies for submissions and members and admin reference-table reads. No public read or unrestricted public policy was added.

JWT email allowlisting must be tested against the selected Supabase project's JWT and Auth configuration.

## 7. Dashboard

A protected dashboard page provides submission pagination/search and derived student-directory rows. Submission details are available through protected dynamic routes. Real database statistics are not fabricated; only rows returned under RLS are used.

## 8. Environment

Required existing Supabase variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY` for Task 11 server submissions

No credentials are stored in code/report screenshots.

## 9. Tests

- `npm test`: 63 passed.
- `npm run typecheck`: passed.
- `npm run lint`: no errors; 9 existing `<img>` warnings.
- `npm run build`: passed; admin routes and proxy registered.
- `git diff --check`: passed.
- Added allowlist normalization and authorization tests.

## 10. Browser Verification

The admin login rendered and desktop/mobile login screenshots were captured without Supabase credentials. Live OTP request/verification and dashboard records were not claimed. The normal browser also did not provide reliable integrated-action evidence for the unauthorized form state, so no fabricated OTP or dashboard success screenshot is included.

## 11. Evidence

- [Admin login desktop](reports/TASK-12-admin-login-desktop.png)
- [Admin login mobile](reports/TASK-12-admin-login-mobile.png)
- OTP-entry, dashboard, table, details, directory, unauthorized, and success screenshots were not claimed as live evidence without credentials/test accounts.

## 12. Remaining Live Requirements

- Selected non-production Supabase project URL/publishable key/server secret.
- Apply Task 11 and Task 12 migrations.
- Provision the three allowed identities in Supabase Auth.
- Configure Email OTP and test inbox delivery.
- Verify sessions, RLS policies, dashboard queries, and logout in a normal browser.

## 13. Security Review Findings and Fixes

### RLS

- Task 11 migration enables RLS on submissions, group members, and reference tables and contains no public SELECT policies in the reviewed migrations.
- Task 12 policies are authenticated-only and restricted to the three normalized administrator emails.
- JWT email expressions were changed from `lower(...)` to `btrim(lower(...))` so application and database normalization are consistent.
- Group-member reads additionally require an existing submission row; the submitted parent submission policy also applies.

### Route authorization

- Dashboard and submission-details server pages independently call `requireAdminSession()`, which verifies Supabase `getUser()` and the centralized allowlist.
- Logout independently requires an authenticated allowlisted session before `signOut()`.
- OTP request checks the allowlist before calling Supabase and uses `shouldCreateUser: false`.
- OTP verification checks the allowlist before Supabase verification and rechecks the authenticated user's email after verification.
- The proxy refreshes Auth cookies but protected pages/routes remain independently authoritative; no page relies only on proxy middleware.

### OTP and unauthorized access

- Arbitrary new users are not requested through the admin OTP route (`shouldCreateUser: false`).
- Supabase Auth/identity and project provisioning still require live verification: accounts for the three identities must already exist.
- An unauthorized authenticated user is denied by the centralized session check and dashboard/details authorization.

### Student directory

- Directory aggregation is isolated in `lib/admin/directory.ts` and tested.
- Individual and group submissions are represented; group-member rows are included for group submissions.
- Duplicate parent/member rows do not count the same submission twice.
- Records are kept separate across universities and exact student identifiers.
- Name variants on one key and the same name under multiple identifiers are surfaced as ambiguity instead of silently merging.
- The dashboard server fetches up to 5,000 submissions and 50,000 member rows for directory aggregation; larger datasets require database-side aggregation/pagination and remain a live scalability limitation.

### Public reads

- No public (`anon`) SELECT policy for submissions or group members is present in the reviewed migrations.
- Public SELECT remains prevented by RLS and the absence of public policies. Live policy behavior still requires a Supabase project for verification.

## 14. Files Changed During Security Review

- `supabase/migrations/202612170002_task12_admin_rls.sql`
- `lib/admin/session.ts`
- `lib/admin/directory.ts`
- `tests/admin-directory.test.ts`
- `app/api/admin/auth/logout/route.ts`
- `app/ashik-loves-jannat/dashboard/page.tsx`
- `app/ashik-loves-jannat/dashboard/submissions/[id]/page.tsx`
- `TASK-12-IMPLEMENTATION-REPORT.md`

## 15. Review Test and Gate Results

- `npm run typecheck`: passed.
- `npm test`: passed, 68 tests.
- `npm run lint`: passed with 0 errors and 9 existing template `<img>` warnings.
- `npm run build`: passed.
- `git diff --check`: passed.
- New directory tests cover duplicate submissions, cross-university identifiers, group members, inconsistent identifiers/names, and missing identifiers.

## 16. Remaining Live Supabase Verification

- Apply Task 11 and Task 12 migrations only to an explicitly selected non-production project.
- Provision and test the three allowlisted identities in Supabase Auth.
- Configure and verify default Email OTP delivery and `shouldCreateUser: false` behavior.
- Verify signed JWT `email` claims, RLS for all three admins and unauthorized/anon users, RPC/public insert separation, logout/session invalidation, and actual dashboard/detail queries.
- Verify directory behavior against representative real schema data and add database-side aggregation if datasets exceed the reviewed fetch limits.

## 17. Known Limitations

- Live OTP, JWT claim, RLS, and database access remain pending external project configuration and were not claimed as verified.
- No migrations were applied to any project.
- Task 12 read-only scope is implemented; editing/deletion/bulk export are not implemented.
- Task 13 and Task 14 were not started.
