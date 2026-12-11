import type { ComponentProps, ReactNode } from "react";
import { controlClasses, labelClasses } from "@/components/ui/field";

/**
 * Accessible form fields: visible label, optional hint, and an error message that is
 * linked with aria-describedby and flagged with aria-invalid. No hooks, so these work
 * in Server and Client Components.
 */

const hintClasses = "mt-1 block text-sm text-stone-600";
const errorClasses = "mt-1 block font-semibold text-error";
const errorBorder = "border-error";

/** id of the element the error summary should link to for a field. */
export function fieldId(name: string, firstOption?: string) {
  return firstOption ? `f-${name}-${firstOption}` : `f-${name}`;
}

function describedBy(name: string, hint?: ReactNode, error?: string) {
  const ids = [hint ? `f-${name}-hint` : "", error ? `f-${name}-error` : ""].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

function Hint({ name, children }: { name: string; children?: ReactNode }) {
  return children ? (
    <span id={`f-${name}-hint`} className={hintClasses}>
      {children}
    </span>
  ) : null;
}

function ErrorText({ name, error }: { name: string; error?: string }) {
  return error ? (
    <span id={`f-${name}-error`} className={errorClasses}>
      {error}
    </span>
  ) : null;
}

type BaseProps = {
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  /** Text shown after the label for optional fields, e.g. "(optional)". */
  optionalLabel?: string;
};

export function TextField({
  name,
  label,
  hint,
  error,
  optionalLabel,
  className = "",
  ...input
}: BaseProps & Omit<ComponentProps<"input">, "name" | "id">) {
  return (
    <div className={className}>
      <label htmlFor={fieldId(name)} className={labelClasses}>
        {label}
        {optionalLabel && <span className="font-normal text-stone-600"> {optionalLabel}</span>}
      </label>
      <Hint name={name}>{hint}</Hint>
      <ErrorText name={name} error={error} />
      <input
        id={fieldId(name)}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, hint, error)}
        className={`${controlClasses} ${error ? errorBorder : ""}`}
        {...input}
      />
    </div>
  );
}

export function SelectField({
  name,
  label,
  hint,
  error,
  children,
  defaultValue,
}: BaseProps & { children: ReactNode; defaultValue?: string }) {
  return (
    <div>
      <label htmlFor={fieldId(name)} className={labelClasses}>
        {label}
      </label>
      <Hint name={name}>{hint}</Hint>
      <ErrorText name={name} error={error} />
      <select
        id={fieldId(name)}
        name={name}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, hint, error)}
        className={`${controlClasses} ${error ? errorBorder : ""}`}
      >
        {children}
      </select>
    </div>
  );
}

export function RadioGroup({
  name,
  label,
  hint,
  error,
  options,
  defaultValue,
  inline = false,
}: BaseProps & {
  options: readonly { value: string; label: string }[];
  defaultValue?: string;
  inline?: boolean;
}) {
  return (
    <fieldset aria-describedby={describedBy(name, hint, error)}>
      <legend className={labelClasses}>{label}</legend>
      <Hint name={name}>{hint}</Hint>
      <ErrorText name={name} error={error} />
      <div className={`mt-2 grid gap-2 ${inline ? "sm:grid-cols-2" : ""}`}>
        {options.map((o) => (
          <label
            key={o.value}
            htmlFor={fieldId(name, o.value)}
            className={`flex min-h-tap cursor-pointer items-center gap-3 rounded-control border-[1.5px] bg-paper px-3.5 py-2 has-checked:border-primary has-checked:bg-primary-tint ${error ? errorBorder : "border-stone-200"}`}
          >
            <input
              type="radio"
              id={fieldId(name, o.value)}
              name={name}
              value={o.value}
              defaultChecked={defaultValue === o.value}
              className="size-5 shrink-0 accent-[var(--primary)]"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function CheckboxField({
  name,
  label,
  error,
  defaultChecked,
  children,
}: Omit<BaseProps, "hint" | "optionalLabel"> & { defaultChecked?: boolean; children?: ReactNode }) {
  return (
    <div>
      <ErrorText name={name} error={error} />
      <div className="mt-1 flex gap-3">
        <input
          type="checkbox"
          id={fieldId(name)}
          name={name}
          value="yes"
          defaultChecked={defaultChecked}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `f-${name}-error` : undefined}
          className="mt-1 size-5 shrink-0 accent-[var(--primary)]"
        />
        <div>
          <label htmlFor={fieldId(name)} className="block">
            {label}
          </label>
          {children}
        </div>
      </div>
    </div>
  );
}
