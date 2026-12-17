export const ADMIN_EMAILS = [
  "jannat@undergraduatehub.com",
  "ashik@undergraduatehub.com",
  "nishuthetomlover@gmail.com",
] as const;

export function normalizeAdminEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isAuthorizedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return (ADMIN_EMAILS as readonly string[]).includes(normalizeAdminEmail(email));
}
