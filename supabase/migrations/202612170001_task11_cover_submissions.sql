create extension if not exists pgcrypto;

create table if not exists public.universities (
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

create table if not exists public.document_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.cover_templates (
  id uuid primary key default gen_random_uuid(),
  template_key text not null unique,
  name text not null,
  description text,
  category text not null,
  university_id uuid references public.universities(id),
  preview_image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cover_submissions (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references public.universities(id),
  university_name_snapshot text,
  university_acronym_snapshot text,
  department text not null,
  document_category_id uuid not null references public.document_categories(id),
  template_id uuid not null references public.cover_templates(id),
  template_name_snapshot text not null,
  submission_type text not null check (submission_type in ('individual', 'group')),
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
  payload_hash text,
  created_at timestamptz not null default now()
);

create table if not exists public.cover_submission_members (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.cover_submissions(id) on delete cascade,
  member_name text not null,
  member_student_id text not null,
  is_representative boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.cover_submissions enable row level security;
alter table public.cover_submission_members enable row level security;
alter table public.universities enable row level security;
alter table public.document_categories enable row level security;
alter table public.cover_templates enable row level security;

insert into public.document_categories (name, slug, description, sort_order)
values
 ('Assignment', 'assignment', 'Academic assignment', 1),
 ('Lab Report', 'lab-report', 'Laboratory report', 2),
 ('Term Paper', 'term-paper', 'Term paper', 3),
 ('Research Paper', 'research-paper', 'Research paper', 4),
 ('Project Report', 'project-report', 'Project report', 5),
 ('Presentation', 'presentation', 'Presentation', 6),
 ('Case Study', 'case-study', 'Case study', 7),
 ('Other', 'other', 'Other academic work', 8)
on conflict (slug) do update set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order;

insert into public.universities (id, name, short_name, slug, is_active, sort_order)
values
 (md5('uh-university:ewu')::uuid, 'East West University', 'EWU', 'ewu', true, 1),
 (md5('uh-university:bracu')::uuid, 'BRAC University', 'BRACU', 'bracu', true, 2),
 (md5('uh-university:nsu')::uuid, 'North South University', 'NSU', 'nsu', true, 3),
 (md5('uh-university:aiub')::uuid, 'American International University-Bangladesh', 'AIUB', 'aiub', true, 4),
 (md5('uh-university:iub')::uuid, 'Independent University, Bangladesh', 'IUB', 'iub', true, 5),
 (md5('uh-university:uiu')::uuid, 'United International University', 'UIU', 'uiu', true, 6),
 (md5('uh-university:du')::uuid, 'University of Dhaka', 'DU', 'du', true, 7),
 (md5('uh-university:bup')::uuid, 'Bangladesh University of Professionals', 'BUP', 'bup', true, 8),
 (md5('uh-university:ju')::uuid, 'Jahangirnagar University', 'JU', 'ju', true, 9),
 (md5('uh-university:jnu')::uuid, 'Jagannath University', 'JNU', 'jnu', true, 10)
on conflict (slug) do update set name = excluded.name, short_name = excluded.short_name, is_active = excluded.is_active, sort_order = excluded.sort_order;

insert into public.cover_templates (template_key, name, category, is_active, sort_order)
values
 ('uh-classic', 'UH Classic', 'classic', true, 1),
 ('uh-modern', 'UH Modern', 'modern', true, 2),
 ('uh-professional', 'UH Professional', 'professional', true, 3),
 ('uh-technical', 'UH Technical', 'technical', true, 4),
 ('uh-research', 'UH Research', 'research', true, 5),
 ('uh-group', 'UH Group', 'group', true, 6),
 ('uh-academic-formal', 'UH Academic Formal', 'formal', true, 7),
 ('uh-editorial', 'UH Editorial', 'editorial', true, 8),
 ('uh-grid', 'UH Grid', 'grid', true, 9),
 ('ewu-university', 'East West University Cover', 'university', true, 10),
 ('bracu-university', 'BRAC University Cover', 'university', true, 11),
 ('nsu-university', 'North South University Cover', 'university', true, 12),
 ('aiub-university', 'AIUB University Cover', 'university', true, 13),
 ('iub-university', 'IUB University Cover', 'university', true, 14),
 ('uiu-university', 'UIU University Cover', 'university', true, 15),
 ('du-university', 'DU University Cover', 'university', true, 16),
 ('bup-university', 'BUP University Cover', 'university', true, 17),
 ('ju-university', 'JU University Cover', 'university', true, 18),
 ('jnu-university', 'JNU University Cover', 'university', true, 19)
on conflict (template_key) do update set name = excluded.name, category = excluded.category, is_active = excluded.is_active, sort_order = excluded.sort_order;

create or replace function public.submit_cover_submission(p_payload jsonb, p_idempotency_key uuid, p_payload_hash text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_existing_id uuid;
  v_existing_hash text;
  v_submission_id uuid;
  v_university_id uuid;
  v_category_id uuid;
  v_template_id uuid;
  v_template_name text;
  v_university_key text;
  v_category_slug text;
  v_template_key text;
  v_member jsonb;
  v_index integer := 0;
begin
  if p_idempotency_key is not null then
    select id, payload_hash into v_existing_id, v_existing_hash
    from public.cover_submissions
    where idempotency_key = p_idempotency_key;

    if v_existing_id is not null then
      if v_existing_hash is distinct from p_payload_hash then
        raise exception 'IDEMPOTENCY_KEY_CONFLICT' using errcode = 'P0001';
      end if;
      return v_existing_id;
    end if;
  end if;

  v_university_key := p_payload->>'universityId';
  if v_university_key not in ('universal', 'other') then
    select id into v_university_id from public.universities where slug = v_university_key;
  end if;

  v_category_slug := lower(replace(p_payload->>'category', ' ', '-'));
  select id into v_category_id from public.document_categories where slug = v_category_slug;
  if v_category_id is null then
    raise exception 'INVALID_CATEGORY';
  end if;

  v_template_key := p_payload->>'templateId';
  select id, name into v_template_id, v_template_name
  from public.cover_templates where template_key = v_template_key and is_active = true;
  if v_template_id is null then
    raise exception 'INVALID_TEMPLATE';
  end if;

  insert into public.cover_submissions (
    university_id, university_name_snapshot, university_acronym_snapshot, department,
    document_category_id, template_id, template_name_snapshot, submission_type,
    assignment_title, course_title, course_code, semester, section, student_name, student_id,
    instructor_name, instructor_designation, submission_date, additional_information,
    idempotency_key, payload_hash
  ) values (
    v_university_id,
    nullif(p_payload->>'universityName', ''),
    nullif(p_payload->>'universityAcronym', ''),
    p_payload->>'department',
    v_category_id,
    v_template_id,
    v_template_name,
    case when (p_payload->>'groupSubmission')::boolean then 'group' else 'individual' end,
    p_payload->>'coverTitle',
    p_payload->>'courseTitle',
    nullif(p_payload->>'courseCode', ''),
    nullif(p_payload->>'semester', ''),
    nullif(p_payload->>'section', ''),
    p_payload->>'studentName',
    p_payload->>'studentId',
    p_payload->>'instructorName',
    nullif(p_payload->>'instructorDesignation', ''),
    nullif(p_payload->>'submissionDate', '')::date,
    nullif(p_payload->>'additionalInformation', ''),
    p_idempotency_key,
    p_payload_hash
  ) returning id into v_submission_id;

  if (p_payload->>'groupSubmission')::boolean then
    for v_member in select value from jsonb_array_elements(coalesce(p_payload->'groupMembers', '[]'::jsonb))
    loop
      insert into public.cover_submission_members (
        submission_id, member_name, member_student_id, is_representative, sort_order
      ) values (
        v_submission_id,
        v_member->>'name',
        v_member->>'studentId',
        coalesce((v_member->>'representative')::boolean, false),
        v_index
      );
      v_index := v_index + 1;
    end loop;
  end if;

  return v_submission_id;
end;
$$;

revoke all on function public.submit_cover_submission(jsonb, uuid, text) from public;
grant execute on function public.submit_cover_submission(jsonb, uuid, text) to service_role;
