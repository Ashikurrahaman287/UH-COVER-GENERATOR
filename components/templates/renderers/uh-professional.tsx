import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhProfessional({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="uh-professional px-[15mm] py-[14mm]">
      <div className="h-full border-[1.5pt] border-[#172b45] p-[8mm]">
        <header className="flex items-center gap-5 border-b border-[#172b45] pb-5">
          {data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="h-16 w-16 object-contain" /> : null}
          <div><p className="text-[16pt] font-bold uppercase">{data.universityName}</p>{data.department ? <p className="mt-1 text-[10.5pt]">{data.department}</p> : null}</div>
        </header>

        <main className="mt-[16mm]">
          <p className="text-[9.5pt] font-bold uppercase tracking-[0.16em] text-primary">{data.academicCategory}</p>
          <h1 className="mt-4 text-[21pt] font-bold leading-[1.2] break-words">{data.title}</h1>

          <section className="mt-[12mm] border-t-4 border-primary pt-5">
            <p className="text-[9pt] font-bold uppercase text-slate-500">Course Information</p>
            <div className="mt-3 grid grid-cols-[36mm_1fr] gap-y-2 text-[10.5pt]"><p className="font-bold">Course Title</p><p>{data.courseTitle}</p>{data.courseCode ? <><p className="font-bold">Course Code</p><p>{data.courseCode}</p></> : null}{data.semester ? <><p className="font-bold">Semester</p><p>{data.semester}</p></> : null}{data.section ? <><p className="font-bold">Section</p><p>{data.section}</p></> : null}</div>
          </section>

          <section className="mt-[10mm] grid grid-cols-2 gap-[10mm]">
            <div className="border-t border-slate-400 pt-4 text-[10.5pt]"><p className="font-bold uppercase">Submitted by</p><p className="mt-3">{data.studentName}</p><p>ID: {data.studentId}</p></div>
            <div className="border-t border-slate-400 pt-4 text-[10.5pt]"><p className="font-bold uppercase">Submitted to</p><p className="mt-3">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</div>
          </section>
        </main>

        <footer className="absolute bottom-[22mm] left-[23mm] right-[23mm] border-t border-slate-300 pt-4 text-[10pt]"><div className="flex justify-between"><p><span className="font-bold">Submission Date:</span> {formatCoverDate(data.submissionDate)}</p>{data.additionalInformation ? <p className="max-w-[70mm] text-right text-[8.5pt] text-slate-600">{data.additionalInformation}</p> : null}</div></footer>
      </div>
    </CoverPage>
  );
}
