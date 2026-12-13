"use server";

import { callLanguages, type CallbackField, type CallbackState } from "@/lib/forms/callback";
import { nepalMobile, oneOf, text, timesOfDay } from "@/lib/forms/validation";

/**
 * Validates a callback request.
 *
 * PREVIEW ONLY: valid requests are not stored, sent or logged. Before launch this must
 * hand off to a secure backend with access control and a retention policy.
 * Do not add logging of form values.
 */
export async function requestCallback(prev: CallbackState, data: FormData): Promise<CallbackState> {
  const attempt = prev.attempt + 1;
  const values = {
    name: text(data, "name"),
    phone: text(data, "phone"),
    time: text(data, "time"),
    language: text(data, "language"),
    consent: text(data, "consent"),
  } satisfies Record<CallbackField, string>;

  const errors: Extract<CallbackState, { status: "invalid" }>["errors"] = {};
  if (!values.name) errors.name = "name";
  if (!values.phone) errors.phone = "phoneRequired";
  else if (!nepalMobile(values.phone)) errors.phone = "phoneInvalid";
  if (!oneOf(timesOfDay, values.time)) errors.time = "time";
  if (!oneOf(callLanguages, values.language)) errors.language = "language";
  if (values.consent !== "yes") errors.consent = "consent";

  if (Object.keys(errors).length > 0) return { status: "invalid", attempt, errors, values };

  // TODO(backend): queue the callback securely. Until then, nothing leaves this function.
  return { status: "preview", attempt };
}
