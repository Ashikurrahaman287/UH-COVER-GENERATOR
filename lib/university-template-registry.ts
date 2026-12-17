import type { AcademicCategory } from "./templates.ts";
import { universities } from "./universities.ts";

export type UniversityDesignOrigin = "verified-guideline" | "uh-original";

export type UniversityTemplateRecord = {
  id: string;
  name: string;
  description: string;
  universityId: string;
  status: "available" | "coming-soon" | "disabled";
  style: string;
  categories: AcademicCategory[];
  supportsGroupSubmission: boolean;
  rendererKey: string;
  designOrigin: UniversityDesignOrigin;
  officialGuidelineUrl?: string;
  logoAssetRef?: string;
  displayOrder: number;
};

export const universityTemplates: UniversityTemplateRecord[] = [
  {
    id: "ewu-university", name: "East West University Cover", description: "A UH-designed university-oriented assignment cover with structured academic sections.",
    universityId: "ewu", status: "available", style: "UH university-oriented · teal formal", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "ewu-university", designOrigin: "uh-original", displayOrder: 7,
  },
  {
    id: "bracu-university", name: "BRAC University Cover", description: "A UH-designed university-oriented cover with concise, contemporary information hierarchy.",
    universityId: "bracu", status: "available", style: "UH university-oriented · modern formal", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "bracu-university", designOrigin: "uh-original", displayOrder: 8,
  },
  {
    id: "nsu-university", name: "North South University Cover", description: "A UH-designed university-oriented cover with balanced academic spacing.",
    universityId: "nsu", status: "available", style: "UH university-oriented · balanced", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "nsu-university", designOrigin: "uh-original", displayOrder: 9,
  },
  {
    id: "aiub-university", name: "AIUB Cover", description: "A UH-designed university-oriented cover with precise course and submission blocks.",
    universityId: "aiub", status: "available", style: "UH university-oriented · technical formal", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "aiub-university", designOrigin: "uh-original", displayOrder: 10,
  },
  {
    id: "iub-university", name: "IUB Cover", description: "A UH-designed university-oriented cover with clear, formal alignment.",
    universityId: "iub", status: "available", style: "UH university-oriented · academic formal", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "iub-university", designOrigin: "uh-original", displayOrder: 11,
  },
  {
    id: "uiu-university", name: "UIU Cover", description: "A UH-designed university-oriented cover with structured grid details.",
    universityId: "uiu", status: "available", style: "UH university-oriented · structured", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "uiu-university", designOrigin: "uh-original", displayOrder: 12,
  },
  {
    id: "du-university", name: "University of Dhaka Cover", description: "A UH-designed university-oriented cover with a restrained traditional academic identity.",
    universityId: "du", status: "available", style: "UH university-oriented · traditional", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "du-university", designOrigin: "uh-original", displayOrder: 13,
  },
  {
    id: "bup-university", name: "BUP Cover", description: "A UH-designed university-oriented cover with professional, structured presentation.",
    universityId: "bup", status: "available", style: "UH university-oriented · professional", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "bup-university", designOrigin: "uh-original", displayOrder: 14,
  },
  {
    id: "ju-university", name: "Jahangirnagar University Cover", description: "A UH-designed university-oriented cover with spacious, formal academic alignment.",
    universityId: "ju", status: "available", style: "UH university-oriented · spacious formal", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "ju-university", designOrigin: "uh-original", displayOrder: 15,
  },
  {
    id: "jnu-university", name: "Jagannath University Cover", description: "A UH-designed university-oriented cover with classic, readable institution identity.",
    universityId: "jnu", status: "available", style: "UH university-oriented · classic", categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true, rendererKey: "jnu-university", designOrigin: "uh-original", displayOrder: 16,
  },
];

export function getUniversityTemplateById(id: string): UniversityTemplateRecord | undefined {
  return universityTemplates.find((template) => template.id === id.trim().toLowerCase());
}

export function getUniversityTemplatesByUniversityId(universityId: string): UniversityTemplateRecord[] {
  return universityTemplates.filter((template) => template.universityId === universityId.trim().toLowerCase());
}

export function validateUniversityTemplateRegistry(): string[] {
  const errors: string[] = [];
  const validUniversityIds = new Set(universities.filter((university) => university.kind === "university").map((university) => university.id));
  const ids = new Set<string>();

  for (const template of universityTemplates) {
    if (ids.has(template.id)) errors.push(`Duplicate university template ID: ${template.id}`);
    ids.add(template.id);

    if (!validUniversityIds.has(template.universityId)) {
      errors.push(`Invalid university ID: ${template.universityId}`);
    }

    if (template.categories.length === 0) {
      errors.push(`Missing categories: ${template.id}`);
    }

    if (template.designOrigin === "verified-guideline" && !template.officialGuidelineUrl) {
      errors.push(`Verified guideline missing URL: ${template.id}`);
    }

    if (!["available", "coming-soon", "disabled"].includes(template.status)) {
      errors.push(`Invalid status: ${template.id}`);
    }
  }

  return errors;
}
