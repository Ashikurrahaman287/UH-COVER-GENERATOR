import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export class SupabaseConfigurationError extends Error {
  constructor(message = "Supabase is not configured.") {
    super(message);
    this.name = "SupabaseConfigurationError";
  }
}

export function getSupabaseServerConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  const secretKey = process.env.SUPABASE_SECRET_KEY?.trim();

  if (!url || !publishableKey || !secretKey) {
    throw new SupabaseConfigurationError("Supabase server configuration is incomplete. Configure the project URL, publishable key, and server-only secret key.");
  }

  return { url, publishableKey, secretKey };
}

export function createSupabaseServerClient(): SupabaseClient {
  const { url, secretKey } = getSupabaseServerConfig();
  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
