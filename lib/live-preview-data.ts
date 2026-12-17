import type { CoverInformationInput } from "./cover-information.ts";
import type { CoverTemplateData } from "./cover-template-types.ts";

export function toLivePreviewData(
  values: CoverInformationInput,
  universityName: string,
  universityAcronym: string,
): CoverTemplateData {
  return {
    universityName: values.universityName || universityName || "Your University",
    universityAcronym: values.universityAcronym || universityAcronym || undefined,
    department: values.department || undefined,
    academicCategory: values.category ?? "Assignment",
    title: values.coverTitle || "Assignment Title",
    courseTitle: values.courseTitle || "Course Title",
    courseCode: values.courseCode || undefined,
    semester: values.semester || undefined,
    section: values.section || undefined,
    studentName: values.studentName || "Student Name",
    studentId: values.studentId || "Student ID",
    instructorName: values.instructorName || "Instructor Name",
    instructorDesignation: values.instructorDesignation || undefined,
    submissionDate: values.submissionDate || "",
    additionalInformation: values.additionalInformation || undefined,
    groupMembers: values.groupSubmission
      ? (values.groupMembers ?? []).map((member) => ({
          name: member.name || "Member Name",
          studentId: member.studentId || "Student ID",
          representative: member.representative,
        }))
      : undefined,
  };
}
