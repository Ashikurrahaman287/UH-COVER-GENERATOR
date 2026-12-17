import { CoverPage } from "../cover-page";
import { formatCoverDate, type CoverTemplateData } from "@/lib/cover-template-types";

export function UhGroup({ data }: { data: CoverTemplateData }) {
  const members = data.groupMembers?.length ? data.groupMembers.slice(0, 10) : [{ name: data.studentName, studentId: data.studentId, representative: true }];
  const representative = members.find((member) => member.representative);

  return (
    <CoverPage data={data} className="uh-group px-[14mm] py-[13mm]">
      <div className="flex h-full flex-col">
        <header className="border-b-2 border-primary pb-4 text-center">{data.universityLogoUrl ? <img src={data.universityLogoUrl} alt="" className="mx-auto mb-3 h-14 w-14 object-contain" /> : null}<p className="text-[16pt] font-bold">{data.universityName}</p>{data.department ? <p className="mt-1 text-[10pt]">{data.department}</p> : null}</header>

        <main className="mt-[10mm] flex-1">
          <p className="text-center text-[9pt] font-bold uppercase text-primary">{data.academicCategory} · Group Submission</p>
          <h1 className="mx-auto mt-3 max-w-[150mm] text-center text-[20pt] font-bold leading-[1.18] break-words">{data.title}</h1>

          <div className="mt-6 grid grid-cols-[22mm_1fr] gap-x-4 gap-y-1 border-l-2 border-primary pl-4 text-[9.5pt]"><p className="font-bold">Course</p><p>{data.courseTitle}{data.courseCode ? ` · ${data.courseCode}` : ""}</p>{data.semester ? <><p className="font-bold">Semester</p><p>{data.semester}</p></> : null}{data.section ? <><p className="font-bold">Section</p><p>{data.section}</p></> : null}</div>

          <section className="mt-7"><p className="text-[9pt] font-bold uppercase text-slate-500">Group members</p><div className="mt-2 grid grid-cols-2 gap-x-5 gap-y-1 text-[8.8pt]">{members.map((member, index) => <div key={`${member.studentId}-${index}`} className="grid grid-cols-[7mm_1fr] border-b border-slate-200 py-1.5"><p className="font-mono text-slate-400">{String(index + 1).padStart(2, "0")}</p><div><p className="font-bold break-words">{member.name}{member.representative || (index === 0 && !representative) ? " · Representative" : ""}</p><p>ID: {member.studentId}</p></div></div>)}</div></section>

          <section className="mt-6 grid grid-cols-2 gap-8 border-t border-slate-300 pt-4 text-[9.5pt]"><div><p className="font-bold text-primary">Submitted to</p><p className="mt-1">{data.instructorName}</p>{data.instructorDesignation ? <p>{data.instructorDesignation}</p> : null}</div><div className="text-right"><p className="font-bold text-primary">Submission Date</p><p className="mt-1">{formatCoverDate(data.submissionDate)}</p></div></section>
        </main>

        {data.additionalInformation ? <footer className="mt-3 text-center text-[8.5pt] text-slate-500">{data.additionalInformation}</footer> : null}
      </div>
    </CoverPage>
  );
}
