import { isAuthorizedAdminEmail, normalizeAdminEmail } from "@/lib/admin/allowlist";
import { createSupabaseAuthServerClient } from "@/lib/supabase/auth";
import { isSameOriginRequest } from "@/lib/security/request-origin";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return Response.json({ success: false, message: "Cross-origin request rejected." }, { status: 403 });
  let body: { email?: string; token?: string };
  try { body = await request.json() as { email?: string; token?: string }; }
  catch { return Response.json({ success: false, message: "Invalid request." }, { status: 400 }); }

  const email = normalizeAdminEmail(body.email ?? "");
  const token = (body.token ?? "").trim();
  if (!isAuthorizedAdminEmail(email)) return Response.json({ success: false, message: "This email is not authorized for administrator access." }, { status: 403 });
  if (!/^\d{6}$/.test(token)) return Response.json({ success: false, message: "Enter the 6-digit verification code." }, { status: 400 });

  try {
    const supabase = await createSupabaseAuthServerClient();
    const { data, error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
    if (error || !data.user) {
      return Response.json({ success: false, message: "The verification code is invalid or expired." }, { status: 401 });
    }
    const authenticatedEmail = normalizeAdminEmail(data.user.email ?? "");
    if (!isAuthorizedAdminEmail(authenticatedEmail)) {
      await supabase.auth.signOut();
      return Response.json({ success: false, message: "Administrator access is not authorized." }, { status: 403 });
    }
    return Response.json({ success: true, message: "Authentication successful." });
  } catch {
    return Response.json({ success: false, message: "Admin authentication is not configured." }, { status: 503 });
  }
}
