"use server";

import { careModes, getPartnerDoctor } from "@/lib/data/doctors";
import { BOOKING_WINDOW_DAYS, type BookField, type BookState } from "@/lib/forms/book";
import { addDays, isIsoDate, nepalMobile, oneOf, text, timesOfDay, todayInNepal } from "@/lib/forms/validation";

/**
 * Validates an appointment request.
 *
 * PREVIEW ONLY: valid requests are not stored, sent or logged. Before launch this must
 * hand off to a secure backend (encrypted at rest, access-controlled, with a retention
 * policy) and send the SMS confirmation. Do not add logging of form values.
 */
export async function requestAppointment(prev: BookState, data: FormData): Promise<BookState> {
  const attempt = prev.attempt + 1;
  const values = {
    doctor: text(data, "doctor"),
    mode: text(data, "mode"),
    date: text(data, "date"),
    time: text(data, "time"),
    patientName: text(data, "patientName"),
    bookerName: text(data, "bookerName"),
    phone: text(data, "phone"),
    consent: text(data, "consent"),
  } satisfies Record<BookField, string>;

  const errors: Extract<BookState, { status: "invalid" }>["errors"] = {};
  // Only partner doctors can be booked; listed (non-affiliated) doctors are rejected here too.
  const doctor = getPartnerDoctor(values.doctor);
  if (!doctor) errors.doctor = "doctor";

  if (!oneOf(careModes, values.mode)) errors.mode = "mode";
  else if (doctor && !doctor.modes.includes(values.mode)) errors.mode = "modeUnavailable";

  const today = todayInNepal();
  if (!isIsoDate(values.date)) errors.date = "dateRequired";
  else if (values.date < today) errors.date = "datePast";
  else if (values.date > addDays(today, BOOKING_WINDOW_DAYS)) errors.date = "dateTooFar";

  if (!oneOf(timesOfDay, values.time)) errors.time = "time";
  if (!values.patientName) errors.patientName = "patientName";

  if (!values.phone) errors.phone = "phoneRequired";
  else if (!nepalMobile(values.phone)) errors.phone = "phoneInvalid";

  if (values.consent !== "yes") errors.consent = "consent";

  if (Object.keys(errors).length > 0) return { status: "invalid", attempt, errors, values };

  // TODO(backend): create the appointment request securely. Until then, nothing leaves this function.
  return { status: "preview", attempt };
}
