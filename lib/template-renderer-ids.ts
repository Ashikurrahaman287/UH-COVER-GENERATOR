export const universalTemplateRendererIds = [
  "uh-classic",
  "uh-modern",
  "uh-professional",
  "uh-technical",
  "uh-research",
  "uh-group",
  "uh-academic-formal",
  "uh-editorial",
  "uh-grid",
] as const;

export type UniversalTemplateRendererId = (typeof universalTemplateRendererIds)[number];
