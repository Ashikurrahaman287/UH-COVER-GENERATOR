import { createSupabaseAuthServerClient } from "@/lib/supabase/auth";

export async function POST() {
  try {
    const supabase = await createSupabaseAuthServerClient();
    await supabase.auth.signOut();
    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false, message: "Logout could not be completed." }, { status: 503 });
  }
}
