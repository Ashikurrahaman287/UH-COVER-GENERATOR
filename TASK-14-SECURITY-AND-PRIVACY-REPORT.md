# TASK 14 - Privacy, Security and Data Protection

**Project:** UH Cover Studio
**Task:** 14
**Status:** Local audit/hardening complete; live Supabase and deployment verification pending
**Completion date:** 2026-12-17

## 1. Security Audit Findings

### Confirmed protections

- Submission and admin tables have RLS enabled in reviewed Task 11 migrations.
- Reviewed Task 12 migration contains authenticated allowlist policies rather than public submission SELECT policies.
- Task 11 submission RPC execution is revoked from public and granted to `service_role`; public API uses the server secret client.
- Student submission API is server-side and Zod-validates consent, fields, lengths, references, and groups.
- OTP request uses `shouldCreateUser: false`; OTP and verify routes recheck allowlisted email and authenticated identity.
- Protected dashboard/details routes independently verify Supabase `getUser()` and the centralized allowlist.
- `.gitignore` excludes local `.env*` files and explicitly permits `.env.example`.
- Secret key is isolated from `NEXT_PUBLIC_*` variables and server modules; no secret was found in review placeholders/reports.

### Missing protections / findings

- No distributed/serverless rate limiting is implemented; in-memory variables would reset across invocations and are not suitable.
- Task 11 migration grants submission RPC only to `service_role`; its live RPC/RLS behavior remains unverified.
- Consent/privacy policy persistence is implemented in prepared migrations 003/004 and API/RPC wiring, but not applied or live-verified; old rows remain nullable and are not backfilled.
- Retention period and deletion/correction workflow are not operationally approved or implemented.
- No production monitoring or alerting is implemented.
- Live JWT email claim format, RLS behavior, OTP provisioning, and Auth settings remain project-dependent and unverified.

### Potential vulnerabilities requiring live/owner review

- Supabase SQL policies use JWT email claims; claim format and custom normalization must be verified in the selected project.
- Security-definer RPC search path should be live-inspected after applying migrations.
- Search, filter and relationship behavior may leak or fail if RLS/reference policies are incomplete.
- CSP uses compatibility allowances (`unsafe-inline`/`unsafe-eval`) for the existing Next.js application and should be tightened with nonce support later if compatible.

## 2. Student Privacy and Consent

The `/create` save flow now presents a versioned notice covering collection, purpose, Supabase storage, administrator access, no final retention approval, deletion/correction request process, and no claimed third-party sharing. Consent remains unchecked. The API requires explicit consent and current policy version.

Prepared migrations `202612170003_task14_privacy_consent.sql` and `202612170004_task14_consent_rpc.sql` add consent timestamp/policy columns and replace the submission RPC. The RPC receives validated consent and policy-version arguments, rejects missing consent or unsupported versions, and generates `consent_at` with `now()` in the database. The API is updated to pass these arguments and include consent/version in the idempotency payload hash. The migrations are not applied; live RPC storage remains unverified.

## 3. Data Minimization and Retention

Stored fields are driven by cover generation/submission management needs. Names and student IDs are personal/academic information and are not described as anonymous. Optional fields remain nullable in the reviewed schema. No retention period is approved; indefinite default retention must not be assumed. A deletion/correction request process and backup/recovery procedures remain operational work, not a self-contained code UI.

## 4. Public API Security

- Submission POST is size-bounded, Zod-validated, consent-aware, idempotent, and server-side.
- Same-origin POST guards were added to submission and admin mutation routes.
- Safe generic database errors are returned; raw database errors/stack traces are not returned.
- Distributed rate limiting is intentionally not implemented with process-memory counters. Persistent or external rate-limit configuration requires explicit deployment approval and is pending.
- Export operations remain browser-local; no export API or student-data persistence was introduced.

## 5. Admin Authentication and Authorization

Only the three allowlist emails are accepted. OTP request uses `shouldCreateUser: false`. OTP verify rechecks the authenticated identity. Protected pages independently call `getUser()` and allowlist checks. Logout independently requires an allowlisted session. Live session cookies, expiration, OTP delivery, and RLS require Supabase evidence.

## 6. RLS and Migration Review

Task 11 enables RLS on submission/member/reference tables. Task 12 migration uses authenticated allowlist SELECT policies and no public submission policy. Task 14 privacy migration is prepared only. Migration order: Task 11 (001), Task 12 (002), Task 14 consent columns (003), then Task 14 consent RPC (004). Migration 003 must precede 004 because 004 inserts into the consent columns. Do not apply automatically. Old rows remain nullable and are not backfilled or falsely marked as accepted.

## 7. Environment and Secrets

`.env.example` contains only variable names/placeholders. `.env*` is ignored and `.env.example` is explicitly unignored/tracked. Server secret key must never use `NEXT_PUBLIC_*` and must remain in server-only modules. Browser bundle secret exposure remains to be verified by build-output/dependency review in a configured environment.

## 8. Security Headers

Next config now sets:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`
- `Cross-Origin-Opener-Policy: same-origin`
- CSP with compatibility allowances
- production HSTS

CSP should not be tightened further until Next.js output and legitimate exports/fonts/images are verified.

## 9. Logging and Monitoring

Reviewed application routes do not print OTPs, payloads or secrets. Raw database errors are not returned. Recommended monitoring: submission failures, 413/429 events, OTP/auth failures, unauthorized admin attempts, database/RPC errors, and unexpected 500s; without paid tooling and explicit approval.

## 10. Tests and Gates

- `npm test`: 88 passed.
- `npm run typecheck`: passed.
- `npm run lint`: 0 errors and 9 existing template `<img>` warnings.
- `npm run build`: passed.
- `git diff --check`: passed.
- Added consent/RPC static tests, privacy policy tests, security header/env tests, and same-origin request tests.
- Automated tests do not prove live RLS, OTP, JWT, or database behavior.

## Changed Files for Consent Persistence

- `app/api/submissions/route.ts`
- `lib/submission-api.ts`
- `supabase/migrations/202612170003_task14_privacy_consent.sql`
- `supabase/migrations/202612170004_task14_consent_rpc.sql`
- `tests/submission-api.test.ts`
- `tests/consent-rpc-migration.test.ts`
- `TASK-14-SECURITY-AND-PRIVACY-REPORT.md`

## 11. Remaining Live Supabase and Vercel Requirements

- Selected non-production Supabase project URL/publishable/server key.
- Apply migrations 001–004 in order in an explicit non-production project.
- Test the 004 consent RPC, consent columns, old-row null behavior, idempotency, and service-role-only execution.
- Provision allowlisted Auth identities and configure/test Email OTP.
- Verify JWT email claims and RLS for admins/unauthorized/anon.
- Approve/purchase/configure persistent distributed rate limiting.
- Approve retention period and deletion/correction workflow.
- Configure Vercel environment variables and HTTPS/HSTS deployment verification.

## 12. Known Limitations

- No live project, credentials or test inbox were available.
- No migrations applied.
- No deployment or production Auth changes.
- No claims of real RLS/security verification are made.
- Task 15 was not started.
