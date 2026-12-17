import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhEditorial({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="bg-[#f7f5ef] text-[#172033]">
      <div className="grid h-full grid-cols-[38mm_1fr]">
        <aside className="bg-[#172033] px-[7mm] py-[16mm] text-white">
          {data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="mb-10 h-16 w-16 object-contain" /> : null}
          <p className="text-[8pt] font-bold uppercase tracking-[0.22em] text-[#70b7ff]">{data.academicCategory}</p>
          <div className="mt-[18mm] space-y-8 text-[9pt]"><p className="font-bold">Course</p><p>{data.courseTitle}</p>{data.courseCode ? <p>{data.courseCode}</p> : null}<p className="pt-6 font-bold">Submission</p><p>{formatCoverDate(data.submissionDate)}</p></div>
        </aside>
        <main className="flex h-full flex-col px-[14mm] py-[18mm]">
          <header><p className="text-[13pt] font-bold uppercase">{data.universityName}</p>{data.department ? <p className="mt-2 text-[9.5pt] text-slate-500">{data.department}</p> : null}</header>
          <div className="mt-[28mm]"><p className="text-[9pt] font-bold uppercase tracking-[0.18em] text-[#2d67a8]">Cover Page</p><h1 className="mt-5 max-w-[125mm] text-[27pt] font-bold leading-[1.08] break-words">{data.title}</h1></div>
          <div className="mt-auto grid grid-cols-2 gap-8 border-t border-slate-300 pt-7 text-[9.5pt]"><section><p className="font-bold uppercase text-slate-500">Submitted by</p><p className="mt-3 text-[11pt] font-bold">{data.studentName}</p><p>ID: {data.studentId}</p></section><section><p className="font-bold uppercase text-slate-500">Submitted to</p><p className="mt-3 text-[11pt] font-bold">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</section></div>
        </main>
      </div>
    </CoverPage>
  );
}
