"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { requestCallback } from "@/app/[lang]/contact/actions";
import { CheckboxField, RadioGroup, TextField, fieldId } from "@/components/forms/fields";
import { ErrorSummary, PreviewDone } from "@/components/forms/form-feedback";
import { buttonClasses } from "@/components/ui/button-link";
import { callbackFields, callLanguages, type CallbackField, type CallbackState } from "@/lib/forms/callback";
import { timesOfDay } from "@/lib/forms/validation";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

const initialState: CallbackState = { status: "idle", attempt: 0 };

/** Language names are shown in their own script, whatever the page language. */
const languageNames: Record<(typeof callLanguages)[number], string> = { ne: "नेपाली", en: "English" };

export function CallbackForm({
  defaultLanguage,
  privacyHref,
  t,
}: {
  defaultLanguage: (typeof callLanguages)[number];
  privacyHref: string;
  t: { contact: Dictionary["contact"]; forms: Dictionary["forms"]; consentLink: string };
}) {
  const [state, formAction, pending] = useActionState(requestCallback, initialState);
  const [dismissed, setDismissed] = useState(0);
  const { contact, forms } = t;
  const c = contact.callback;

  if (state.status === "preview" && state.attempt !== dismissed) {
    return <PreviewDone {...forms.previewDone} onAgain={() => setDismissed(state.attempt)} />;
  }

  const values: Partial<Record<CallbackField, string>> =
    state.status === "invalid" ? state.values : { language: defaultLanguage };
  const errors = state.status === "invalid" ? state.errors : {};
  const message = (field: CallbackField) => {
    const key = errors[field];
    return key ? contact.errors[key] : undefined;
  };
  const summary = callbackFields.flatMap((field) => {
    const msg = message(field);
    if (!msg) return [];
    const first = field === "time" ? timesOfDay[0] : field === "language" ? callLanguages[0] : undefined;
    return [{ href: `#${fieldId(field, first)}`, message: msg }];
  });

  return (
    // noValidate: the server checks everything and returns clear, translated messages.
    <form action={formAction} noValidate key={state.attempt} className="grid gap-6">
      {summary.length > 0 && <ErrorSummary title={forms.errorSummary} errors={summary} attempt={state.attempt} />}

      <TextField name="name" label={c.name} autoComplete="name" defaultValue={values.name} error={message("name")} />
      <TextField
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        label={c.phone}
        hint={forms.phoneHint}
        defaultValue={values.phone}
        error={message("phone")}
        className="max-w-sm"
      />
      <RadioGroup
        name="time"
        label={c.time}
        defaultValue={values.time}
        error={message("time")}
        options={timesOfDay.map((v) => ({ value: v, label: forms.time[v] }))}
      />
      <RadioGroup
        name="language"
        label={c.language}
        inline
        defaultValue={values.language}
        error={message("language")}
        options={callLanguages.map((v) => ({ value: v, label: languageNames[v] }))}
      />
      <CheckboxField name="consent" label={c.consent} defaultChecked={values.consent === "yes"} error={message("consent")}>
        <Link href={privacyHref} className="mt-1 inline-block text-sm font-semibold text-primary underline">
          {t.consentLink}
        </Link>
      </CheckboxField>
      <div>
        <button type="submit" disabled={pending} className={buttonClasses("primary", "w-full sm:w-auto disabled:opacity-70")}>
          {pending ? forms.sending : c.submit}
        </button>
      </div>
    </form>
  );
}
