"use client";

import { useActionState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { submitContact, type ContactField, type ContactState } from "@/app/actions";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

const initialState: ContactState = {
  status: "idle",
  message: "",
  errors: {},
  values: { name: "", company: "", contact: "", need: "", message: "" },
};

const FIELD_ORDER: ContactField[] = ["name", "company", "contact", "need", "message"];
const labelClass = "mb-2 block text-label font-medium text-on-surface";
const requiredMark = (
  <span aria-hidden="true" className="text-error">
    {" "}
    *
  </span>
);

function FieldError({
  field,
  errors,
}: {
  field: ContactField;
  errors: Partial<Record<ContactField, string>>;
}) {
  const message = errors[field];
  if (!message) return null;
  return (
    <p id={`${field}-error`} className="mt-1.5 flex items-start gap-1.5 text-caption text-error">
      <AlertCircle aria-hidden="true" className="mt-px h-4 w-4 shrink-0" strokeWidth={1.75} />
      <span>{message}</span>
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const { form } = site.contact;
  const { errors, values } = state;
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "error") {
      const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
      if (!firstInvalid) return;
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state, errors]);

  return (
    <>
      <form
        key={state.status === "success" ? "sent" : "editing"}
        ref={formRef}
        action={formAction}
        noValidate
        aria-busy={pending}
        className="mx-auto w-full max-w-[440px] space-y-4"
      >
        <div>
          <label htmlFor="name" className={labelClass}>
            {form.nameLabel}
            {requiredMark}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="field"
          />
          <FieldError field="name" errors={errors} />
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            {form.companyLabel}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            defaultValue={values.company}
            aria-invalid={errors.company ? true : undefined}
            aria-describedby={errors.company ? "company-error" : undefined}
            className="field"
          />
          <FieldError field="company" errors={errors} />
        </div>

        <div>
          <label htmlFor="contact-detail" className={labelClass}>
            {form.contactLabel}
            {requiredMark}
          </label>
          <input
            id="contact-detail"
            name="contact"
            type="text"
            autoComplete="email"
            required
            defaultValue={values.contact}
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={errors.contact ? "contact-error" : undefined}
            className="field"
          />
          <FieldError field="contact" errors={errors} />
        </div>

        <div>
          <label htmlFor="need" className={labelClass}>
            {form.needLabel}
            {requiredMark}
          </label>
          <div className="relative">
            <select
              id="need"
              name="need"
              required
              defaultValue={values.need}
              aria-invalid={errors.need ? true : undefined}
              aria-describedby={errors.need ? "need-error" : undefined}
              className="field"
            >
              {form.needOptions.map((option) => (
                <option key={option.value} value={option.value} disabled={option.value === ""}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-on-surface-variant"
              strokeWidth={1.5}
            />
          </div>
          <FieldError field="need" errors={errors} />
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            {form.messageLabel}
            {requiredMark}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            defaultValue={values.message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="field"
          />
          <FieldError field="message" errors={errors} />
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <Button type="submit" variant="primary" tone="light" disabled={pending} className="mt-2 w-full">
          {pending ? form.sendingLabel : form.submitLabel}
        </Button>
      </form>

      <div role="status" aria-live="polite" className="mx-auto mt-4 w-full max-w-[440px]">
        {!pending && state.status === "success" ? (
          <div className="flex items-start gap-2.5 rounded-md bg-success-container p-4 text-body text-success">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
            <div>
              <p>{state.message}</p>
              {state.whatsappUrl ? (
                <a
                  href={state.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-pill border border-success/30 bg-surface-card px-4 text-button font-medium text-success transition-colors duration-160 ease-system hover:bg-success-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  <span>Lanjutkan via WhatsApp</span>
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
        {!pending && state.status === "error" ? (
          <div className="flex items-start gap-2.5 rounded-md bg-error-container p-4 text-body text-error">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
            <p>{state.message}</p>
          </div>
        ) : null}
      </div>
    </>
  );
}
