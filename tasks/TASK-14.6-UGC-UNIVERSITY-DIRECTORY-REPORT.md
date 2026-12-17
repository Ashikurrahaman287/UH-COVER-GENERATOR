# TASK 14.6 — UGC University Directory Report

## 1. Data Collection Methodology

The directory was expanded from UGC-derived CSV snapshots stored in `.qa-ugc/`:

- `.qa-ugc/public.csv`
- `.qa-ugc/private.csv`
- `.qa-ugc/international.csv`

Names were normalized only when needed for stable TypeScript record IDs. Duplicate names were checked by normalized exact name. Ambiguous or placeholder website values were retained as missing rather than replaced with guessed domains. Existing university IDs used by the 10 priority templates were preserved.

## 2. Official UGC Source URLs

- UGC main site: https://www.ugc.gov.bd/
- Public universities: http://www.ugc-universities.gov.bd/public-universities
- Private universities: http://www.ugc-universities.gov.bd/private-universities
- International universities: http://www.ugc-universities.gov.bd/international-universities

The verification date recorded in all directory records is 2026-12-17.

## 3. Data Collection Counts

- Public universities collected: 61
- Private universities collected: 117
- International universities collected: 3
- Total unique university records: 181
- Duplicate records removed: 0
- Universal and Other University options are separate and are not counted as UGC universities.

## 4. Missing and Ambiguous Information

- Public UGC source snapshot: 6 missing or invalid website values.
- Private UGC source snapshot: 10 missing or invalid website values.
- International UGC source snapshot: 0 missing or invalid website values.
- City/location fields were not verified and remain `null`.
- The University of Scholars and South Asian University are distinct directory records; no duplicate was created.
- Presidency University had two comma-separated website values in the UGC snapshot and is represented with a missing website until one official URL is verified.
- Malformed `https://.` values were converted to missing website fields.

This report does not claim that the directory is complete beyond the retrieved UGC category snapshots.

## 5. Files Created and Modified

Created:

- `tasks/TASK-14.6-COMPLETE-UGC-UNIVERSITY-DIRECTORY.md`
- `tasks/TASK-14.6-UGC-UNIVERSITY-DIRECTORY-REPORT.md`
- `reports/TASK-14.6-directory-desktop-1440.png`
- `reports/TASK-14.6-directory-mobile-375.png`

Modified:

- `lib/universities.ts`
- `app/universities/university-directory.tsx`
- `tests/universities.test.ts`
- `tests/university-templates.test.ts`
- `docs/09-UNIVERSITY-DIRECTORY.md`
- `PROJECT_STATUS.md`

## 6. Screenshots

- Desktop 1440 px: `reports/TASK-14.6-directory-desktop-1440.png`
- Mobile 375 px: `reports/TASK-14.6-directory-mobile-375.png`

## 7. Automated Test Results

| Check | Result |
|---|---|
| `npm test` | 92 passed, 0 failed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed, 0 errors and 2 existing `<img>` warnings |
| `npm run build` | Passed; `/universities` rendered successfully |
| `git diff --check` | Passed |
| Desktop/mobile Playwright captures | Captured successfully |

## 8. Template Compatibility

The 10 preserved priority universities keep their existing UH-designed university-specific template associations:

- EWU
- BRACU
- NSU
- AIUB
- IUB
- UIU
- DU
- BUP
- JU
- JNU

No other institution receives an automatically generated specialized template or logo. All such institutions use compatible Universal templates, with UH-designed status shown clearly.

## 9. Outstanding Issues

- UGC website values that were missing or invalid remain missing.
- Location fields are not populated until separately verified.
- Acronym and alias metadata can be expanded incrementally without changing stable university IDs.
- Official university template guidelines and logos remain unverified.
- Live Supabase and production deployment are outside this task.
