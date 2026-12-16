"use client";

import { useActionState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import { submitContact, type ContactField, type ContactState } from "@/app/actions";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { buttonVariants } from "@/components/ui/Button";

const initialState: ContactState = {
  status: "idle",
  message: "",
  errors: {},
  values: { name: "", company: "", contact: "", need: "", message: "" },
};

const inputClass =
  "w-full rounded-lg border border-mist-200 bg-white px-4 py-3 text-sm text-ink-800 shadow-sm transition-colors placeholder:text-ink-500/60 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

const FIELD_ORDER: ContactField[] = ["name", "company", "contact", "need", "message"];

function FieldError({ field, errors }: { field: ContactField; errors: Partial<Record<ContactField, string>> }) {
  const message = errors[field];
  if (!message) return null;
  return (
    <p id={`${field}-error`} className="mt-1.5 text-xs font-medium text-accent-600">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const { form } = site.contact;
  const { errors, values } = state;
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status !== "error") return;
    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (!firstInvalid) return;
    formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
  }, [state.status, errors]);

  return (
    <>
      <form
        key={state.status === "success" ? "sent" : "editing"}
        ref={formRef}
        action={formAction}
        noValidate
        className="space-y-5"
      >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-800">
            {form.nameLabel} <span className="text-accent-600">*</span>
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
            className={cn(inputClass, errors.name && "border-accent-600")}
          />
          <FieldError field="name" errors={errors} />
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-ink-800">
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
            className={cn(inputClass, errors.company && "border-accent-600")}
          />
          <FieldError field="company" errors={errors} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-detail" className="mb-1.5 block text-sm font-medium text-ink-800">
          {form.contactLabel} <span className="text-accent-600">*</span>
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
          className={cn(inputClass, errors.contact && "border-accent-600")}
        />
        <FieldError field="contact" errors={errors} />
      </div>

      <div>
        <label htmlFor="need" className="mb-1.5 block text-sm font-medium text-ink-800">
          {form.needLabel} <span className="text-accent-600">*</span>
        </label>
        <select
          id="need"
          name="need"
          required
          defaultValue={values.need}
          aria-invalid={errors.need ? true : undefined}
          aria-describedby={errors.need ? "need-error" : undefined}
          className={cn(inputClass, errors.need && "border-accent-600")}
        >
          {form.needOptions.map((option) => (
            <option key={option.value} value={option.value} disabled={option.value === ""}>
              {option.label}
            </option>
          ))}
        </select>
        <FieldError field="need" errors={errors} />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-800">
          {form.messageLabel} <span className="text-accent-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClass, "resize-y", errors.message && "border-accent-600")}
        />
        <FieldError field="message" errors={errors} />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className={buttonVariants({ size: "lg" })}>
          {pending ? form.sendingLabel : form.submitLabel}
        </button>
      </div>
      </form>

      <div role="status" aria-live="polite" className="mt-5 min-h-6">
        {state.status === "success" ? (
          <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p>{state.message}</p>
              {state.whatsappUrl ? (
                <a
                  href={state.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Lanjutkan via WhatsApp
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
        {state.status === "error" ? (
          <div className="flex items-start gap-2 rounded-lg border border-accent-600/20 bg-accent-600/5 p-4 text-sm text-accent-700">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{state.message}</p>
          </div>
        ) : null}
      </div>
    </>
  );
}
