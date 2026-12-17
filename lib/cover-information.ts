import { z } from "zod";
import { academicCategories, findTemplateById, type CoverTemplate } from "./templates.ts";
import { universities } from "./universities.ts";
import type { CoverTemplateData } from "./cover-template-types.ts";

export const coverGroupMemberSchema = z.object({
  memberId: z.string().min(1),
  name: z.string().trim().max(150, "Member name must be 150 characters or fewer."),
  studentId: z.string().trim().max(50, "Student ID must be 50 characters or fewer."),
  representative: z.boolean(),
});

export const coverInformationSchema = z.object({
  universityId: z.string().trim().min(1, "Select a university."),
  universityName: z.string().trim().min(1, "University name is required."),
  universityAcronym: z.string().trim().optional(),
  templateId: z.string().trim().min(1, "Select a template."),
  department: z.string().trim().min(1, "Enter the department.").max(150, "Department must be 150 characters or fewer."),
  category: z.enum(academicCategories, { error: "Select an academic category." }),
  coverTitle: z.string().trim().min(1, "Enter the cover title.").max(250, "Cover title must be 250 characters or fewer."),
  courseTitle: z.string().trim().min(1, "Enter the course title.").max(200, "Course title must be 200 characters or fewer."),
  courseCode: z.string().trim().max(50, "Course code must be 50 characters or fewer.").optional(),
  semester: z.string().trim().max(100, "Semester must be 100 characters or fewer.").optional(),
  section: z.string().trim().max(50, "Section must be 50 characters or fewer.").optional(),
  studentName: z.string().trim().min(1, "Enter the student name.").max(150, "Student name must be 150 characters or fewer."),
  studentId: z.string().trim().min(1, "Enter the student ID.").max(50, "Student ID must be 50 characters or fewer."),
  instructorName: z.string().trim().min(1, "Enter the instructor name.").max(150, "Instructor name must be 150 characters or fewer."),
  instructorDesignation: z.string().trim().max(100, "Designation must be 100 characters or fewer.").optional(),
  submissionDate: z.string().trim().refine((value) => /^\d{4}-\d{2}-\d{2}$/.test(value), "Enter a valid submission date.").refine((value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return true;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  }, "Enter a valid calendar date."),
  additionalInformation: z.string().trim().max(500, "Additional information must be 500 characters or fewer.").optional(),
  groupSubmission: z.boolean(),
  groupMembers: z.array(coverGroupMemberSchema).max(10, "A group can contain at most 10 members."),
}).superRefine((data, context) => {
  if (!data.groupSubmission) return;

  if (data.groupMembers.length === 0) {
    context.addIssue({ code: "custom", path: ["groupMembers"], message: "Add at least one group member." });
  }

  for (let index = 0; index < data.groupMembers.length; index += 1) {
    const member = data.groupMembers[index];
    if (!member.name.trim()) {
      context.addIssue({ code: "custom", path: ["groupMembers", index, "name"], message: "Enter the member name." });
    }
    if (!member.studentId.trim()) {
      context.addIssue({ code: "custom", path: ["groupMembers", index, "studentId"], message: "Enter the student ID." });
    }
  }

  const representativeCount = data.groupMembers.filter((member) => member.representative).length;
  if (representativeCount !== 1) {
    context.addIssue({ code: "custom", path: ["groupMembers"], message: "Select exactly one representative." });
  }

  const seenIds = new Set<string>();
  for (const member of data.groupMembers) {
    const key = `${member.name.trim().toLowerCase()}|${member.studentId.trim()}`;
    if (seenIds.has(key)) {
      context.addIssue({ code: "custom", path: ["groupMembers"], message: "Duplicate group members are not allowed." });
      break;
    }
    seenIds.add(key);
  }
});

export type CoverInformationInput = z.input<typeof coverInformationSchema>;
export type CoverInformation = z.output<typeof coverInformationSchema>;
export type CoverGroupMember = z.output<typeof coverGroupMemberSchema>;

export function getSelectionDisplay(universityId: string | null, templateId: string | null) {
  const template = templateId ? findTemplateById(templateId) : undefined;

  if (!universityId) {
    return { university: undefined, universityName: "", universityAcronym: "", template };
  }

  if (universityId === "universal") {
    return { university: undefined, universityName: "Universal Template", universityAcronym: "Universal", template };
  }

  if (universityId === "other") {
    return { university: undefined, universityName: "Other University", universityAcronym: "Other", template };
  }

  const university = universities.find((item) => item.id === universityId);
  return {
    university,
    universityName: university?.name ?? "",
    universityAcronym: university?.shortName ?? "",
    template,
  };
}

export function isTemplateCompatible(template: CoverTemplate | undefined, universityId: string | null): boolean {
  if (!template) return false;
  if (template.status !== "available") return false;
  if (template.scope === "universal") return true;
  if (!universityId) return false;
  return Boolean(template.supportedUniversityIds?.includes(universityId));
}

export function normalizeCoverInformation(data: CoverInformation): CoverInformation {
  if (data.groupSubmission) return data;
  return { ...data, groupMembers: [] };
}

export function toCoverTemplateData(data: CoverInformation): CoverTemplateData {
  const university = universities.find((item) => item.id === data.universityId);
  const universityName = data.universityId === "other"
    ? data.universityName
    : university?.name ?? data.universityName;

  return {
    universityName,
    universityAcronym: university?.shortName ?? data.universityAcronym,
    department: data.department || undefined,
    academicCategory: data.category,
    title: data.coverTitle,
    courseTitle: data.courseTitle,
    courseCode: data.courseCode || undefined,
    semester: data.semester || undefined,
    section: data.section || undefined,
    studentName: data.studentName,
    studentId: data.studentId,
    instructorName: data.instructorName,
    instructorDesignation: data.instructorDesignation || undefined,
    submissionDate: data.submissionDate,
    additionalInformation: data.additionalInformation || undefined,
    groupMembers: data.groupSubmission
      ? data.groupMembers.map((member) => ({
          name: member.name,
          studentId: member.studentId,
          representative: member.representative,
        }))
      : undefined,
  };
}

export function incompleteCoverTemplateData(
  data: CoverInformationInput,
  selectionUniversityName = "",
  selectionUniversityAcronym = "",
): CoverTemplateData {
  return {
    universityName: data.universityName || selectionUniversityName || "Your University",
    universityAcronym: data.universityAcronym || selectionUniversityAcronym || undefined,
    department: data.department || undefined,
    academicCategory: data.category ?? "Assignment",
    title: data.coverTitle || "Assignment Title",
    courseTitle: data.courseTitle || "Course Title",
    courseCode: data.courseCode || undefined,
    semester: data.semester || undefined,
    section: data.section || undefined,
    studentName: data.studentName || "Student Name",
    studentId: data.studentId || "Student ID",
    instructorName: data.instructorName || "Instructor Name",
    instructorDesignation: data.instructorDesignation || undefined,
    submissionDate: data.submissionDate || "",
    additionalInformation: data.additionalInformation || undefined,
    groupMembers: data.groupSubmission
      ? (data.groupMembers ?? []).map((member) => ({
          name: member.name || "Member Name",
          studentId: member.studentId || "Student ID",
          representative: member.representative,
        }))
      : undefined,
  };
}
