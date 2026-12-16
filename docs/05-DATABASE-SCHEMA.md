# UH Cover Studio — Database Schema

**Organization:** Undergraduate Hub  
**Product:** UH Cover Studio  
**Document:** Database Schema  
**Version:** 1.0  
**Database:** Supabase PostgreSQL  
**Status:** Proposed — implementation pending

---

## 1. Purpose

This document defines the database architecture for UH Cover Studio.

The database will store academic cover-page information submitted by students through the application.

The schema must support:

- University information.
- Academic document categories.
- Template information.
- Student information.
- Course information.
- Instructor information.
- Individual submissions.
- Group submissions.
- Submission timestamps.
- Controlled administrative access.
- Data retention and deletion.

The schema must remain simple, secure, maintainable, and extensible.

## 2. Database Principles

Follow these principles:

1. Use PostgreSQL through Supabase.
2. Use UUID primary keys for major records.
3. Use appropriate foreign keys.
4. Use timestamps for record creation and updates where applicable.
5. Apply database constraints where practical.
6. Minimize personally identifiable information.
7. Do not collect passwords, email addresses, or phone numbers.
8. Do not create a student authentication system.
9. Do not expose submitted records through public database reads.
10. Keep database migrations version-controlled.
11. Never commit production credentials.
12. Do not modify a production database without explicit approval.

## 3. Proposed Database Structure

The initial database will use these tables:

| Table | Purpose |
|---|---|
| `universities` | University directory |
| `document_categories` | Supported academic document types |
| `cover_templates` | Available cover-page templates |
| `cover_submissions` | Submitted academic cover information |
| `cover_submission_members` | Group member information |

### Relationship Overview

```text
universities
     |
     | 1-to-many
     v
cover_submissions
     |
     | 1-to-many
     v
cover_submission_members

document_categories
     |
     | 1-to-many
     v
cover_submissions

cover_templates
     |
     | 1-to-many
     v
cover_submissions
```

A universal cover submission may have no university-specific record.

## 4. Table: universities

Stores the supported university directory.

### Proposed Columns

| Column | Type | Nullable | Description |
|---|---|---|---|
| `id` | UUID | No | Primary key |
| `name` | TEXT | No | University name |
| `short_name` | TEXT | Yes | University abbreviation |
| `slug` | TEXT | No | Unique URL-friendly identifier |
| `logo_url` | TEXT | Yes | Approved logo asset URL |
| `is_active` | BOOLEAN | No | Whether available for selection |
| `sort_order` | INTEGER | No | Display order |
| `created_at` | TIMESTAMPTZ | No | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | No | Last update timestamp |

### Initial University Priorities

- East West University (EWU)
- BRAC University (BRACU)
- North South University (NSU)

Additional universities can be added later.

### Rules

- Do not invent official university logos.
- Verify logo usage before publishing.
- Do not claim official university approval without evidence.
- Support a universal option that does not require a university record.
- Do not allow inactive universities to be selected for new submissions unless explicitly supported.

## 5. Table: document_categories

Stores supported academic document categories.

### Proposed Columns

| Column | Type | Nullable | Description |
|---|---|---|---|
| `id` | UUID | No | Primary key |
| `name` | TEXT | No | Category name |
| `slug` | TEXT | No | Unique identifier |
| `description` | TEXT | Yes | Category description |
| `is_active` | BOOLEAN | No | Availability |
| `sort_order` | INTEGER | No | Display order |
| `created_at` | TIMESTAMPTZ | No | Creation timestamp |

### Initial Categories

1. Assignment
2. Lab Report
3. Term Paper
4. Research Paper
5. Project Report
6. Presentation
7. Case Study
8. Other

The application should use the database category identifier rather than trusting arbitrary category strings from the client.

## 6. Table: cover_templates

Stores template metadata.

### Proposed Columns

| Column | Type | Nullable | Description |
|---|---|---|---|
| `id` | UUID | No | Primary key |
| `template_key` | TEXT | No | Unique template identifier |
| `name` | TEXT | No | Template name |
| `description` | TEXT | Yes | Template description |
| `category` | TEXT | No | Template classification |
| `university_id` | UUID | Yes | Related university |
| `preview_image_url` | TEXT | Yes | Template preview asset |
| `is_active` | BOOLEAN | No | Availability |
| `sort_order` | INTEGER | No | Display order |
| `created_at` | TIMESTAMPTZ | No | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | No | Last update timestamp |

