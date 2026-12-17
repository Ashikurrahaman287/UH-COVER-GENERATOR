import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/admin/session";
import { buildStudentDirectory } from "@/lib/admin/directory";
import { createSupabaseAuthServerClient } from "@/lib/supabase/auth";

export default async function AdminDashboardPage({ searchParams }: { searchParams: Promise<{ view?: string; page?: string; q?: string }> }) {
  let supabase;
  try { supabase = await createSupabaseAuthServerClient(); }
  catch { redirect("/ashik-loves-jannat/?config=missing"); }

  const session = await requireAdminSession(supabase);
  if (!session) redirect("/ashik-loves-jannat/");
  const email = session.email;

  const params = await searchParams;
  const view = params.view === "directory" ? "directory" : "submissions";
  const pageNumber = Math.max(1, Number(params.page ?? "1") || 1);
  const pageSize = 20;
  const from = (pageNumber - 1) * pageSize;

  let submissions: Array<Record<string, unknown>> = [];
  let total = 0;
  let databaseError = "";
  const query = supabase.from("cover_submissions").select("*", { count: "exact" }).order("created_at", { ascending: false }).range(from, from + pageSize - 1);
  if (params.q?.trim()) {
    const q = params.q.trim();
    // Use OR for the key text fields supported by PostgREST.
    query.or(`student_name.ilike.%${q}%,student_id.ilike.%${q}%,assignment_title.ilike.%${q}%,department.ilike.%${q}%,course_code.ilike.%${q}%`);
  }
  const { data, count, error: submissionsError } = await query;
  if (submissionsError) databaseError = "Submission records are unavailable.";
  else { submissions = (data ?? []) as Array<Record<string, unknown>>; total = count ?? 0; }

  let directoryRows: ReturnType<typeof buildStudentDirectory> = [];
  if (view === "directory") {
    const { data: allSubmissions, error: allSubmissionsError } = await supabase
      .from("cover_submissions")
      .select("id,student_name,student_id,university_name_snapshot,department,created_at,submission_type")
      .order("created_at", { ascending: false })
      .range(0, 4999);
    const { data: allMembers } = await supabase
      .from("cover_submission_members")
      .select("submission_id,member_name,member_student_id")
      .range(0, 49999);
    if (!allSubmissionsError) {
      directoryRows = buildStudentDirectory((allSubmissions ?? []) as Parameters<typeof buildStudentDirectory>[0], (allMembers ?? []) as Parameters<typeof buildStudentDirectory>[1]);
    } else {
      databaseError = "Student directory records are unavailable.";
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <main className="min-h-screen bg-[#f4f8fc] text-[#172b45]">
      <header className="border-b border-[#dbe6f2] bg-white px-4 py-4 sm:px-8"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0756a5]">Undergraduate Hub Admin</p><h1 className="mt-1 text-xl font-bold">Dashboard</h1></div><div className="text-right"><p className="text-xs text-[#64748b]">{email}</p><form action="/api/admin/auth/logout" method="post"><button className="mt-1 text-sm font-semibold text-[#0756a5]" type="submit">Logout</button></form></div></div></header>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-8 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-auto rounded-lg border border-[#dbe6f2] bg-white p-2 lg:block lg:p-3" aria-label="Admin navigation"><Link href="?view=submissions" className="block rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#edf5fc]">Submissions</Link><Link href="?view=directory" className="block rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#edf5fc]">Members / Students</Link></nav>
        <section>
          <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-lg border border-[#dbe6f2] bg-white p-4"><p className="text-xs font-bold uppercase text-[#64748b]">Total submissions</p><p className="mt-2 text-2xl font-bold">{total}</p></div><div className="rounded-lg border border-[#dbe6f2] bg-white p-4"><p className="text-xs font-bold uppercase text-[#64748b]">View</p><p className="mt-2 text-lg font-bold capitalize">{view}</p></div></div>
          {databaseError ? <p role="alert" className="mt-4 rounded-md bg-[#fff1f2] p-3 text-sm text-[#dc2626]">{databaseError}</p> : null}
          {view === "submissions" ? (
            <div className="mt-5 rounded-lg border border-[#dbe6f2] bg-white p-4"><form className="flex gap-2"><input name="view" value="submissions" type="hidden"/><input name="q" defaultValue={params.q ?? ""} placeholder="Search name, ID, department, title or course" className="min-h-11 w-full rounded-md border border-[#dbe3ee] px-3 text-sm"/><button className="min-h-11 rounded-md bg-[#0756a5] px-4 text-sm font-semibold text-white">Search</button></form><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[900px] text-left text-sm"><thead className="border-b"><tr><th className="p-3">Student</th><th>ID</th><th>University</th><th>Department</th><th>Title</th><th>Type</th><th>Details</th></tr></thead><tbody>{submissions.map((row) => <tr key={String(row.id)} className="border-b"><td className="p-3 font-semibold">{String(row.student_name ?? "")}</td><td>{String(row.student_id ?? "")}</td><td>{String(row.university_name_snapshot ?? "Universal")}</td><td>{String(row.department ?? "")}</td><td>{String(row.assignment_title ?? "")}</td><td>{String(row.submission_type ?? "")}</td><td><Link className="font-semibold text-[#0756a5]" href={`/ashik-loves-jannat/dashboard/submissions/${String(row.id)}`}>Open</Link></td></tr>)}</tbody></table>{submissions.length === 0 ? <p className="p-8 text-center text-sm text-[#64748b]">No submissions found.</p> : null}</div><p className="mt-3 text-xs text-[#64748b]">Page {pageNumber} of {totalPages}</p></div>
          ) : (
            <div className="mt-5 rounded-lg border border-[#dbe6f2] bg-white p-4"><h2 className="text-lg font-semibold">Members / Students</h2><p className="mt-1 text-xs text-[#64748b]">Directory derived from submissions; students do not have accounts.</p><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="border-b"><tr><th className="p-3">Name</th><th>ID</th><th>University</th><th>Department</th><th>Submissions</th><th>Recent</th></tr></thead><tbody>{directoryRows.map((row) => <tr key={row.key} className="border-b"><td className="p-3">{row.name}{row.inconsistentNames ? <span className="block text-xs text-[#d97706]">Name variants: {row.nameVariants.join("; ")}</span> : null}</td><td>{row.studentId}{row.inconsistentIdentifiers ? <span className="block text-xs text-[#d97706]">Possible identifier ambiguity: {row.associatedIdentifiers.join("; ")}</span> : null}</td><td>{row.university}</td><td>{row.department}</td><td>{row.submissionCount}</td><td>{row.recentSubmission}</td></tr>)}</tbody></table>{directoryRows.length === 0 ? <p className="p-8 text-center text-sm text-[#64748b]">No student records found.</p> : null}</div></div>
          )}
        </section>
      </div>
    </main>
  );
}
