create policy "authorized_admins_read_submissions"
on public.cover_submissions
for select to authenticated
using (btrim(lower(coalesce(auth.jwt()->>'email', ''))) in (
  'jannat@undergraduatehub.com',
  'ashik@undergraduatehub.com',
  'nishuthetomlover@gmail.com'
));

create policy "authorized_admins_read_submission_members"
on public.cover_submission_members
for select to authenticated
using (
  btrim(lower(coalesce(auth.jwt()->>'email', ''))) in (
    'jannat@undergraduatehub.com',
    'ashik@undergraduatehub.com',
    'nishuthetomlover@gmail.com'
  )
  and exists (
    select 1 from public.cover_submissions s
    where s.id = cover_submission_members.submission_id
  )
);

create policy "authorized_admins_read_reference_universities"
on public.universities for select to authenticated
using (btrim(lower(coalesce(auth.jwt()->>'email', ''))) in (
  'jannat@undergraduatehub.com', 'ashik@undergraduatehub.com', 'nishuthetomlover@gmail.com'
));

create policy "authorized_admins_read_reference_categories"
on public.document_categories for select to authenticated
using (btrim(lower(coalesce(auth.jwt()->>'email', ''))) in (
  'jannat@undergraduatehub.com', 'ashik@undergraduatehub.com', 'nishuthetomlover@gmail.com'
));

create policy "authorized_admins_read_reference_templates"
on public.cover_templates for select to authenticated
using (btrim(lower(coalesce(auth.jwt()->>'email', ''))) in (
  'jannat@undergraduatehub.com', 'ashik@undergraduatehub.com', 'nishuthetomlover@gmail.com'
));