### Initial Universal Templates

- UH Classic
- UH Modern
- UH Professional
- UH Technical
- UH Research
- UH Group

### University-Specific Templates

University-specific templates may reference a university.

Universal templates should have `university_id` set to NULL.

### Important Rule

Template metadata must not become the only source of truth for template rendering.

The actual rendering components and configuration should remain version-controlled in the application.

The database stores metadata, not executable template code.

## 7. Table: cover_submissions

This is the primary academic submission table.

It stores the information provided by a student when generating or downloading a cover page.

### Proposed Columns

| Column | Type | Nullable | Description |
|---|---|---|---|
| `id` | UUID | No | Primary key |
| `university_id` | UUID | Yes | Selected university |
| `university_name_snapshot` | TEXT | Yes | University name at submission time |
| `document_category_id` | UUID | No | Selected document category |
| `template_id` | UUID | No | Selected template |
| `template_name_snapshot` | TEXT | No | Template name at submission time |
| `submission_type` | TEXT | No | Individual or group |
| `assignment_title` | TEXT | No | Academic document title |
| `course_title` | TEXT | No | Course title |
| `course_code` | TEXT | Yes | Course code |
| `semester` | TEXT | Yes | Semester information |
| `section` | TEXT | Yes | Section information |
| `student_name` | TEXT | No | Student name |
| `student_id` | TEXT | No | Student ID |
| `instructor_name` | TEXT | No | Instructor name |
| `instructor_designation` | TEXT | Yes | Instructor designation |
| `submission_date` | DATE | Yes | Academic submission date |
| `additional_information` | TEXT | Yes | Optional additional information |
| `idempotency_key` | UUID | Yes | Duplicate request protection |
| `created_at` | TIMESTAMPTZ | No | Submission timestamp |

### Rules

- A universal submission may have `university_id` set to NULL.
- Preserve university and template name snapshots so historical records remain understandable if directory names change.
- Do not store passwords, email addresses, or phone numbers.
- Keep optional fields nullable.
- Validate required fields on the server.
- Limit the length of every text field.
- Do not store generated PDF or PNG files unless a separate approved requirement is introduced.
- Do not store full request payloads in logs.

### Submission Type

Allowed values:

- `individual`
- `group`

Use a database CHECK constraint.

### Idempotency

`idempotency_key` should prevent duplicate processing of the same logical submission request.

A unique constraint should be applied to non-null idempotency keys.

The server must generate or validate the key according to the approved submission workflow. Do not rely on a student-provided arbitrary value as proof of authorization.

## 8. Table: cover_submission_members

Stores additional group-member information.

### Proposed Columns

| Column | Type | Nullable | Description |
|---|---|---|---|
| `id` | UUID | No | Primary key |
| `submission_id` | UUID | No | Parent submission |
| `member_name` | TEXT | No | Group member name |
| `member_student_id` | TEXT | No | Group member student ID |
| `sort_order` | INTEGER | No | Display order |
| `created_at` | TIMESTAMPTZ | No | Creation timestamp |

### Relationships

`submission_id` references `cover_submissions.id`.

Use `ON DELETE CASCADE` so that deleting a submission also deletes its associated group-member records.

### Rules

- Individual submissions must not require group-member records.
- Group submissions may contain multiple members.
- Recommended maximum: 10 members.
- The server must validate the group-member count.
- Every member must have a name and student ID.
- Avoid storing additional personal information about group members.

## 9. Data Types and Constraints

Use appropriate PostgreSQL types.

### Identifiers

Use UUID for primary keys and foreign keys.

### Dates

Use:

- `TIMESTAMPTZ` for record timestamps.
- `DATE` for the academic submission date.

### Text

Use TEXT with explicit validation and maximum lengths.

Suggested application limits:

| Field | Suggested Maximum |
|---|---:|
| University name | 200 characters |
| Assignment title | 300 characters |
| Course title | 200 characters |
| Course code | 50 characters |
| Student name | 150 characters |
| Student ID | 100 characters |
| Instructor name | 150 characters |
| Instructor designation | 150 characters |
| Semester | 100 characters |
| Section | 50 characters |
| Additional information | 1,000 characters |
| Group member name | 150 characters |
| Group member student ID | 100 characters |

These limits should be enforced consistently in Zod and PostgreSQL where appropriate.

Do not use overly restrictive regular expressions for student IDs or names because institutions may use different formats.

