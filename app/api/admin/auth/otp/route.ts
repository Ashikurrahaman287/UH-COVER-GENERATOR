import { isAuthorizedAdminEmail, normalizeAdminEmail } from "@/lib/admin/allowlist";
import { createSupabaseAuthServerClient } from "@/lib/supabase/auth";
import { isSameOriginRequest } from "@/lib/security/request-origin";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return Response.json({ success: false, message: "Cross-origin request rejected." }, { status: 403 });
  let body: { email?: string };
  try { body = await request.json() as { email?: string }; }
  catch { return Response.json({ success: false, message: "Invalid request." }, { status: 400 }); }

  const email = normalizeAdminEmail(body.email ?? "");
  if (!email) return Response.json({ success: false, message: "Enter an authorized administrator email." }, { status: 400 });
  if (!isAuthorizedAdminEmail(email)) return Response.json({ success: false, message: "This email is not authorized for administrator access." }, { status: 403 });

  try {
    const supabase = await createSupabaseAuthServerClient();
    const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
    if (error) {
      if (/rate|too many/i.test(error.message)) return Response.json({ success: false, message: "Too many attempts. Please wait before retrying." }, { status: 429 });
      return Response.json({ success: false, message: "The verification code could not be sent." }, { status: 400 });
    }
    return Response.json({ success: true, message: "If this authorized account exists, a verification code was sent." });
  } catch {
    return Response.json({ success: false, message: "Admin authentication is not configured." }, { status: 503 });
  }
}
