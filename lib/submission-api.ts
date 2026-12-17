import { createHash } from "node:crypto";
import { z } from "zod";
import { coverInformationSchema, isTemplateCompatible } from "./cover-information.ts";
import { findTemplateById } from "./templates.ts";
import { universities } from "./universities.ts";
import { STUDENT_PRIVACY_POLICY_VERSION } from "./privacy.ts";

export const submissionRequestSchema = coverInformationSchema.extend({
  consent: z.literal(true, { error: "Consent is required before submission." }),
  privacyPolicyVersion: z.literal(STUDENT_PRIVACY_POLICY_VERSION, { error: "The current privacy notice version is required." }),
  idempotencyKey: z.string().uuid().optional(),
}).superRefine((data, context) => {
  const template = findTemplateById(data.templateId);
  if (!template) {
    context.addIssue({ code: "custom", path: ["templateId"], message: "Invalid template reference." });
    return;
  }

  if (template.scope === "university-specific") {
    if (!isTemplateCompatible(template, data.universityId)) {
      context.addIssue({ code: "custom", path: ["templateId"], message: "The selected template is not compatible with the university." });
    }
  }

  if (!["universal", "other"].includes(data.universityId) && !universities.some((university) => university.id === data.universityId)) {
    context.addIssue({ code: "custom", path: ["universityId"], message: "Invalid university reference." });
  }
});

export type SubmissionRequest = z.infer<typeof submissionRequestSchema>;

function sortJson(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortJson);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => [key, sortJson(item)]));
  }
  return value;
}

export function createSubmissionPayloadHash(payload: Record<string, unknown>): string {
  return createHash("sha256").update(JSON.stringify(sortJson(payload))).digest("hex");
}

