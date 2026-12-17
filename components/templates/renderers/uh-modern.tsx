import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhModern({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="uh-modern px-[16mm] py-[14mm]">
      <div className="absolute left-0 top-0 h-[32mm] w-[8mm] bg-primary" />
      <div className="flex h-full flex-col pl-[5mm]">
        <header className="flex items-start justify-between border-b-2 border-primary pb-5">
          <div className="max-w-[135mm]"><p className="text-[16pt] font-bold leading-tight">{data.universityName}</p>{data.department ? <p className="mt-1 text-[10.5pt] text-slate-600">{data.department}</p> : null}</div>
          {data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="h-16 w-16 object-contain" /> : <div className="grid size-12 place-items-center rounded-full bg-[#edf5fc] text-[9pt] font-bold text-primary">{data.universityAcronym ?? "UH"}</div>}
        </header>

        <main className="mt-[18mm] flex-1">
          <p className="text-[9.5pt] font-bold uppercase text-primary">{data.academicCategory}</p>
          <h1 className="mt-4 max-w-[150mm] text-[24pt] font-bold leading-[1.12] break-words">{data.title}</h1>
          <div className="mt-8 grid grid-cols-[22mm_1fr] gap-x-5 gap-y-3 border-l-2 border-[#55a9f5] pl-5 text-[10.5pt]">
            <p className="font-bold text-slate-500">Course</p><p>{data.courseTitle}{data.courseCode ? ` · ${data.courseCode}` : ""}</p>
            {data.semester ? <><p className="font-bold text-slate-500">Semester</p><p>{data.semester}</p></> : null}
            {data.section ? <><p className="font-bold text-slate-500">Section</p><p>{data.section}</p></> : null}
          </div>

          <div className="mt-[14mm] grid grid-cols-2 gap-8 rounded-md bg-[#f7fafc] p-6 text-[10.5pt]">
            <section><p className="font-bold text-primary">Student</p><p className="mt-2">{data.studentName}</p><p>ID: {data.studentId}</p></section>
            <section><p className="font-bold text-primary">Instructor</p><p className="mt-2">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</section>
          </div>
        </main>

        <footer className="border-t border-border pt-4 text-[10pt]"><p className="font-bold">Submission Date</p><p className="mt-1">{formatCoverDate(data.submissionDate)}</p>{data.additionalInformation ? <p className="mt-2 text-[8.5pt] text-slate-500">{data.additionalInformation}</p> : null}</footer>
      </div>
    </CoverPage>
  );
}
