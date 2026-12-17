export const LOGO_MAX_BYTES = 2 * 1024 * 1024;
export const LOGO_ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;

export function validateLogoFile(file: { type: string; size: number }): string | null {
  if (!(LOGO_ALLOWED_TYPES as readonly string[]).includes(file.type)) {
    return "Choose a PNG, JPG/JPEG, or WebP image.";
  }
  if (file.size > LOGO_MAX_BYTES) {
    return "Logo files must be 2 MB or smaller.";
  }
  return null;
}
