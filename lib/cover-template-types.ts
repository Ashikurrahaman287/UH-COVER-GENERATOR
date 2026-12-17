import type { AcademicCategory } from "./templates.ts";

export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;

export type CoverGroupMember = {
  name: string;
  studentId: string;
  representative?: boolean;
};

export type CoverTemplateData = {
  universityName: string;
  universityAcronym?: string;
  universityLogoUrl?: string;
  department?: string;
  academicCategory: AcademicCategory;
  title: string;
  courseTitle: string;
  courseCode?: string;
  semester?: string;
  section?: string;
  studentName: string;
  studentId: string;
  instructorName: string;
  instructorDesignation?: string;
  submissionDate: string;
  additionalInformation?: string;
  groupMembers?: CoverGroupMember[];
};

export const sampleCoverTemplateData: CoverTemplateData = {
  universityName: "Example University",
  universityAcronym: "EU",
  department: "Department of Computer Science",
  academicCategory: "Project Report",
  title: "Database Management Systems",
  courseTitle: "Database Management Systems",
  courseCode: "CSE 310",
  semester: "Fall 2026",
  section: "Section B",
  studentName: "Example Student",
  studentId: "0012345678",
  instructorName: "Example Instructor",
  instructorDesignation: "Lecturer",
  submissionDate: "2026-12-17",
  additionalInformation: "Submitted as an academic project report",
  groupMembers: [
    { name: "Example Representative", studentId: "0012345678", representative: true },
    { name: "Example Member Two", studentId: "0012345679" },
    { name: "Example Member Three", studentId: "0012345680" },
  ],
};

export function formatCoverDate(date: string): string {
  if (!date) return "";
  const isoDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00` : date;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}
