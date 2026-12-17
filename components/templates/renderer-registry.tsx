import type { ComponentType } from "react";
import type { CoverTemplateData } from "@/lib/cover-template-types";
import { universalTemplateRendererIds, type UniversalTemplateRendererId } from "@/lib/template-renderer-ids";
import { UhClassic } from "./renderers/uh-classic";
import { UhModern } from "./renderers/uh-modern";
import { UhProfessional } from "./renderers/uh-professional";
import { UhTechnical } from "./renderers/uh-technical";
import { UhResearch } from "./renderers/uh-research";
import { UhGroup } from "./renderers/uh-group";
import { UhAcademicFormal } from "./renderers/uh-academic-formal";
import { UhEditorial } from "./renderers/uh-editorial";
import { UhGrid } from "./renderers/uh-grid";
import { UhExecutiveAcademic, UhMinimalEditorial, UhCorporateResearch, UhModernEngineering } from "./renderers/uh-professional-themes";
import { EwuUniversity } from "./university/ewu/ewu-university";
import { BracuUniversity } from "./university/bracu/bracu-university";
import { NsuUniversity } from "./university/nsu/nsu-university";
import { AiubUniversity } from "./university/aiub/aiub-university";
import { IubUniversity } from "./university/iub/iub-university";
import { UiuUniversity } from "./university/uiu/uiu-university";
import { DuUniversity } from "./university/du/du-university";
import { BupUniversity } from "./university/bup/bup-university";
import { JuUniversity } from "./university/ju/ju-university";
import { JnuUniversity } from "./university/jnu/jnu-university";
import { universityTemplates } from "@/lib/university-template-registry";

export type CoverTemplateRenderer = ComponentType<{ data: CoverTemplateData }>;

export const templateRendererRegistry: Record<string, CoverTemplateRenderer> = {
  "uh-classic": UhClassic,
  "uh-modern": UhModern,
  "uh-professional": UhProfessional,
  "uh-technical": UhTechnical,
  "uh-research": UhResearch,
  "uh-group": UhGroup,
  "uh-academic-formal": UhAcademicFormal,
  "uh-editorial": UhEditorial,
  "uh-grid": UhGrid,
  "uh-executive-academic": UhExecutiveAcademic,
  "uh-minimal-editorial": UhMinimalEditorial,
  "uh-corporate-research": UhCorporateResearch,
  "uh-modern-engineering": UhModernEngineering,
  "ewu-university": EwuUniversity,
  "bracu-university": BracuUniversity,
  "nsu-university": NsuUniversity,
  "aiub-university": AiubUniversity,
  "iub-university": IubUniversity,
  "uiu-university": UiuUniversity,
  "du-university": DuUniversity,
  "bup-university": BupUniversity,
  "ju-university": JuUniversity,
  "jnu-university": JnuUniversity,
};

export function isUniversalTemplateRendererId(templateId: string): templateId is UniversalTemplateRendererId {
  return universalTemplateRendererIds.includes(templateId as UniversalTemplateRendererId);
}

export function isTemplateRendererId(templateId: string): boolean {
  return Boolean(templateRendererRegistry[templateId]);
}

export function getTemplateRenderer(templateId: string): CoverTemplateRenderer | undefined {
  return templateRendererRegistry[templateId];
}

export function getUniversityTemplateIds(): string[] {
  return universityTemplates.map((template) => template.rendererKey);
}
