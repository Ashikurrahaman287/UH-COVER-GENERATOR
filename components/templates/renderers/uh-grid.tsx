import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhGrid({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="bg-white px-[16mm] py-[14mm]">
      <div className="h-full border-[1pt] border-[#9aa8b8]">
        <header className="flex h-[34mm] items-center justify-between border-b-[1pt] border-[#9aa8b8] px-[8mm]">
          <div>{data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="h-16 w-16 object-contain" /> : null}</div>
          <div className="text-right"><p className="text-[14pt] font-bold uppercase">{data.universityName}</p>{data.department ? <p className="mt-1 text-[9pt]">{data.department}</p> : null}</div>
        </header>
        <main className="px-[10mm] py-[12mm]">
          <p className="text-[8.5pt] font-bold uppercase tracking-[0.22em] text-[#0b7285]">{data.academicCategory}</p>
          <h1 className="mt-5 min-h-[38mm] max-w-[150mm] border-l-[3pt] border-[#0b7285] pl-6 text-[24pt] font-bold leading-[1.12] break-words">{data.title}</h1>
          <div className="mt-[12mm] grid grid-cols-2 border-y border-[#9aa8b8] text-[9.5pt]"><div className="border-r border-[#9aa8b8] px-5 py-5"><p className="font-bold uppercase text-slate-500">Course</p><p className="mt-2 font-bold">{data.courseTitle}</p>{data.courseCode ? <p>{data.courseCode}</p> : null}</div><div className="px-5 py-5"><p className="font-bold uppercase text-slate-500">Session</p><p className="mt-2 font-bold">{data.semester || "Not specified"}</p>{data.section ? <p>{data.section}</p> : null}</div></div>
          <div className="mt-[12mm] grid grid-cols-2 gap-[8mm] text-[9.5pt]"><section className="border border-[#d1d5db] p-5"><p className="font-bold uppercase text-[#0b7285]">Submitted by</p><p className="mt-4 font-bold">{data.studentName}</p><p>ID: {data.studentId}</p></section><section className="border border-[#d1d5db] p-5"><p className="font-bold uppercase text-[#0b7285]">Submitted to</p><p className="mt-4 font-bold">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</section></div>
        </main>
        <footer className="absolute bottom-[20mm] left-[26mm] right-[26mm] border-t border-[#9aa8b8] pt-4 text-center text-[9pt]"><p className="font-bold uppercase tracking-[0.14em]">Submission Date</p><p className="mt-2">{formatCoverDate(data.submissionDate)}</p></footer>
      </div>
    </CoverPage>
  );
}
