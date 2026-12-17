# TASK 11 - Supabase Backend and Database

**Project:** UH Cover Studio
**Task:** 11
**Status:** Implemented; live project verification pending
**Completion date:** 2026-12-17

## 1. Initial Audit

- Task 11 documentation and existing `/create`, live preview, export, and shared cover data contracts were inspected.
- Next.js is 16.5.2 with Cache Components enabled; Route Handler runtime configuration is incompatible and was not used.
- No Supabase project credentials or `@supabase/supabase-js` package existed initially.
- No API route or established Supabase migration directory existed.
- No real Supabase project or `.env.local` credentials were available in the workspace.

## 2. Supabase Architecture

The server uses `@supabase/supabase-js` and a server-only secret key. Public browser components do not receive or call Supabase. The project URL and publishable key are required configuration values; the secret key is used only in the centralized server client.

## 3. Database and Migration

Migration: `supabase/migrations/202612170001_task11_cover_submissions.sql`

Implemented reference/submission tables:
- `universities`
- `document_categories`
- `cover_templates`
- `cover_submissions`
- `cover_submission_members`

The submission RPC inserts the parent and group members atomically and enforces idempotency/hash checks. RLS is enabled on all Task 11 tables. No public SELECT or INSERT policies are created.

## 4. API

Endpoint: `POST /api/submissions`

It validates the existing cover contract, consent, references, Unicode text, lengths, and group rules, then calls the Supabase RPC. Responses are structured for validation (400), idempotency conflict (409), missing configuration (503), and database failure (500).

## 5. Environment

Required:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`

Placeholders are maintained in `.env.example`. No real credentials are stored in the repository or report.

## 6. Consent and Submission Flow

The `/create` export panel includes a storage notice and explicit consent checkbox plus `Save submission`. Student data is sent only through the explicit save action, not on keystroke or export. The UI does not claim success unless the API confirms a submission identifier.

## 7. RLS Baseline

RLS is enabled on submissions, members, and reference tables. There are no public submission policies. Task 12 must perform dedicated policy, abuse-protection, retention, and deletion hardening.

## 8. Tests

- `npm test`: 59 passed.
- Added submission contract tests for individual/group, consent, Unicode, invalid references, limits, and canonical idempotency payload hashes.
- `npm run typecheck`: passed.
- `npm run lint`: no errors; 9 existing/related `<img>` warnings.
- `npm run build`: passed; `/api/submissions` registered.
- `git diff --check`: passed.

## 9. Browser/API Verification

Without credentials, `POST /api/submissions` returned HTTP 503 and:

```json
{"success":false,"message":"Submission storage is not configured."}
```

This verified honest missing-configuration behavior. `/create` rendered the notice and consent controls. Integrated-browser consent automation encountered overlapping/sticky-preview pointer interception, so normal-browser interaction should be used for final consent verification. No fabricated success state was used and no live database insert was claimed.

## 10. Evidence

- [Submission notice desktop](reports/TASK-11-submission-notice-desktop.png)
- [Submission notice mobile](reports/TASK-11-submission-notice-mobile.png)
- [Consent state](reports/TASK-11-consent-state.png)
- [Error state](reports/TASK-11-error-state.png)
- Success state: not saved because no genuine database insert was available.

## 11. Remaining Configuration

A Supabase project URL, publishable key, and server-only secret key are required. Apply the migration to a selected non-production Supabase project, then verify the RPC and RLS with isolated test data.

## 12. Known Limitations

- Live insert and success-state verification remain pending credentials/project access.
- Migration SQL should be applied and syntax/runtime-tested in Supabase before production use.
- Dedicated Task 12 privacy/security hardening, retention/deletion procedure, and abuse controls remain out of scope.
- No authentication, accounts, public history, email, or phone collection was added.
