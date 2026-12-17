export const A4_PNG_WIDTH = 2480;
export const A4_PNG_HEIGHT = 3508;

export function sanitizeFilenamePart(value: string): string {
  const sanitized = value
    .normalize("NFKD")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

  return sanitized || "Cover";
}

export function createExportFilename(
  universityAcronym: string | null | undefined,
  category: string,
  extension: "pdf" | "png",
): string {
  const university = sanitizeFilenamePart(universityAcronym || "Universal");
  const documentCategory = sanitizeFilenamePart(category);
  return `UH-Cover-${university}-${documentCategory}.${extension}`;
}
