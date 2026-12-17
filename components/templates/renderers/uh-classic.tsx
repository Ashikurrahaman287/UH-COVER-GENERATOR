import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhClassic({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="uh-classic px-[18mm] py-[18mm] text-center">
      <div className="flex h-full flex-col">
        <header>
          {data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="mx-auto mb-4 h-20 w-20 object-contain" /> : null}
          <p className="text-[18pt] font-bold leading-tight">{data.universityName}</p>
          {data.department ? <p className="mt-2 text-[12pt]">{data.department}</p> : null}
        </header>

        <main className="mt-[18mm] flex-1">
          <p className="text-[10pt] font-bold uppercase tracking-[0.12em] text-primary">{data.academicCategory}</p>
          <h1 className="mx-auto mt-4 max-w-[150mm] text-[22pt] font-bold leading-[1.25] break-words">{data.title}</h1>

          <div className="mx-auto mt-[14mm] max-w-[145mm] border-y border-[#9aa4b2] py-5">
            <p className="text-[11pt]"><span className="font-bold">Course:</span> {data.courseTitle}</p>
            {data.courseCode ? <p className="mt-2 text-[11pt]"><span className="font-bold">Course Code:</span> {data.courseCode}</p> : null}
            {data.semester || data.section ? <p className="mt-2 text-[10.5pt]">{[data.semester, data.section].filter(Boolean).join(" · ")}</p> : null}
          </div>

          <div className="mx-auto mt-[12mm] grid max-w-[145mm] grid-cols-2 gap-8 text-left text-[10.5pt]">
            <section><p className="font-bold">Submitted by</p><p className="mt-2">{data.studentName}</p><p>ID: {data.studentId}</p></section>
            <section><p className="font-bold">Submitted to</p><p className="mt-2">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</section>
          </div>
        </main>

        <footer className="text-[10.5pt]"><p>Submission Date</p><p className="mt-1 font-bold">{formatCoverDate(data.submissionDate)}</p>{data.additionalInformation ? <p className="mt-3 text-[9pt] text-slate-600">{data.additionalInformation}</p> : null}</footer>
      </div>
    </CoverPage>
  );
}
