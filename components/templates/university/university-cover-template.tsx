import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";
import { TemplateLogo } from "../template-logo";

export type UniversityCoverVariant = {
  accent: string;
  accentSoft: string;
  headerStyle: "rule" | "band" | "frame" | "split";
  titleSize: string;
};

export function UniversityCoverTemplate({
  data,
  universityName,
  universityAcronym,
  variant,
}: {
  data: CoverTemplateData;
  universityName: string;
  universityAcronym: string;
  variant: UniversityCoverVariant;
}) {
  const members = data.groupMembers?.length
    ? data.groupMembers.slice(0, 10)
    : [{ name: data.studentName, studentId: data.studentId, representative: true }];

  const headerClass = variant.headerStyle === "band"
    ? "border-l-[5mm] pl-5"
    : variant.headerStyle === "frame"
      ? "border border-slate-400 px-5 py-4"
      : variant.headerStyle === "split"
        ? "grid grid-cols-[1fr_28mm] items-center border-b border-slate-400 pb-4"
        : "border-b-[2pt] pb-4";

  return (
    <CoverPage data={{ ...data, universityName }} className="university-cover px-[14mm] py-[13mm]">
      <div className="flex h-full flex-col">
        <header className={headerClass} style={{ borderColor: variant.accent }}>
          {variant.headerStyle === "split" ? (
            <>
              <div><p className="text-[16pt] font-bold leading-tight">{universityName}</p>{data.department ? <p className="mt-1 text-[9.5pt] text-slate-600">{data.department}</p> : null}</div>
              {data.universityLogoUrl ? <TemplateLogo data={data} className="h-20 w-28 justify-self-end" /> : <div className="grid size-20 place-items-center justify-self-end rounded-full border text-[11pt] font-bold" style={{ borderColor: variant.accent, color: variant.accent }}>{universityAcronym}</div>}
            </>
          ) : (
            <div className="text-center"><TemplateLogo data={data} className="mx-auto mb-3 h-16 w-24" /><p className="text-[16pt] font-bold leading-tight">{universityName}</p>{data.department ? <p className="mt-1 text-[9.5pt] text-slate-600">{data.department}</p> : null}<p className="mt-2 text-[8pt] font-bold uppercase text-slate-500">UH-designed university-oriented template · Not an official university template</p></div>
          )}
        </header>

        <main className="mt-[10mm] flex-1">
          <div className="text-center">
            <p className="text-[9pt] font-bold uppercase tracking-[0.14em]" style={{ color: variant.accent }}>{data.academicCategory}</p>
            <h1 className={`mx-auto mt-3 max-w-[155mm] font-bold leading-[1.16] break-words ${variant.titleSize}`}>{data.title}</h1>
          </div>

          <div className="mt-7 grid grid-cols-[32mm_1fr] gap-x-4 gap-y-1 rounded-md p-4 text-[9.5pt]" style={{ backgroundColor: variant.accentSoft }}>
            <p className="font-bold">Course</p><p>{data.courseTitle}{data.courseCode ? ` · ${data.courseCode}` : ""}</p>
            {data.semester ? <><p className="font-bold">Semester</p><p>{data.semester}</p></> : null}
            {data.section ? <><p className="font-bold">Section</p><p>{data.section}</p></> : null}
          </div>

          <section className="mt-7">
            <p className="text-[9pt] font-bold uppercase text-slate-500">Submitted by</p>
            <div className="mt-2 grid grid-cols-2 gap-x-5 gap-y-1 text-[8.8pt]">
              {members.map((member, index) => (
                <div key={`${member.studentId}-${index}`} className="border-b border-slate-200 py-1.5">
                  <p className="font-bold break-words">{member.name}{member.representative ? " · Representative" : ""}</p>
                  <p>ID: {member.studentId}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 grid grid-cols-2 gap-8 border-t border-slate-300 pt-4 text-[9.5pt]">
            <div><p className="font-bold" style={{ color: variant.accent }}>Submitted to</p><p className="mt-1">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</div>
            <div className="text-right"><p className="font-bold" style={{ color: variant.accent }}>Submission Date</p><p className="mt-1">{formatCoverDate(data.submissionDate)}</p></div>
          </section>
        </main>

        {data.additionalInformation ? <footer className="mt-3 text-center text-[8.5pt] text-slate-500">{data.additionalInformation}</footer> : null}
      </div>
    </CoverPage>
  );
}
