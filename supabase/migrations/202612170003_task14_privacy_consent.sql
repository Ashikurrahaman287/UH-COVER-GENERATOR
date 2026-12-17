-- Prepared for explicitly selected non-production application of Task 14.
-- Do not apply to production without owner approval.

alter table public.cover_submissions
  add column if not exists privacy_policy_version text,
  add column if not exists consent_at timestamptz;

comment on column public.cover_submissions.privacy_policy_version is
  'Privacy notice version accepted for this submission.';
comment on column public.cover_submissions.consent_at is
  'Server-side timestamp when submission consent was accepted.';

-- Migration 202612170004_task14_consent_rpc.sql updates the RPC to populate
-- these columns from validated API consent/version arguments and server time.
