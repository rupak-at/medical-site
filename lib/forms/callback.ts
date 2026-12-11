import type { FormState } from "@/lib/forms/validation";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/** Fields in display order. The error summary lists errors in this order. */
export const callbackFields = ["name", "phone", "time", "language", "consent"] as const;
export type CallbackField = (typeof callbackFields)[number];
export type CallbackErrorKey = keyof Dictionary["contact"]["errors"];
export type CallbackState = FormState<CallbackField, CallbackErrorKey>;

export const callLanguages = ["ne", "en"] as const;
