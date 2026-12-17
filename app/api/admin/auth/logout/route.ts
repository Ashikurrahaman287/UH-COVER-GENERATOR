import { requireAdminSession } from "@/lib/admin/session";
import { createSupabaseAuthServerClient } from "@/lib/supabase/auth";
import { isSameOriginRequest } from "@/lib/security/request-origin";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return Response.json({ success: false, message: "Cross-origin request rejected." }, { status: 403 });
  try {
    const supabase = await createSupabaseAuthServerClient();
    if (!(await requireAdminSession(supabase))) {
      return Response.json({ success: false, message: "Administrator session required." }, { status: 401 });
    }
    await supabase.auth.signOut();
    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false, message: "Logout could not be completed." }, { status: 503 });
  }
}
