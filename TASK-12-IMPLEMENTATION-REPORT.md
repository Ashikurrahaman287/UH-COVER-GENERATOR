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

## 13. Known Limitations

- Live OTP and database access remain pending external project configuration.
- Dashboard category names may require reference joins/policies and should be verified against actual PostgREST relationships.
- Task 12 read-only scope is implemented; editing/deletion/bulk export are not implemented.
- Task 13 and Task 14 were not started.
