import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export class SupabaseAuthConfigurationError extends Error {
  constructor() {
    super("Supabase Auth is not configured.");
    this.name = "SupabaseAuthConfigurationError";
  }
}

export async function createSupabaseAuthServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !publishableKey) throw new SupabaseAuthConfigurationError();

  const cookieStore = await cookies();
  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Components cannot mutate cookies; proxy/route handlers refresh sessions.
        }
      },
    },
  });
}
