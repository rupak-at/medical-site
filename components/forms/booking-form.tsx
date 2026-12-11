"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { requestAppointment } from "@/app/[lang]/book/actions";
import { CheckboxField, RadioGroup, SelectField, TextField, fieldId } from "@/components/forms/fields";
import { ErrorSummary, PreviewDone } from "@/components/forms/form-feedback";
import { buttonClasses } from "@/components/ui/button-link";
import { bookFields, type BookField, type BookState } from "@/lib/forms/book";
import { timesOfDay } from "@/lib/forms/validation";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

const initialState: BookState = { status: "idle", attempt: 0 };

export function BookingForm({
  doctors,
  defaultDoctor,
  minDate,
  maxDate,
  links,
  t,
}: {
  doctors: readonly { slug: string; label: string }[];
  defaultDoctor?: string;
  minDate: string;
  maxDate: string;
  links: { doctors: string; privacy: string };
  t: { book: Dictionary["book"]; forms: Dictionary["forms"]; modes: Dictionary["doctors"]["modes"] };
}) {
  const [state, formAction, pending] = useActionState(requestAppointment, initialState);
  const [dismissed, setDismissed] = useState(0);
  const { book, forms, modes } = t;

  if (state.status === "preview" && state.attempt !== dismissed) {
    return <PreviewDone {...forms.previewDone} onAgain={() => setDismissed(state.attempt)} />;
  }

  const values: Partial<Record<BookField, string>> =
    state.status === "invalid" ? state.values : { doctor: defaultDoctor };
  const errors = state.status === "invalid" ? state.errors : {};
  const message = (field: keyof typeof errors) => {
    const key = errors[field];
    return key ? book.errors[key] : undefined;
  };
  const summary = bookFields.flatMap((field) => {
    const msg = message(field);
    if (!msg) return [];
    const first = field === "mode" ? "clinic" : field === "time" ? timesOfDay[0] : undefined;
    return [{ href: `#${fieldId(field, first)}`, message: msg }];
  });

  return (
    // noValidate: the server checks everything and returns clear, translated messages.
    <form action={formAction} noValidate key={state.attempt} className="grid gap-7">
      {summary.length > 0 && <ErrorSummary title={forms.errorSummary} errors={summary} attempt={state.attempt} />}

      <SelectField
        name="doctor"
        label={book.doctor}
        defaultValue={values.doctor ?? ""}
        error={message("doctor")}
        hint={
          <>
            {book.doctorHint}{" "}
            <Link href={links.doctors} className="font-semibold text-primary underline">
              {book.doctorHintLink}
            </Link>
          </>
        }
      >
        <option value="">{book.doctorChoose}</option>
        {doctors.map((d) => (
          <option key={d.slug} value={d.slug}>
            {d.label}
          </option>
        ))}
      </SelectField>

      <RadioGroup
        name="mode"
        label={book.mode}
        inline
        defaultValue={values.mode}
        error={message("mode")}
        options={[
          { value: "clinic", label: modes.clinic },
          { value: "video", label: modes.video },
        ]}
      />

      <TextField
        name="date"
        type="date"
        label={book.date}
        hint={book.dateHint}
        min={minDate}
        max={maxDate}
        defaultValue={values.date}
        error={message("date")}
        className="max-w-xs"
      />

      <RadioGroup
        name="time"
        label={book.time}
        defaultValue={values.time}
        error={message("time")}
        options={timesOfDay.map((v) => ({ value: v, label: forms.time[v] }))}
      />

      <fieldset className="grid gap-6 border-t border-stone-200 pt-6">
        <legend className="float-left mb-1 w-full">
          <h2 className="text-2xl">{book.patientTitle}</h2>
        </legend>
        <TextField
          name="patientName"
          label={book.patientName}
          hint={book.patientNameHint}
          autoComplete="off"
          defaultValue={values.patientName}
          error={message("patientName")}
        />
        <TextField
          name="bookerName"
          label={book.bookerName}
          optionalLabel={forms.optional}
          autoComplete="name"
          defaultValue={values.bookerName}
          error={message("bookerName")}
        />
        <TextField
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          label={book.phone}
          hint={forms.phoneHint}
          defaultValue={values.phone}
          error={message("phone")}
          className="max-w-sm"
        />
      </fieldset>

      <p className="rounded-card bg-rice p-4 text-sm">{book.payment}</p>

      <CheckboxField
        name="consent"
        label={book.consent}
        defaultChecked={values.consent === "yes"}
        error={message("consent")}
      >
        <Link href={links.privacy} className="mt-1 inline-block text-sm font-semibold text-primary underline">
          {book.consentLink}
        </Link>
      </CheckboxField>

      <div>
        <button type="submit" disabled={pending} className={buttonClasses("primary", "w-full sm:w-auto disabled:opacity-70")}>
          {pending ? forms.sending : book.submit}
        </button>
      </div>
    </form>
  );
}
