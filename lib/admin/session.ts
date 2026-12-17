import "server-only";
import { isAuthorizedAdminEmail, normalizeAdminEmail } from "./allowlist";
import type { SupabaseClient, User } from "@supabase/supabase-js";

export type AdminSession = { user: User; email: string };

export async function requireAdminSession(supabase: SupabaseClient): Promise<AdminSession | null> {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;
  const email = normalizeAdminEmail(user.email ?? "");
  if (!isAuthorizedAdminEmail(email)) return null;
  return { user, email };
}
