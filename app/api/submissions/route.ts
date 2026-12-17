import { createSupabaseServerClient, SupabaseConfigurationError } from "@/lib/supabase/server";
import { createSubmissionPayloadHash, submissionRequestSchema } from "@/lib/submission-api";
import { isSameOriginRequest } from "@/lib/security/request-origin";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ success: false, message: "Cross-origin request rejected." }, { status: 403 });
  }
  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 1_000_000) {
      return Response.json({ success: false, message: "Request is too large." }, { status: 413 });
    }
    body = JSON.parse(text);
  } catch {
    return Response.json({ success: false, message: "Request body must be valid JSON." }, { status: 400 });
  }

  const parsed = submissionRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({
      success: false,
      message: "Please correct the submitted information.",
      errors: parsed.error.issues.map((issue) => ({ field: issue.path.join("."), message: issue.message })),
    }, { status: 400 });
  }

  const coverPayload = Object.fromEntries(
    Object.entries(parsed.data).filter(([key]) => key !== "consent" && key !== "privacyPolicyVersion" && key !== "idempotencyKey"),
  ) as Record<string, unknown>;
  const requestedKey = parsed.data.idempotencyKey;
  const payloadHash = createSubmissionPayloadHash(coverPayload);

  let supabase;
  try {
    supabase = createSupabaseServerClient();
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) {
      return Response.json({ success: false, message: "Submission storage is not configured." }, { status: 503 });
    }
    return Response.json({ success: false, message: "Submission storage is unavailable." }, { status: 503 });
  }

  const idempotencyKey = requestedKey ?? crypto.randomUUID();
  const { data, error } = await supabase.rpc("submit_cover_submission", {
    p_payload: coverPayload,
    p_idempotency_key: idempotencyKey,
    p_payload_hash: payloadHash,
  });

  if (error) {
    if (error.message.includes("IDEMPOTENCY_KEY_CONFLICT")) {
      return Response.json({ success: false, message: "The idempotency key was reused for different information." }, { status: 409 });
    }
    if (error.message.includes("INVALID_CATEGORY") || error.message.includes("INVALID_TEMPLATE")) {
      return Response.json({ success: false, message: "A selected template or category is invalid." }, { status: 400 });
    }
    return Response.json({ success: false, message: "Submission could not be saved." }, { status: 500 });
  }

  if (!data) {
    return Response.json({ success: false, message: "Submission could not be saved." }, { status: 500 });
  }

  return Response.json({ success: true, message: "Submission saved successfully.", data: { submissionId: data } }, { status: 201 });
}
