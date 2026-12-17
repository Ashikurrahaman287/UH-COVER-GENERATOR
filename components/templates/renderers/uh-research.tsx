import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhResearch({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="uh-research px-[22mm] py-[18mm] text-center">
      <div className="flex h-full flex-col">
        <header>{data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="mx-auto mb-5 h-20 w-20 object-contain" /> : null}<p className="text-[16pt] font-bold">{data.universityName}</p>{data.department ? <p className="mt-2 text-[10.5pt]">{data.department}</p> : null}</header>

        <main className="mt-[24mm]">
          <p className="text-[9pt] font-bold uppercase tracking-[0.18em] text-primary">{data.academicCategory}</p>
          <h1 className="mx-auto mt-5 max-w-[150mm] text-[23pt] font-bold leading-[1.18] break-words">{data.title}</h1>
          <div className="mx-auto mt-8 h-[1.5pt] w-24 bg-primary" />

          <section className="mx-auto mt-[15mm] max-w-[135mm] text-[10.5pt]"><p className="font-bold">Author Information</p><p className="mt-3">{data.studentName}</p><p>ID: {data.studentId}</p></section>

          <section className="mx-auto mt-[12mm] grid max-w-[135mm] grid-cols-2 gap-8 border-y border-slate-300 py-5 text-[10pt]"><div className="text-left"><p className="font-bold">Course</p><p className="mt-2">{data.courseTitle}</p>{data.courseCode ? <p>{data.courseCode}</p> : null}</div><div className="text-left"><p className="font-bold">Instructor</p><p className="mt-2">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</div></section>

          {data.semester || data.section ? <p className="mt-6 text-[9.5pt] text-slate-600">{[data.semester, data.section].filter(Boolean).join(" · ")}</p> : null}
        </main>

        <footer className="mt-auto text-[10pt]"><p className="font-bold">Submitted on</p><p className="mt-1">{formatCoverDate(data.submissionDate)}</p>{data.additionalInformation ? <p className="mx-auto mt-4 max-w-[130mm] text-[8.5pt] text-slate-500">{data.additionalInformation}</p> : null}</footer>
      </div>
    </CoverPage>
  );
}
