# UH Cover Studio — Deployment and Release

**Project:** UH Cover Studio  
**Organization:** Undergraduate Hub  
**Document:** Deployment and Release Specification  
**Status:** Development Specification  
**Version:** 1.0

---

## 1. Purpose

This document defines the deployment architecture, environment configuration, release preparation, production checks, and rollback procedures for UH Cover Studio.

The application uses:

- **Frontend and hosting:** Vercel
- **Backend and database:** Supabase
- **Application framework:** Next.js
- **Source control:** GitHub

The objective is to establish a safe, repeatable release process without exposing student information or disrupting existing infrastructure.

## 2. Deployment Architecture

### Approved architecture

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Next.js application | Vercel |
| API routes | Next.js Route Handlers on Vercel |
| Database | Supabase PostgreSQL |
| Database security | Supabase RLS and server-side validation |
| Source repository | GitHub |
| Domain | To be configured by project owner |

### Architecture overview

Student browser  
→ Vercel-hosted Next.js application  
→ Next.js API routes  
→ Supabase server-side client  
→ Supabase PostgreSQL database

The browser must never connect to private database operations using privileged credentials.

## 3. Environment Strategy

Maintain separate environments wherever practical.

### Development

Purpose:
- Local development.
- Feature implementation.
- Debugging.
- Unit and integration testing.

### Preview / Staging

Purpose:
- Test deployed application builds.
- Verify API behavior.
- Test database integration.
- Test PDF, PNG, and print output.
- Perform release acceptance checks.

Use an isolated Supabase test project or an explicitly approved isolated environment.

### Production

Purpose:
- Serve real students.
- Store approved student submissions.
- Provide stable public access.

Production must remain untouched until the project owner explicitly authorizes deployment.

## 4. Supabase Project Configuration

Before connecting the application to Supabase, confirm which Supabase project is intended for UH Cover Studio.

Do not assume an existing Supabase project can safely be reused.

### Required checks

- [ ] Project ownership and access are confirmed.
- [ ] Project purpose is confirmed.
- [ ] Development and production data are separated.
- [ ] Database schema has been reviewed.
- [ ] Migrations are version-controlled.
- [ ] RLS is enabled on private submission tables.
- [ ] Public read permissions are restricted to approved reference data.
- [ ] Submission records cannot be read by unauthorized users.
- [ ] Backup and recovery arrangements are reviewed.
- [ ] Data retention and deletion procedures are documented.

Do not run schema changes against an existing production database without explicit approval.

## 5. Environment Variables

Environment variables must be configured separately for local development, preview, and production.

### Example variable names

| Variable | Purpose | Exposure |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Public |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key | Public |
| `SUPABASE_SECRET_KEY` | Privileged server-side operations, if required | Server only |
| `APP_BASE_URL` | Canonical application URL | Server configuration |
| `NODE_ENV` | Runtime environment | Platform-managed where applicable |

These are proposed names. The implementation agent must verify the actual Supabase SDK version and key format before configuring them.

### Environment variable rules

- Never commit `.env` or `.env.local` files containing real credentials.
- Keep private keys out of browser bundles.
- Never prefix private credentials with `NEXT_PUBLIC_`.
- Never paste production secrets into public documentation.
- Never expose secrets in logs or error responses.
- Use separate credentials for isolated environments.
- Use the least privileged credential that supports the operation.
- Rotate credentials if exposure is suspected.

The Supabase publishable key is intended for client-side use with correctly configured database permissions. It does not replace RLS or server-side authorization.

## 6. Vercel Configuration

The project owner must confirm the correct GitHub repository and deployment settings before connecting Vercel.

### Pre-deployment checks

- [ ] Correct GitHub repository selected.
- [ ] Correct production branch selected.
- [ ] Next.js framework detected correctly.
- [ ] Root directory configured correctly.
- [ ] Build command verified.
- [ ] Install command verified.
- [ ] Output configuration verified.
- [ ] Environment variables configured for the intended environment.
- [ ] Preview deployment settings reviewed.
- [ ] Production deployment settings reviewed.
- [ ] Domain configuration reviewed.

Do not assume the repository root is the application root. Inspect the actual repository structure first.

### Deployment behavior

Recommended:

- Pull requests generate preview deployments.
- Approved changes are merged into the production branch.
- Production deployment occurs only after explicit release authorization.

Do not automatically deploy unfinished features to production.

## 7. GitHub and Source Control

