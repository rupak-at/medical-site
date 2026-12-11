import type { FormState } from "@/lib/forms/validation";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/** Fields in display order. The error summary lists errors in this order. */
export const bookFields = ["doctor", "mode", "date", "time", "patientName", "bookerName", "phone", "consent"] as const;
export type BookField = (typeof bookFields)[number];
export type BookErrorKey = keyof Dictionary["book"]["errors"];
export type BookState = FormState<BookField, BookErrorKey>;

/** How far ahead an appointment can be requested. */
export const BOOKING_WINDOW_DAYS = 60;
