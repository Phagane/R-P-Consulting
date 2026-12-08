"use client";

import { useRef, useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { site } from "@/config/site";
import { services } from "@/content/services";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (!name) errors.name = "Enter your name so we know who to reply to.";
  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter an email address like name@company.com.";
  if (message.length < 10) errors.message = "Tell us a little about your project (at least 10 characters).";
  return errors;
}

const fieldBase =
  "mt-2 block w-full min-h-12 rounded-md border bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-stone/70 transition-colors duration-150 focus:border-neutral-700 focus:outline-none focus-visible:outline-neutral-500";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const errorEntries = Object.entries(errors) as [keyof Errors, string][];

  function onBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    // Validate a field once the visitor leaves it — but only clear/refresh errors already shown,
    // so we don't nag before they've tried to submit.
    const key = e.target.name as keyof Errors;
    if (!(key in errors)) return;
    const fd = new FormData(e.target.form!);
    const next = validate(fd);
    setErrors((prev) => {
      const copy = { ...prev };
      if (next[key]) copy[key] = next[key];
      else delete copy[key];
      return copy;
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setServerMsg("");

    if (Object.keys(found).length) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    if (data.get("_honey")) return; // spam honeypot

    if (!site.formEmail) {
      setStatus("error");
      setServerMsg(
        `The contact form isn't connected yet. Please email us at ${site.contact.email} in the meantime.`,
      );
      return;
    }

    setStatus("submitting");
    try {
      const fields = Object.fromEntries(data) as Record<string, string>;
      const res = await fetch(`https://formsubmit.co/ajax/${site.formEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...fields,
          // How the enquiry email looks: a subject line, a tidy table, and Reply goes to the visitor.
          _subject: `New website enquiry from ${fields.name}${fields.company ? ` (${fields.company})` : ""}`,
          _template: "table",
          _replyto: fields.email,
        }),
      });
      const result = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(result.success) !== "true") throw new Error(String(res.status));
      form.reset();
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("error");
      setServerMsg(
        `We couldn't send your message just now. Please try again, or email us at ${site.contact.email}.`,
      );
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-neutral-600/30 bg-neutral-50 p-8 text-neutral-900"
      >
        <CircleCheck className="h-8 w-8 text-neutral-700" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-medium">Thank you, your message is on its way.</h3>
        <p className="mt-2 text-stone">A consultant will get back to you within one business day.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-black mt-6">
          Send another message
        </button>
      </div>
    );
  }

  const invalid = (k: keyof Errors) => (errors[k] ? "border-red-600" : "border-neutral-200");

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-describedby="form-required-note">
      {errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-md border border-red-600/40 bg-red-50 p-5 text-red-800"
        >
          <p className="flex items-center gap-2 font-semibold">
            <CircleAlert className="h-5 w-5" aria-hidden="true" />
            Please fix {errorEntries.length === 1 ? "this" : `these ${errorEntries.length}`} before sending:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            {errorEntries.map(([k, msg]) => (
              <li key={k}>
                <a href={`#field-${k}`} className="underline underline-offset-2">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p id="form-required-note" className="text-sm text-stone">
        Fields marked <span aria-hidden="true" className="text-red-700">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {/* Honeypot — hidden from people, catches bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="field-name" className="font-heading text-sm font-medium text-neutral-900">
            Full name <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input
            id="field-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            onBlur={onBlur}
            className={`${fieldBase} ${invalid("name")}`}
          />
          {errors.name && (
            <p id="err-name" className="mt-2 text-sm text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="field-email" className="font-heading text-sm font-medium text-neutral-900">
            Work email <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            onBlur={onBlur}
            className={`${fieldBase} ${invalid("email")}`}
          />
          {errors.email && (
            <p id="err-email" className="mt-2 text-sm text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="field-company" className="font-heading text-sm font-medium text-neutral-900">
            Company
          </label>
          <input
            id="field-company"
            name="company"
            type="text"
            autoComplete="organization"
            className={`${fieldBase} border-neutral-200`}
          />
        </div>

        <div>
          <label htmlFor="field-phone" className="font-heading text-sm font-medium text-neutral-900">
            Phone
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={`${fieldBase} border-neutral-200`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="field-interest" className="font-heading text-sm font-medium text-neutral-900">
          What can we help with?
        </label>
        <select id="field-interest" name="interest" className={`${fieldBase} cursor-pointer border-neutral-200`} defaultValue="">
          <option value="">Choose a service (optional)</option>
          {services.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="field-message" className="font-heading text-sm font-medium text-neutral-900">
          Your message <span aria-hidden="true" className="text-red-700">*</span>
        </label>
        <textarea
          id="field-message"
          name="message"
          rows={5}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "err-message hint-message" : "hint-message"}
          onBlur={onBlur}
          className={`${fieldBase} resize-y ${invalid("message")}`}
        />
        <p id="hint-message" className="mt-2 text-sm text-stone">
          A few lines about your goals, timeline or current setup is plenty.
        </p>
        {errors.message && (
          <p id="err-message" className="mt-1 text-sm text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && serverMsg && (
        <p role="alert" className="flex items-start gap-2 rounded-md bg-red-50 p-4 text-red-800">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          {serverMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-black w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
