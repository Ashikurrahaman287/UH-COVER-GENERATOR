import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/admin/session";
import { buildStudentDirectory } from "@/lib/admin/directory";
import { activeFilterCount, buildSubmissionSearchOr, parseSubmissionQuery } from "@/lib/admin/submissions-query";
import { createSupabaseAuthServerClient } from "@/lib/supabase/auth";

export default async function AdminDashboardPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  let supabase;
  try { supabase = await createSupabaseAuthServerClient(); }
  catch { redirect("/ashik-loves-jannat/?config=missing"); }

  const session = await requireAdminSession(supabase);
  if (!session) redirect("/ashik-loves-jannat/");
  const email = session.email;
  const rawParams = await searchParams;
  const params = parseSubmissionQuery(rawParams);

  let databaseError = "";
  const [{ data: categories, error: categoriesError }, { data: universities, error: universitiesError }] = await Promise.all([
    supabase.from("document_categories").select("id,name").order("sort_order", { ascending: true }),
    supabase.from("universities").select("id,name").order("sort_order", { ascending: true }),
  ]);
  if (categoriesError || universitiesError) databaseError = "Filter reference records are unavailable.";

  let submissions: Array<Record<string, unknown>> = [];
  let total = 0;
  if (params.view === "submissions") {
    const rangeFrom = (params.page - 1) * params.pageSize;
    let query = supabase
      .from("cover_submissions")
      .select("*,document_categories(name),cover_templates(template_key,name)", { count: "exact" })
      .order(params.sort, { ascending: params.direction === "asc" });
    query = query.order("id", { ascending: true });
    if (params.q) {
      const search = buildSubmissionSearchOr(params.q);
      if (search) query = query.or(search);
    }
    if (params.university) {
      if (params.university === "__universal__") query = query.is("university_id", null);
      else query = query.eq("university_name_snapshot", params.university);
    }
    if (params.category) query = query.eq("document_category_id", params.category);
    if (params.submissionType) query = query.eq("submission_type", params.submissionType);
    if (params.fromDate) query = query.gte("created_at", `${params.fromDate}T00:00:00Z`);
    if (params.toDate) query = query.lte("created_at", `${params.toDate}T23:59:59.999Z`);

    const { data, count, error } = await query.range(rangeFrom, rangeFrom + params.pageSize - 1);
    if (error) databaseError = "Submission records are unavailable.";
    else {
      submissions = (data ?? []) as Array<Record<string, unknown>>;
      total = count ?? 0;
    }
  }

  let directoryRows: ReturnType<typeof buildStudentDirectory> = [];
  if (params.view === "directory") {
    const allSubmissions: Array<Record<string, unknown>> = [];
    const pageSize = 1000;
    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await supabase
        .from("cover_submissions")
        .select("id,student_name,student_id,university_name_snapshot,department,created_at,submission_type")
        .order("created_at", { ascending: false })
        .range(offset, offset + pageSize - 1);
      if (error) { databaseError = "Student directory records are unavailable."; break; }
      allSubmissions.push(...(data ?? []));
      if (!data || data.length < pageSize) break;
    }

    const allMembers: Array<Record<string, unknown>> = [];
    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await supabase
        .from("cover_submission_members")
        .select("submission_id,member_name,member_student_id")
        .range(offset, offset + pageSize - 1);
      if (error) { databaseError = "Student directory records are unavailable."; break; }
      allMembers.push(...(data ?? []));
      if (!data || data.length < pageSize) break;
    }

    directoryRows = buildStudentDirectory(allSubmissions as Parameters<typeof buildStudentDirectory>[0], allMembers as Parameters<typeof buildStudentDirectory>[1]);
    if (params.q) {
      const needle = params.q.toLowerCase();
      directoryRows = directoryRows.filter((row) => row.name.toLowerCase().includes(needle) || row.studentId.toLowerCase().includes(needle));
    }
    if (params.university) directoryRows = directoryRows.filter((row) => params.university === "__universal__" ? row.university.toLowerCase() === "universal" : row.university === params.university);
  }

  let directoryTotal = 0;
  if (params.view === "directory") {
    directoryTotal = directoryRows.length;
    const directoryFrom = (params.page - 1) * params.pageSize;
    directoryRows = directoryRows.slice(directoryFrom, directoryFrom + params.pageSize);
  }

  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
  const categoryOptions = (categories ?? []) as Array<{ id: string; name: string }>;
  const universityOptions = (universities ?? []) as Array<{ id: string; name: string }>;
  const relationName = (value: unknown) => {
    if (Array.isArray(value)) return value.length ? String((value[0] as { name?: string }).name ?? "") : "";
    if (value && typeof value === "object") return String((value as { name?: string }).name ?? "");
    return "";
  };
  const dashboardUrl = (overrides: Partial<Record<string, string | number>>) => {
    const search = new URLSearchParams();
    const set = (key: string, value: string | number | undefined) => { if (value !== undefined && String(value) !== "") search.set(key, String(value)); };
    set("view", params.view);
    set("q", params.q);
    set("university", params.university);
    set("category", params.category);
    set("type", params.submissionType);
    set("from", params.fromDate);
    set("to", params.toDate);
    set("sort", params.sort);
    set("direction", params.direction);
    set("page", params.page);
    set("pageSize", params.pageSize);
    for (const [key, value] of Object.entries(overrides)) {
      if (value === "" || value === undefined) search.delete(key);
      else search.set(key, String(value));
    }
    return `?${search.toString()}`;
  };

  return (
    <main className="min-h-screen bg-[#f4f8fc] text-[#172b45]">
      <header className="border-b border-[#dbe6f2] bg-white px-4 py-4 sm:px-8"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0756a5]">Undergraduate Hub Admin</p><h1 className="mt-1 text-xl font-bold">Dashboard</h1></div><div className="text-right"><p className="text-xs text-[#64748b]">{email}</p><form action="/api/admin/auth/logout" method="post"><button className="mt-1 text-sm font-semibold text-[#0756a5]" type="submit">Logout</button></form></div></div></header>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-8 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-auto rounded-lg border border-[#dbe6f2] bg-white p-2 lg:block lg:p-3" aria-label="Admin navigation"><Link href={dashboardUrl({ view: "submissions", page: 1 })} className="block rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#edf5fc]">Submissions</Link><Link href={dashboardUrl({ view: "directory", page: 1 })} className="block rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#edf5fc]">Members / Students</Link></nav>
        <section>
          <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-lg border border-[#dbe6f2] bg-white p-4"><p className="text-xs font-bold uppercase text-[#64748b]">{params.view === "directory" ? "Directory rows" : "Total submissions"}</p><p className="mt-2 text-2xl font-bold">{params.view === "directory" ? directoryTotal : total}</p></div><div className="rounded-lg border border-[#dbe6f2] bg-white p-4"><p className="text-xs font-bold uppercase text-[#64748b]">View</p><p className="mt-2 text-lg font-bold capitalize">{params.view}</p></div><div className="rounded-lg border border-[#dbe6f2] bg-white p-4"><p className="text-xs font-bold uppercase text-[#64748b]">Active filters</p><p className="mt-2 text-2xl font-bold">{activeFilterCount(params)}</p></div></div>
          {databaseError ? <p role="alert" className="mt-4 rounded-md bg-[#fff1f2] p-3 text-sm text-[#dc2626]">{databaseError}</p> : null}
          {params.view === "submissions" ? (
            <div className="mt-5 rounded-lg border border-[#dbe6f2] bg-white p-4">
              <form className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <input name="view" value="submissions" type="hidden"/><input name="q" defaultValue={params.q} placeholder="Reference, name, ID, title or course" className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm" />
                <select name="university" defaultValue={params.university} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm"><option value="">All universities</option><option value="__universal__">Universal</option>{universityOptions.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select>
                <select name="category" defaultValue={params.category} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm"><option value="">All categories</option>{categoryOptions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
                <select name="type" defaultValue={params.submissionType} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm"><option value="">All submission types</option><option value="individual">Individual</option><option value="group">Group</option></select>
                <input name="from" type="date" defaultValue={params.fromDate} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm"/><input name="to" type="date" defaultValue={params.toDate} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm" />
                <select name="sort" defaultValue={params.sort} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm"><option value="created_at">Created</option><option value="submission_date">Submission date</option><option value="student_name">Student name</option><option value="university_name_snapshot">University</option><option value="assignment_title">Title</option></select>
                <select name="direction" defaultValue={params.direction} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm"><option value="desc">Descending</option><option value="asc">Ascending</option></select>
                <input name="pageSize" value={params.pageSize} type="hidden"/><div className="flex gap-2 xl:col-span-4"><button className="min-h-11 rounded-md bg-[#0756a5] px-4 text-sm font-semibold text-white">Apply filters</button><Link href={dashboardUrl({ view: "submissions", q: "", university: "", category: "", type: "", from: "", to: "", page: 1 })} className="inline-flex min-h-11 items-center rounded-md border border-[#dbe3ee] px-4 text-sm font-semibold text-[#0756a5]">Clear filters</Link></div>
              </form>
              <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[1050px] text-left text-sm"><thead className="border-b"><tr><th className="p-3">Reference</th><th>University</th><th>Student / representative</th><th>ID</th><th>Category</th><th>Course</th><th>Template</th><th>Date</th><th>Type</th><th>Details</th></tr></thead><tbody>{submissions.map((row) => { const categoryName = relationName(row.document_categories); const template = relationName(row.cover_templates); return <tr key={String(row.id)} className="border-b"><td className="max-w-28 truncate p-3 font-mono text-xs">{String(row.id)}</td><td>{String(row.university_name_snapshot ?? (row.university_id ? "University" : "Universal"))}</td><td>{String(row.student_name ?? "")}</td><td>{String(row.student_id ?? "")}</td><td>{categoryName || ""}</td><td>{String(row.course_code ? `${row.course_code} · ${String(row.course_title ?? "")}` : String(row.course_title ?? ""))}</td><td>{template}</td><td>{String(row.submission_date ?? row.created_at ?? "")}</td><td>{String(row.submission_type ?? "")}</td><td><Link className="font-semibold text-[#0756a5]" href={`/ashik-loves-jannat/dashboard/submissions/${String(row.id)}`}>Open</Link></td></tr>; })}</tbody></table>{submissions.length === 0 ? <p className="p-8 text-center text-sm text-[#64748b]">No submissions match the active filters.</p> : null}</div>
              <div className="mt-3 flex items-center justify-between gap-3 text-xs text-[#64748b]"><p>{total} total · Page {params.page} of {totalPages}</p><div className="flex gap-2"><Link aria-disabled={params.page <= 1} className={`rounded-md border px-3 py-2 ${params.page <= 1 ? "pointer-events-none opacity-40" : ""}`} href={dashboardUrl({ page: Math.max(1, params.page - 1) })}>Previous</Link><Link aria-disabled={params.page >= totalPages} className={`rounded-md border px-3 py-2 ${params.page >= totalPages ? "pointer-events-none opacity-40" : ""}`} href={dashboardUrl({ page: Math.min(totalPages, params.page + 1) })}>Next</Link></div></div>
            </div>
          ) : (
            <div className="mt-5 rounded-lg border border-[#dbe6f2] bg-white p-4"><h2 className="text-lg font-semibold">Members / Students</h2><p className="mt-1 text-xs text-[#64748b]">Directory derived from submissions; students do not have accounts.</p><form className="mt-4 flex flex-wrap gap-2"><input name="view" value="directory" type="hidden"/><input name="q" defaultValue={params.q} placeholder="Search name or student ID" className="min-h-11 min-w-64 rounded-md border border-[#dbe3ee] px-3 text-sm"/><select name="university" defaultValue={params.university} className="min-h-11 rounded-md border border-[#dbe3ee] px-3 text-sm"><option value="">All universities</option><option value="__universal__">Universal</option>{universityOptions.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select><button className="min-h-11 rounded-md bg-[#0756a5] px-4 text-sm font-semibold text-white">Apply</button><Link href={dashboardUrl({ view: "directory", q: "", university: "", page: 1 })} className="inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-semibold text-[#0756a5]">Clear</Link></form><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="border-b"><tr><th className="p-3">Name</th><th>ID</th><th>University</th><th>Department</th><th>Submissions</th><th>Recent</th></tr></thead><tbody>{directoryRows.map((row) => <tr key={row.key} className="border-b"><td className="p-3">{row.name}{row.inconsistentNames ? <span className="block text-xs text-[#d97706]">Name variants: {row.nameVariants.join("; ")}</span> : null}</td><td>{row.studentId}{row.inconsistentIdentifiers ? <span className="block text-xs text-[#d97706]">Possible identifier ambiguity: {row.associatedIdentifiers.join("; ")}</span> : null}</td><td>{row.university}</td><td>{row.department}</td><td>{row.submissionCount}</td><td>{row.recentSubmission}</td></tr>)}</tbody></table>{directoryRows.length === 0 ? <p className="p-8 text-center text-sm text-[#64748b]">No directory records found.</p> : null}</div><div className="mt-3 flex items-center justify-between text-xs text-[#64748b]"><p>{directoryTotal} rows · Page {params.page} of {Math.max(1, Math.ceil(directoryTotal / params.pageSize))}</p><div className="flex gap-2"><Link href={dashboardUrl({ page: Math.max(1, params.page - 1) })}>Previous</Link><Link href={dashboardUrl({ page: Math.min(Math.max(1, Math.ceil(directoryTotal / params.pageSize)), params.page + 1) })}>Next</Link></div></div></div>
          )}
        </section>
      </div>
    </main>
  );
}
