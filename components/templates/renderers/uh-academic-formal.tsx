import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";
import { TemplateLogo } from "../template-logo";

export function UhAcademicFormal({ data }: { data: CoverTemplateData }) {
  return (
    <CoverPage data={data} className="bg-[#eceae2] px-[14mm] py-[12mm]">
      <div className="h-full border-[3pt] border-[#4a88d8] p-[3mm]">
        <div className="h-full border-[1.5pt] border-[#9bc1ed] bg-[#eceae2]/95 px-[12mm] py-[10mm] text-center">
          <div className="mx-auto grid h-[22mm] w-[32mm] place-items-center border border-dashed border-slate-400 bg-white/30 text-[8pt] uppercase tracking-[0.12em] text-slate-400">
            {data.universityLogoUrl ? <TemplateLogo data={data} className="h-full w-full p-2" /> : null}
          </div>
          <p className="mt-[10mm] text-[16pt] font-bold uppercase leading-tight text-slate-900">{data.universityName}</p>
          {data.department ? <p className="mt-[3mm] text-[10.5pt] uppercase tracking-[0.08em]">Department of {data.department}</p> : null}

          <div className="mt-[13mm]">
            <p className="text-[9pt] font-bold uppercase tracking-[0.18em]">{data.academicCategory} / Assignment 01</p>
            <h1 className="mx-auto mt-[8mm] max-w-[160mm] text-[21pt] font-bold uppercase leading-[1.18] break-words">{data.title}</h1>

            <div className="mt-[10mm]">
              <p className="text-[8.5pt] font-bold uppercase tracking-[0.14em]">Course Code &amp; Title</p>
              <p className="mt-[3mm] text-[11pt] font-bold">{data.courseCode ? `${data.courseCode} : ` : ""}{data.courseTitle}</p>
            </div>

            <div className="mx-auto mt-[8mm] grid max-w-[100mm] grid-cols-2 gap-8 text-[9pt]">
              <div><p className="font-bold uppercase tracking-[0.12em]">Section / Batch</p><p className="mt-2 font-bold">{data.section || "Not specified"}</p></div>
              <div><p className="font-bold uppercase tracking-[0.12em]">Academic Semester</p><p className="mt-2 font-bold">{data.semester || "Not specified"}</p></div>
            </div>

            <div className="mt-[12mm] grid grid-cols-2 border-y border-slate-400 py-[8mm] text-left text-[9.5pt]">
              <section className="border-r border-slate-400 pr-[8mm]"><p className="font-bold uppercase text-[#1769c2]">Submitted By:</p><p className="mt-[4mm] text-[11pt] font-bold">{data.studentName}</p><p className="mt-3">ID: {data.studentId}</p>{data.department ? <p className="mt-3">Dept: {data.department}</p> : null}</section>
              <section className="pl-[8mm]"><p className="font-bold uppercase text-[#1769c2]">Submitted To:</p><p className="mt-[4mm] text-[11pt] font-bold">{data.instructorName}</p>{data.instructorDesignation ? <p className="mt-2">{data.instructorDesignation}</p> : null}{data.department ? <p className="mt-2">Department of {data.department}</p> : null}</section>
            </div>

            <div className="mt-[10mm]"><p className="text-[8.5pt] font-bold uppercase tracking-[0.16em]">Date of Submission</p><p className="mt-2 text-[10.5pt] font-bold">{formatCoverDate(data.submissionDate)}</p></div>
          </div>
        </div>
      </div>
    </CoverPage>
  );
}
