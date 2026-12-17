import { universities } from "./universities.ts";
import { universityTemplates } from "./university-template-registry.ts";

export type TemplateStatus = "available" | "coming-soon" | "disabled";
export type TemplateScope = "universal" | "university-specific";

export const academicCategories = [
  "Assignment",
  "Lab Report",
  "Term Paper",
  "Research Paper",
  "Project Report",
  "Presentation",
  "Case Study",
  "Other",
] as const;

export type AcademicCategory = (typeof academicCategories)[number];

export type CoverTemplate = {
  id: string;
  name: string;
  description: string;
  scope: TemplateScope;
  status: TemplateStatus;
  style: string;
  categories: AcademicCategory[];
  supportedUniversityIds?: string[];
  supportsGroupSubmission: boolean;
  previewImage?: string;
  rendererKey?: string;
  universityId?: string;
  designOrigin?: "verified-guideline" | "uh-original";
  officialGuidelineUrl?: string;
  logoAssetRef?: string;
  displayOrder: number;
};

export const coverTemplates: CoverTemplate[] = [
  {
    id: "uh-classic",
    name: "UH Classic",
    description: "Traditional academic formatting with a formal, structured page layout.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-classic",
    style: "Traditional academic",
    categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 1,
  },
  {
    id: "uh-modern",
    name: "UH Modern",
    description: "A clean, minimal academic layout with a contemporary visual hierarchy.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-modern",
    style: "Minimal and modern",
    categories: ["Assignment", "Term Paper", "Research Paper", "Project Report", "Case Study", "Presentation", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 2,
  },
  {
    id: "uh-professional",
    name: "UH Professional",
    description: "A polished, corporate-style academic cover for formal submissions.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-professional",
    style: "Formal and corporate",
    categories: ["Assignment", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 3,
  },
  {
    id: "uh-technical",
    name: "UH Technical",
    description: "A structured layout designed for technical reports and laboratory work.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-technical",
    style: "Technical and structured",
    categories: ["Lab Report", "Project Report", "Research Paper", "Presentation", "Case Study", "Assignment", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 4,
  },
  {
    id: "uh-research",
    name: "UH Research",
    description: "A research-focused academic layout with a clear formal presentation.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-research",
    style: "Research-focused",
    categories: ["Research Paper", "Term Paper", "Project Report", "Case Study", "Assignment", "Presentation", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 5,
  },
  {
    id: "uh-group",
    name: "UH Group",
    description: "A team-oriented cover layout prepared for representative and group member details.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-group",
    style: "Group submission",
    categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 6,
  },
  {
    id: "uh-academic-formal",
    name: "UH Academic Formal",
    description: "A formal framed academic cover inspired by traditional university assignment pages.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-academic-formal",
    style: "Formal framed academic",
    categories: ["Assignment", "Lab Report", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 7,
  },
  {
    id: "uh-editorial",
    name: "UH Editorial",
    description: "A bold editorial cover with a dark information rail and spacious title treatment.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-editorial",
    style: "Editorial and contemporary",
    categories: ["Assignment", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 8,
  },
  {
    id: "uh-grid",
    name: "UH Grid",
    description: "A structured grid-based cover for technical reports and systematic academic work.",
    scope: "universal",
    status: "available",
    rendererKey: "uh-grid",
    style: "Technical grid",
    categories: ["Lab Report", "Project Report", "Research Paper", "Presentation", "Assignment", "Case Study", "Other"],
    supportsGroupSubmission: true,
    displayOrder: 9,
  },
  { id: "uh-executive-academic", name: "UH Executive Academic", description: "Refined executive typography and structured institutional metadata.", scope: "universal", status: "available", rendererKey: "uh-executive-academic", style: "Executive academic", categories: ["Assignment", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"], supportsGroupSubmission: true, displayOrder: 10 },
  { id: "uh-minimal-editorial", name: "UH Minimal Editorial", description: "Generous whitespace and understated editorial hierarchy.", scope: "universal", status: "available", rendererKey: "uh-minimal-editorial", style: "Minimalist editorial", categories: ["Assignment", "Term Paper", "Research Paper", "Project Report", "Presentation", "Case Study", "Other"], supportsGroupSubmission: true, displayOrder: 11 },
  { id: "uh-corporate-research", name: "UH Corporate Research", description: "Formal research presentation with structured metadata and corporate restraint.", scope: "universal", status: "available", rendererKey: "uh-corporate-research", style: "Corporate research", categories: ["Research Paper", "Term Paper", "Project Report", "Case Study", "Presentation", "Assignment", "Other"], supportsGroupSubmission: true, displayOrder: 12 },
  { id: "uh-modern-engineering", name: "UH Modern Engineering", description: "Technical grid and disciplined geometric alignment for engineering work.", scope: "universal", status: "available", rendererKey: "uh-modern-engineering", style: "Modern engineering", categories: ["Lab Report", "Project Report", "Research Paper", "Presentation", "Assignment", "Case Study", "Other"], supportsGroupSubmission: true, displayOrder: 13 },
  ...universityTemplates.map((template) => ({
    id: template.id,
    name: template.name,
    description: template.description,
    scope: "university-specific" as const,
    status: template.status,
    rendererKey: template.rendererKey,
    style: template.style,
    categories: template.categories,
    supportedUniversityIds: [template.universityId],
    supportsGroupSubmission: template.supportsGroupSubmission,
    universityId: template.universityId,
    designOrigin: template.designOrigin,
    officialGuidelineUrl: template.officialGuidelineUrl,
    logoAssetRef: template.logoAssetRef,
    displayOrder: template.displayOrder,
  })),
];

export function normalizeTemplateSearch(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function getTemplates(): CoverTemplate[] {
  return [...coverTemplates].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function findTemplateById(id: string): CoverTemplate | undefined {
  const normalizedId = id.trim().toLowerCase();
  return coverTemplates.find((template) => template.id === normalizedId);
}

export function filterTemplatesByScope(scope: TemplateScope): CoverTemplate[] {
  return getTemplates().filter((template) => template.scope === scope);
}

export function filterTemplatesByCategory(category: AcademicCategory): CoverTemplate[] {
  return getTemplates().filter((template) => template.categories.includes(category));
}

export function filterTemplatesByUniversity(universityId: string): CoverTemplate[] {
  const normalizedId = universityId.trim();
  return getTemplates().filter((template) =>
    template.scope === "universal" ||
    template.supportedUniversityIds?.includes(normalizedId),
  );
}

export function filterTemplatesByStatus(status: TemplateStatus): CoverTemplate[] {
  return getTemplates().filter((template) => template.status === status);
}

export function searchTemplates(query: string): CoverTemplate[] {
  const normalizedQuery = normalizeTemplateSearch(query);
  if (!normalizedQuery) return getTemplates();

  const terms = normalizedQuery.split(" ");
  return getTemplates().filter((template) => {
    const university = template.universityId
      ? universities.find((item) => item.id === template.universityId)
      : undefined;
    const searchable = normalizeTemplateSearch(
      `${template.name} ${template.description} ${template.style} ${university?.name ?? ""} ${university?.shortName ?? ""} ${university?.aliases.join(" ") ?? ""}`,
    );
    return terms.every((term) => searchable.includes(term));
  });
}

export function supportsGroupSubmission(template: CoverTemplate): boolean {
  return template.supportsGroupSubmission;
}

export function canSelectTemplate(template: CoverTemplate | undefined): template is CoverTemplate & { status: "available" } {
  return template?.status === "available";
}

export type TemplateSelectionHandoff = {
  templateId: string;
  universityId?: string;
};

export function createTemplateSelectionHandoff(
  templateId: string,
  universityId?: string,
): TemplateSelectionHandoff | null {
  const template = findTemplateById(templateId);
  if (!canSelectTemplate(template)) return null;

  const normalizedUniversityId = universityId?.trim();
  return {
    templateId: template.id,
    ...(normalizedUniversityId ? { universityId: normalizedUniversityId } : {}),
  };
}

export function validateTemplateRegistry(): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const validUniversityIds = new Set(universities.map((university) => university.id));

  for (const template of coverTemplates) {
    if (ids.has(template.id)) errors.push(`Duplicate template ID: ${template.id}`);
    ids.add(template.id);

    if (!template.name.trim() || !template.description.trim() || !template.style.trim()) {
      errors.push(`Missing required metadata: ${template.id}`);
    }

    if (template.categories.length === 0) {
      errors.push(`Missing categories: ${template.id}`);
    }

    for (const category of template.categories) {
      if (!academicCategories.includes(category)) {
        errors.push(`Invalid category: ${category}`);
      }
    }

    for (const universityId of template.supportedUniversityIds ?? []) {
      if (!validUniversityIds.has(universityId)) {
        errors.push(`Invalid university ID: ${universityId}`);
      }
    }

    if (!["available", "coming-soon", "disabled"].includes(template.status)) {
      errors.push(`Invalid status: ${template.id}`);
    }
  }

  return errors;
}