## 10. Foreign Key Rules

Use the following relationships:

| Child Table | Column | Parent Table |
|---|---|---|
| `cover_submissions` | `university_id` | `universities.id` |
| `cover_submissions` | `document_category_id` | `document_categories.id` |
| `cover_submissions` | `template_id` | `cover_templates.id` |
| `cover_submission_members` | `submission_id` | `cover_submissions.id` |

Use appropriate deletion behavior.

Recommended:

- Universities: RESTRICT or an equivalent archival approach.
- Document categories: RESTRICT or an equivalent archival approach.
- Templates: RESTRICT or an equivalent archival approach.
- Submission members: CASCADE when the parent submission is deleted.

Do not delete historical reference records casually.

## 11. Indexes

Create indexes for frequently used lookup fields.

Recommended indexes:

- `universities.slug`
- `document_categories.slug`
- `cover_templates.template_key`
- `cover_templates.university_id`
- `cover_submissions.created_at`
- `cover_submissions.university_id`
- `cover_submissions.document_category_id`
- `cover_submissions.template_id`
- `cover_submission_members.submission_id`

Add a unique index or constraint to `idempotency_key` for non-null values.

Do not create indexes without a query or operational reason.

## 12. Row Level Security (RLS)

RLS must be enabled on all tables.

### Public Access Policy

Students do not have accounts.

Therefore, anonymous visitors must not receive unrestricted access to submitted academic information.

Required behavior:

- No public SELECT access to `cover_submissions`.
- No public SELECT access to `cover_submission_members`.
- No public UPDATE access to submissions.
- No public DELETE access to submissions.
- No unrestricted public INSERT policy.

### Server-Side Submission Flow

The Next.js backend should validate submissions and perform permitted database operations using a protected server-side Supabase credential.

If a privileged Supabase key is used, it must:

- Remain server-side.
- Never be imported into client-side bundles.
- Never be returned in API responses.
- Be restricted to the necessary server operations.
- Be protected through environment-variable configuration.

A privileged service credential can bypass RLS. Therefore, server-side validation and authorization controls remain essential.

### Reference Data

University, category, and template information may be publicly readable if it contains no restricted information.

Only allow public access to the fields required by the application.

Public users must not be able to modify reference data.

### Administrative Access

Administrative access must be implemented separately.

Do not create an unprotected dashboard or public endpoint for reading student submissions.

The administrator authorization mechanism must be approved before implementation.

## 13. Data Collection and Privacy

The application stores personally identifiable academic information.

Student names and student IDs must be treated as personal information.

### Required Disclosure

Before submission, clearly explain:

- Which academic details are collected.
- That the information is sent to Undergraduate Hub's Supabase database.
- Why the information is collected.
- How long the information is retained.
- How to request deletion or ask privacy questions.

The privacy notice must be visible near the Generate/Download action.

A full Privacy Policy must be available through the website.

### Data Minimization

Do not collect:

- Passwords.
- Email addresses.
- Phone numbers.
- Home addresses.
- National identification numbers.
- Unnecessary demographic information.
- Unnecessary device or location information.

Do not store information simply because it may be useful in the future.

### Retention and Deletion

A retention period must be approved and documented before production data collection begins.

Implement a deletion procedure that removes the submission and associated group-member records.

Do not retain student records indefinitely by default.

Any retention cleanup process must be tested before production use.

## 14. Migration Strategy

All schema changes must be maintained through Supabase SQL migrations.

Suggested structure:

```text
supabase/
└── migrations/
    ├── 001_create_universities.sql
    ├── 002_create_document_categories.sql
    ├── 003_create_cover_templates.sql
    ├── 004_create_cover_submissions.sql
    ├── 005_create_cover_submission_members.sql
    ├── 006_create_indexes.sql
    └── 007_enable_rls_and_policies.sql
```

The exact migration breakdown may be adjusted by the implementation agent.

### Migration Rules

1. Use version-controlled migration files.
2. Never make undocumented schema changes.
3. Test migrations in a development environment.
4. Review SQL before applying it.
5. Do not modify production infrastructure without approval.
6. Avoid destructive migrations unless explicitly approved.
7. Document rollback or recovery considerations.
8. Keep seed data separate from schema migrations where practical.

## 15. Seed Data

Initial seed data may include:

- EWU.
- BRAC University.
- North South University.
- Eight document categories.
- Six universal templates.