The repository must contain the application source and deployment documentation.

Recommended branch strategy:

- `main` — approved release branch.
- `develop` — integration branch, if the project uses one.
- `feature/*` — individual feature work.
- `fix/*` — bug fixes.

The AI agent must inspect the existing repository and follow its established branch strategy rather than introducing unnecessary branching complexity.

### Source control rules

- Do not commit secrets.
- Do not commit generated temporary files unnecessarily.
- Do not commit production database exports.
- Do not commit real student submission data.
- Keep migrations version-controlled.
- Use clear commit messages.
- Review changes before merging.
- Do not overwrite unrelated project work.

## 8. Database Migration Release Process

All database changes must be tracked through version-controlled migrations.

### Migration preparation

1. Create the migration in the repository.
2. Review SQL changes.
3. Verify foreign keys and constraints.
4. Verify RLS policies.
5. Test against an isolated development database.
6. Test migration rollback or recovery where feasible.
7. Document the migration.
8. Obtain approval before production execution.

### Production migration rules

- Never run unreviewed SQL against production.
- Never disable RLS to make a feature work.
- Never delete existing records without explicit authorization.
- Never change production schema automatically as part of an unrelated task.
- Ensure backup and recovery options are understood before high-impact changes.

A successful local migration does not automatically mean the production migration is safe.

## 9. Pre-Release Checklist

Before requesting release approval, verify the following.

### Application

- [ ] Landing page works.
- [ ] University directory works.
- [ ] Universal template selection works.
- [ ] Six universal templates work.
- [ ] Individual submission works.
- [ ] Group submission works.
- [ ] Maximum group size is enforced.
- [ ] Form validation works.
- [ ] Live A4 preview works.
- [ ] Template switching preserves form data.
- [ ] PDF export works.
- [ ] PNG export works.
- [ ] Print works.
- [ ] Bangla and English rendering work.
- [ ] Mobile layout works.
- [ ] Desktop layout works.

### Backend

- [ ] API endpoints work.
- [ ] Server-side validation works.
- [ ] Supabase connection works.
- [ ] Database migrations are reviewed.
- [ ] RLS policies are tested.
- [ ] Public users cannot read private submissions.
- [ ] Duplicate submission prevention works.
- [ ] Rate limiting is configured.
- [ ] Error handling works.
- [ ] Retention and deletion processes are documented.

### Security

- [ ] No private credentials are exposed.
- [ ] No secrets are committed.
- [ ] No critical dependency vulnerabilities remain unresolved.
- [ ] User input is safely rendered.
- [ ] API permissions are reviewed.
- [ ] File handling is validated.
- [ ] Sensitive data is not unnecessarily logged.
- [ ] Security checks have been documented.

### Legal and privacy readiness

- [ ] Privacy Policy is published.
- [ ] Data collection notice is visible.
- [ ] Data storage purpose is explained.
- [ ] Retention period is defined.
- [ ] Deletion request process is operational.
- [ ] Contact information is verified.
- [ ] No unsupported privacy or security claims are published.

## 10. Release Approval Process

A deployment must follow this sequence:

1. Development task is completed.
2. Tests are executed.
3. Known issues are documented.
4. Preview deployment is reviewed.
5. Database changes are reviewed.
6. Privacy and security checks are completed.
7. Project owner reviews the release.
8. Project owner explicitly authorizes production deployment.
9. Approved deployment is performed.
10. Production smoke tests are executed.
11. Release status is documented.

**Explicit approval is mandatory before production deployment.**

A task being marked completed, a passing build, or a successful preview deployment does not count as production authorization.

## 11. Production Smoke Tests

After an authorized deployment, perform a small set of non-destructive checks.

Verify:

- [ ] Production website loads.
- [ ] Main navigation works.
- [ ] Create Cover Page works.
- [ ] Template gallery loads.
- [ ] University directory loads.
- [ ] Form validation works.
- [ ] Preview renders correctly.
- [ ] PDF export works.
- [ ] PNG export works.
- [ ] Print behavior works.
- [ ] Supabase connection is healthy.
- [ ] Submission endpoint responds correctly.
- [ ] Private submissions remain inaccessible to public users.
- [ ] No critical browser console errors occur.

Use designated test data and avoid unnecessary real student submissions.

## 12. Monitoring and Logging

Monitor the application for:

- Application errors.
- API failures.
- Database connection problems.
- Export failures.
- Excessive request volume.
- Unexpected traffic patterns.
- Deployment failures.
- Performance degradation.

