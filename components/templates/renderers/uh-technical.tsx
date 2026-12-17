import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhTechnical({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="uh-technical px-[14mm] py-[13mm]">
      <div className="grid h-full grid-rows-[32mm_1fr_24mm]">
        <header className="flex items-center justify-between border-b-[2pt] border-primary pb-4">
          <div className="flex items-center gap-4">{data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="h-16 w-16 object-contain" /> : null}<div><p className="text-[16pt] font-bold">{data.universityName}</p>{data.department ? <p className="mt-1 text-[10pt] text-slate-600">{data.department}</p> : null}</div></div>
          <p className="font-mono text-[8.5pt] text-primary">UH / {data.academicCategory}</p>
        </header>

        <main className="grid grid-cols-[1fr_58mm] gap-6 pt-[12mm]">
          <section><p className="border-l-[3pt] border-primary pl-4 text-[9pt] font-bold uppercase text-slate-500">Technical document</p><h1 className="mt-5 max-w-[120mm] text-[22pt] font-bold leading-[1.15] break-words">{data.title}</h1><div className="mt-8 border-t border-slate-300 pt-4 text-[10.5pt]"><p className="font-bold">{data.courseTitle}</p>{data.courseCode ? <p className="mt-1 text-slate-600">Code: {data.courseCode}</p> : null}{data.semester || data.section ? <p className="mt-2 text-[9.5pt]">{[data.semester, data.section].filter(Boolean).join(" / ")}</p> : null}</div></section>

          <aside className="border-l border-slate-300 pl-5 text-[9.5pt]"><p className="font-bold uppercase text-primary">Student</p><p className="mt-3 font-bold break-words">{data.studentName}</p><p>ID: {data.studentId}</p><p className="mt-6 font-bold uppercase text-primary">Instructor</p><p className="mt-3 font-bold break-words">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</aside>
        </main>

        <footer className="flex items-end justify-between border-t border-slate-300 pb-1 text-[9.5pt]"><div><p className="font-bold uppercase text-slate-500">Submission record</p><p className="mt-1">{formatCoverDate(data.submissionDate)}</p></div>{data.additionalInformation ? <p className="max-w-[90mm] text-right text-[8.5pt] text-slate-500">{data.additionalInformation}</p> : null}</footer>
      </div>
    </CoverPage>
  );
}