Seed data must be repeatable and must not create duplicate records when executed more than once.

Use stable identifiers such as unique slugs and template keys.

Do not insert fabricated official university details.

## 16. Example SQL Structure

The following is an illustrative starting point. The implementation agent must review the complete schema, constraints, foreign keys, and Supabase compatibility before creating migration files.

### Universities

```sql
create table public.universities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  short_name text,
  slug text not null unique,
  logo_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### Document Categories

```sql
create table public.document_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
```

### Cover Templates

```sql
create table public.cover_templates (
  id uuid primary key default gen_random_uuid(),
  template_key text not null unique,
  name text not null,
  description text,
  category text not null,
  university_id uuid references public.universities(id)
    on delete restrict,
  preview_image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### Cover Submissions

```sql
create table public.cover_submissions (
  id uuid primary key default gen_random_uuid(),

  university_id uuid references public.universities(id)
    on delete restrict,

  university_name_snapshot text,

  document_category_id uuid not null
    references public.document_categories(id)
    on delete restrict,

  template_id uuid not null
    references public.cover_templates(id)
    on delete restrict,

  template_name_snapshot text not null,

  submission_type text not null
    check (submission_type in ('individual', 'group')),

  assignment_title text not null,
  course_title text not null,
  course_code text,
  semester text,
  section text,

  student_name text not null,
  student_id text not null,

  instructor_name text not null,
  instructor_designation text,

  submission_date date,
  additional_information text,

  idempotency_key uuid unique,

  created_at timestamptz not null default now()
);
```

### Group Members

```sql
create table public.cover_submission_members (
  id uuid primary key default gen_random_uuid(),

  submission_id uuid not null
    references public.cover_submissions(id)
    on delete cascade,

  member_name text not null,
  member_student_id text not null,

  sort_order integer not null default 0,

  created_at timestamptz not null default now()
);
```

### Important SQL Implementation Notes

The example SQL is not a complete production migration.

Before implementation:

- Add appropriate text-length constraints.
- Add indexes.
- Enable RLS.
- Create narrowly scoped policies.
- Verify foreign-key behavior.
- Review nullable fields.
- Verify category and template consistency.
- Test group-member constraints.
- Implement safe updated-at behavior.
- Review idempotency handling.
- Test deletion behavior.

Do not apply this SQL directly to a production Supabase project.

## 17. Data Integrity Requirements

The backend and database must enforce consistent relationships.

Examples:

- A selected university must exist and be active.
- A selected template must exist and be active.
- A selected category must exist and be active.
- A university-specific template must match the selected university.
- A universal template may be used without a university-specific selection.
- An individual submission must not contain group-member records.
- A group submission must contain valid group-member information.
- A group must not exceed the configured member limit.

Some cross-table rules may require transactional server-side validation or database triggers.

Do not assume simple foreign keys enforce every business rule.

## 18. Transaction and Failure Handling

Submission creation should be handled safely.

Where a submission contains multiple related records:

1. Validate the complete submission.
2. Create the parent submission.
3. Insert associated group members.
4. Commit the complete operation.
5. Return the result only after successful completion.

Use a transaction or an appropriately designed database function so that a partially saved group submission is not left behind.

If an operation fails, roll back the related database changes.

## 19. Future Database Expansion

The following features are outside the initial MVP schema:

- Student accounts.
- Saved personal templates.
- User dashboards.
- Subscription plans.
- Payment processing.
- Marketing profiles.
- Advanced analytics.
- University administration portals.

Do not create these tables during the MVP unless a later approved task requires them.

## 20. Database Acceptance Criteria

The database implementation is complete when:

- [ ] All approved tables are created.
- [ ] Primary keys are correctly configured.
- [ ] Foreign keys are correctly configured.
- [ ] Appropriate constraints are present.
- [ ] Indexes are implemented.
- [ ] RLS is enabled on all relevant tables.
- [ ] Public users cannot read submitted student records.
- [ ] Public users cannot modify reference data.
- [ ] Server-side submission operations are protected.
- [ ] Individual submissions work.
- [ ] Group submissions work.
- [ ] Duplicate submissions are handled safely.
- [ ] Related records are saved transactionally.
- [ ] Data deletion works correctly.
- [ ] Privacy and retention requirements are documented.
- [ ] Migrations are version-controlled.
- [ ] Development tests pass.
- [ ] No production database changes were made without approval.

---

**End of Database Schema Document**
