-- Follow-up to 202612170003_task14_privacy_consent.sql.
-- Apply only to an explicitly selected non-production project after Task 11/12/003.

drop function if exists public.submit_cover_submission(jsonb, uuid, text);

create or replace function public.submit_cover_submission(
  p_payload jsonb,
  p_idempotency_key uuid,
  p_payload_hash text,
  p_consent boolean,
  p_privacy_policy_version text
)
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
  if p_consent is distinct from true then
    raise exception 'CONSENT_REQUIRED' using errcode = 'P0001';
  end if;

  if p_privacy_policy_version is distinct from '2026-12-17-v1' then
    raise exception 'UNSUPPORTED_PRIVACY_POLICY_VERSION' using errcode = 'P0001';
  end if;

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
    idempotency_key, payload_hash, privacy_policy_version, consent_at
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
    p_payload_hash,
    p_privacy_policy_version,
    now()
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

revoke all on function public.submit_cover_submission(jsonb, uuid, text, boolean, text) from public;
revoke execute on function public.submit_cover_submission(jsonb, uuid, text, boolean, text) from anon, authenticated;
grant execute on function public.submit_cover_submission(jsonb, uuid, text, boolean, text) to service_role;
