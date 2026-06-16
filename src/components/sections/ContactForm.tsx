"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { formContent, formOptions } from "@/data/site";
import { ButtonSubmit } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/icons/ArrowIcon";
import { cn } from "@/lib/cn";
import {
  ContactFormField,
  ContactFormValues,
  hasContactFormErrors,
  initialContactFormValues,
  validateContactField,
  validateContactForm,
  isContactFormField,
} from "@/utils/contactFormValidation";

const fieldInput =
  "w-full appearance-none rounded-[var(--r-s)] border border-[var(--b1)] bg-[var(--bg-2)] px-[15px] py-[13px] font-body text-[0.91rem] text-[var(--t1)] leading-[18px] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[var(--t3)] focus:border-[var(--gold)] focus:shadow-[0_0_0_3px_rgba(201,151,59,0.1)]";

const fieldLabel =
  "mb-2 block text-[0.78rem] font-semibold tracking-[0.02em] text-[var(--t2)]";

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <span
      id={id}
      className="mt-1.5 block text-[0.75rem] leading-[1.4] text-[#e87060]"
      role="alert"
    >
      {message}
    </span>
  );
}

function getFieldClassName(showError: boolean): string | undefined {
  return showError
    ? "!border-[#e87060] focus:!border-[#e87060] focus:!shadow-[0_0_0_3px_rgba(232,112,96,0.12)]"
    : undefined;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(
    initialContactFormValues,
  );
  const [errors, setErrors] = useState<
    Partial<Record<ContactFormField, string>>
  >({});
  const [touched, setTouched] = useState<
    Partial<Record<ContactFormField, boolean>>
  >({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const valuesRef = useRef(values);

  const shouldShowError = (field: ContactFormField) =>
    Boolean((touched[field] || submitAttempted) && errors[field]);

  const fieldClassName = (field: ContactFormField) =>
    cn(fieldInput, getFieldClassName(shouldShowError(field)));

  const setFieldError = (
    field: ContactFormField,
    nextValues: ContactFormValues,
  ) => {
    setErrors((prevErrors) => {
      const message = validateContactField(field, nextValues);
      if (message) {
        return { ...prevErrors, [field]: message };
      }
      const rest = { ...prevErrors };
      delete rest[field];
      return rest;
    });
  };

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    const next = { ...valuesRef.current, [field]: value };
    valuesRef.current = next;
    setValues(next);

    if (isContactFormField(field) && (touched[field] || submitAttempted)) {
      setFieldError(field, next);
    }
  };

  const handleBlur = (field: ContactFormField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFieldError(field, valuesRef.current);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setTouched({
      fname: true,
      lname: true,
      email: true,
      vertical: true,
      message: true,
      consent: true,
    });

    if (hasContactFormErrors(nextErrors)) {
      return;
    }

    setSubmitted(true);
    setValues(initialContactFormValues);
    valuesRef.current = initialContactFormValues;
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
  };

  return (
    <div className="rounded-[var(--r-xl)] border border-[var(--b0)] bg-[var(--bg-card)] px-10 py-11 max-md:px-[22px] max-md:py-7">
      <h3 className="mb-7 font-head text-[1.35rem] font-bold">
        {formContent.title}
      </h3>

      <form id="contactForm" noValidate onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
          <div className="mb-5">
            <label htmlFor="fname" className={fieldLabel}>
              First Name *
            </label>
            <input
              type="text"
              id="fname"
              name="fname"
              placeholder="John"
              value={values.fname}
              onChange={(event) => updateField("fname", event.target.value)}
              onBlur={() => handleBlur("fname")}
              className={fieldClassName("fname")}
              aria-invalid={shouldShowError("fname") || undefined}
              aria-describedby={
                shouldShowError("fname") ? "fname-error" : undefined
              }
            />
            {shouldShowError("fname") && (
              <FieldError id="fname-error" message={errors.fname!} />
            )}
          </div>
          <div className="mb-5">
            <label htmlFor="lname" className={fieldLabel}>
              Last Name *
            </label>
            <input
              type="text"
              id="lname"
              name="lname"
              placeholder="Smith"
              value={values.lname}
              onChange={(event) => updateField("lname", event.target.value)}
              onBlur={() => handleBlur("lname")}
              className={fieldClassName("lname")}
              aria-invalid={shouldShowError("lname") || undefined}
              aria-describedby={
                shouldShowError("lname") ? "lname-error" : undefined
              }
            />
            {shouldShowError("lname") && (
              <FieldError id="lname-error" message={errors.lname!} />
            )}
          </div>
        </div>

        <div className="mb-5">
          <label htmlFor="email" className={fieldLabel}>
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="john@company.com"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            onBlur={() => handleBlur("email")}
            className={fieldClassName("email")}
            aria-invalid={shouldShowError("email") || undefined}
            aria-describedby={
              shouldShowError("email") ? "email-error" : undefined
            }
          />
          {shouldShowError("email") && (
            <FieldError id="email-error" message={errors.email!} />
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="company" className={fieldLabel}>
            Company / Brand
          </label>
          <input
            type="text"
            id="company"
            name="company"
            placeholder="Your company name"
            value={values.company}
            onChange={(event) => updateField("company", event.target.value)}
            className={fieldInput}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="telegram" className={fieldLabel}>
            Telegram / Skype Handle
          </label>
          <input
            type="text"
            id="telegram"
            name="telegram"
            placeholder="@yourusername"
            value={values.telegram}
            onChange={(event) => updateField("telegram", event.target.value)}
            className={fieldInput}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="vertical" className={fieldLabel}>
            Vertical / Niche *
          </label>
          <select
            id="vertical"
            name="vertical"
            value={values.vertical}
            onChange={(event) => updateField("vertical", event.target.value)}
            onBlur={() => handleBlur("vertical")}
            className={fieldClassName("vertical")}
            aria-invalid={shouldShowError("vertical") || undefined}
            aria-describedby={
              shouldShowError("vertical") ? "vertical-error" : undefined
            }
          >
            <option value="" disabled>
              Select a vertical…
            </option>
            {formOptions.vertical.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {shouldShowError("vertical") && (
            <FieldError id="vertical-error" message={errors.vertical!} />
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="budget" className={fieldLabel}>
            Monthly Budget (USD)
          </label>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={(event) => updateField("budget", event.target.value)}
            className={fieldInput}
          >
            <option value="" disabled>
              Select budget range…
            </option>
            {formOptions.budget.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-5">
          <label htmlFor="message" className={fieldLabel}>
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell us about your offer, goals, GEOs and any other details that will help us understand your needs…"
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            onBlur={() => handleBlur("message")}
            className={cn(fieldClassName("message"), "min-h-[130px] resize-y")}
            aria-invalid={shouldShowError("message") || undefined}
            aria-describedby={
              shouldShowError("message") ? "message-error" : undefined
            }
          />
          {shouldShowError("message") && (
            <FieldError id="message-error" message={errors.message!} />
          )}
        </div>

        <div className="mb-7 flex items-start gap-2.5">
          <input
            type="checkbox"
            id="consent"
            name="consent"
            checked={values.consent}
            onChange={(event) => updateField("consent", event.target.checked)}
            onBlur={() => handleBlur("consent")}
            className="mt-[3px] w-auto shrink-0 accent-[var(--gold)]"
            aria-invalid={shouldShowError("consent") || undefined}
            aria-describedby={
              shouldShowError("consent") ? "consent-error" : undefined
            }
          />
          <div>
            <label
              htmlFor="consent"
              className="text-[0.8rem] leading-[1.6] font-normal text-[var(--t2)]"
            >
              I agree to the{" "}
              <Link
                href="/privacy-policy"
                className="text-[var(--gold-lt)] no-underline"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms"
                className="text-[var(--gold-lt)] no-underline"
              >
                Terms of Service
              </Link>
              . I consent to Rhine Media processing my data to respond to this
              enquiry.
            </label>
            {shouldShowError("consent") && (
              <FieldError id="consent-error" message={errors.consent!} />
            )}
          </div>
        </div>

        <ButtonSubmit>
          {formContent.submitLabel}
          <ArrowIcon />
        </ButtonSubmit>

        <div
          className={cn(
            "mt-5 hidden rounded-[var(--r-m)] border border-[rgba(60,180,100,0.3)] bg-[rgba(60,180,100,0.1)] px-[22px] py-[18px] text-center text-[0.93rem] text-[#6ee79a]",
            submitted && "block",
          )}
          id="successMsg"
        >
          ✅ &nbsp;{formContent.successMessage}
        </div>
      </form>
    </div>
  );
}
