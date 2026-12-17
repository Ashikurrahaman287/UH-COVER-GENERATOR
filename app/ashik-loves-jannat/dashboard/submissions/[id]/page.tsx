import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthorizedAdminEmail, normalizeAdminEmail } from "@/lib/admin/allowlist";
import { createSupabaseAuthServerClient } from "@/lib/supabase/auth";

export default async function SubmissionDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  let supabase;
  try { supabase = await createSupabaseAuthServerClient(); }
  catch { redirect("/ashik-loves-jannat/?config=missing"); }
  const { data: { user } } = await supabase.auth.getUser();
  const email = normalizeAdminEmail(user?.email ?? "");
  if (!user || !isAuthorizedAdminEmail(email)) redirect("/ashik-loves-jannat/");

  const { id } = await params;
  const { data: submission, error } = await supabase.from("cover_submissions").select("*").eq("id", id).maybeSingle();
  if (error || !submission) return <main className="min-h-screen bg-[#f4f8fc] p-6"><div className="mx-auto max-w-3xl rounded-lg bg-white p-6">Submission unavailable.</div></main>;
  const { data: members } = submission.submission_type === "group"
    ? await supabase.from("cover_submission_members").select("*").eq("submission_id", id).order("sort_order")
    : { data: [] };

  const field = (label: string, value: unknown) => value === null || value === undefined || value === "" ? null : (
    <div><p className="text-xs font-bold uppercase text-[#64748b]">{label}</p><p className="mt-1 break-words">{String(value)}</p></div>
  );

  return (
    <main className="min-h-screen bg-[#f4f8fc] p-4 sm:p-8">
      <div className="mx-auto max-w-3xl"><Link href="/ashik-loves-jannat/dashboard/" className="text-sm font-semibold text-[#0756a5]">← Dashboard</Link><section className="mt-4 rounded-lg border border-[#dbe6f2] bg-white p-5 sm:p-8"><p className="text-xs font-bold uppercase text-[#0756a5]">Submission details</p><h1 className="mt-2 break-all text-xl font-bold">{String(submission.id)}</h1><div className="mt-6 grid gap-5 sm:grid-cols-2">{field("University", submission.university_name_snapshot ?? "Universal")}{field("Acronym", submission.university_acronym_snapshot)}{field("Department", submission.department)}{field("Category", submission.category)}{field("Title", submission.assignment_title)}{field("Course", submission.course_title)}{field("Course code", submission.course_code)}{field("Semester", submission.semester)}{field("Section", submission.section)}{field("Student", submission.student_name)}{field("Student ID", submission.student_id)}{field("Instructor", submission.instructor_name)}{field("Designation", submission.instructor_designation)}{field("Submission date", submission.submission_date)}{field("Additional information", submission.additional_information)}</div>{submission.submission_type === "group" ? <section className="mt-8 border-t pt-5"><h2 className="font-bold">Group members ({members?.length ?? 0})</h2><div className="mt-3 space-y-3">{members?.map((member) => <div key={String(member.id)} className="rounded-md border p-3 text-sm"><p className="font-semibold">{String(member.member_name)}{member.is_representative ? " · Representative" : ""}</p><p>ID: {String(member.member_student_id)}</p></div>)}</div></section> : null}</section></div>
    </main>
  );
}
