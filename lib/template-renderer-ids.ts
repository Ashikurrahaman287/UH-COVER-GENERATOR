export const universalTemplateRendererIds = [
  "uh-classic",
  "uh-modern",
  "uh-professional",
  "uh-technical",
  "uh-research",
  "uh-group",
] as const;

export type UniversalTemplateRendererId = (typeof universalTemplateRendererIds)[number];
