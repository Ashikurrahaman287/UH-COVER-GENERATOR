import type { CoverInformationInput, CoverInformation } from "./cover-information.ts";
import { toCoverTemplateData } from "./cover-information.ts";
import type { CoverTemplateData } from "./cover-template-types.ts";

export function toLivePreviewData(
  values: CoverInformationInput,
  universityName: string,
  universityAcronym: string,
): CoverTemplateData {
  const previewInput: CoverInformation = {
    universityId: values.universityId || "",
    universityName: values.universityName || universityName || "Your University",
    universityAcronym: values.universityAcronym || universityAcronym || undefined,
    templateId: values.templateId || "",
    department: values.department || "Department",
    category: values.category ?? "Assignment",
    coverTitle: values.coverTitle || "Assignment Title",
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
    groupSubmission: Boolean(values.groupSubmission),
    groupMembers: values.groupSubmission
      ? (values.groupMembers ?? []).map((member) => ({
          memberId: member.memberId,
          name: member.name || "Member Name",
          studentId: member.studentId || "Student ID",
          representative: member.representative,
        }))
      : [],
  };

  return toCoverTemplateData(previewInput);
}