### Logging rules

- Do not log passwords or authentication secrets.
- Do not log Supabase private keys.
- Avoid logging complete student submissions.
- Avoid storing student IDs in unnecessary application logs.
- Restrict access to operational logs.
- Define log retention according to operational needs and privacy requirements.

Error monitoring must not become an unnecessary source of student data collection.

## 13. Backup and Recovery

Before production use, establish a recovery plan.

Review:

- Supabase backup availability.
- Backup frequency.
- Point-in-time recovery availability, if supported by the selected plan.
- Database restoration procedure.
- Migration recovery procedure.
- Data deletion implications.
- Access to backup credentials and controls.

Do not assume backups are enabled or that a specific recovery feature is included in the selected Supabase plan.

Test recovery procedures in an isolated environment where practical.

## 14. Rollback Plan

If a deployment causes a critical issue:

1. Identify the affected release.
2. Stop further deployment activity.
3. Assess the impact.
4. Roll back to the last known-good application deployment where appropriate.
5. Check database compatibility.
6. Restore data only through an approved recovery procedure.
7. Verify core application functionality.
8. Document the incident.
9. Inform the project owner.

### Important database warning

Rolling back application code does not automatically roll back database migrations.

Database changes must be evaluated separately.

Never execute destructive database rollback operations without explicit authorization and a recovery plan.

## 15. Domain and HTTPS

The project owner must confirm the production domain.

Before public release:

- [ ] Domain ownership is confirmed.
- [ ] DNS records are reviewed.
- [ ] Vercel domain configuration is verified.
- [ ] HTTPS works.
- [ ] Canonical URL is configured.
- [ ] Redirect behavior is checked.
- [ ] Environment URLs are consistent.
- [ ] Privacy and contact links work.

Do not invent or assume a production domain.

## 16. Release Versioning

Use a clear versioning convention.

Suggested format:

`MAJOR.MINOR.PATCH`

Examples:

- `1.0.0` — initial public release.
- `1.1.0` — new feature release.
- `1.1.1` — bug-fix release.

Record:

- Version number.
- Release date.
- Main changes.
- Fixed issues.
- Known issues.
- Database migration references.
- Deployment status.

## 17. Incident Handling

For critical incidents involving data exposure, unauthorized access, or major data loss:

1. Treat the incident as a priority.
2. Stop affected operations where necessary.
3. Preserve relevant diagnostic evidence securely.
4. Notify the project owner promptly.
5. Investigate the scope.
6. Take corrective action with authorization.
7. Review whether affected users need to be informed.
8. Document the incident and preventive actions.

Do not conceal or silently ignore privacy or security incidents.

## 18. Production Deployment Restrictions

Until the project owner explicitly authorizes production deployment, the AI agent must not:

- Deploy to the production Vercel environment.
- Change production environment variables.
- Change production domain settings.
- Run production database migrations.
- Delete or modify production records.
- Change production RLS policies.
- Rotate production credentials.
- Change Supabase project settings.
- Disable existing security controls.
- Replace production application code.

The agent may prepare documentation, inspect configuration, implement code locally, and use approved isolated test environments.

## 19. Final Release Acceptance Criteria

UH Cover Studio can be considered ready for production approval when:

- All core features are implemented.
- All critical user journeys pass.
- PDF, PNG, and print output are verified.
- Bangla and English rendering are verified.
- Desktop and mobile layouts pass.
- Backend and database integration work.
- Supabase permissions are verified.
- Privacy requirements are implemented.
- No unresolved critical security or data-loss issue exists.
- Environment configuration is reviewed.
- Deployment and rollback procedures are documented.
- The project owner has reviewed and approved the release.

**Release readiness does not authorize deployment.**

## 20. AI Development Instructions

The AI development agent must:

1. Read this document before deployment preparation.
2. Follow the approved Vercel and Supabase architecture.
3. Inspect the existing repository before changing deployment configuration.
4. Keep development, preview, and production environments separate where practical.
5. Never expose private credentials.
6. Never run unapproved production migrations.
7. Never modify production infrastructure without explicit authorization.
8. Test preview deployments before requesting release approval.
9. Document deployment and rollback procedures.
10. Update `PROJECT_STATUS.md` with accurate implementation status.
11. Report unresolved risks and blockers.
12. Wait for explicit project-owner authorization before production deployment.

---

**End of Deployment and Release Specification**
