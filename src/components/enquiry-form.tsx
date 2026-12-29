"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/contact/actions";
import { enquiryTopics, site } from "@/lib/site";

const roles = [
  "Architect",
  "Interior designer",
  "Developer or hotel owner",
  "Contractor",
  "Homeowner",
  "Other",
];

export function EnquiryForm() {
  const params = useSearchParams();
  const [state, action, pending] = useActionState<EnquiryState, FormData>(
    sendEnquiry,
    { status: "idle" },
  );
  const statusRef = useRef<HTMLDivElement>(null);

  const topicParam = params.get("topic") ?? "";
  const v = state.values ?? {};
  const topic =
    v.topic ??
    (enquiryTopics.some((t) => t.value === topicParam)
      ? topicParam
      : "general");
  const stone = v.stone ?? params.get("stone") ?? "";
  const mail = `mailto:${site.emails.map((e) => e.address).join(",")}`;

  // Move focus to the outcome so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="joint-t joint-b py-10 outline-none"
      >
        <h2 className="font-serif text-heading">Enquiry sent</h2>
        <p className="mt-3 max-w-[48ch] text-ink-2">
          Thank you. One of the partners will reply by email. If it is urgent,
          call{" "}
          <a className="link text-ink" href={site.phone.href}>
            {site.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="grid gap-6">
      {(state.status === "unconfigured" ||
        state.status === "failed" ||
        state.status === "invalid") && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="border-s-2 border-danger bg-white/40 px-5 py-4 text-small outline-none"
        >
          {state.status === "invalid" && (
            <p className="font-medium">
              Check the highlighted fields and send again.
            </p>
          )}
          {state.status === "unconfigured" && (
            <>
              <p className="font-medium">
                This form is not connected to our inbox yet, so nothing was
                sent.
              </p>
              <p className="mt-1 text-ink-2">
                Your message is still in the form.{" "}
                <a className="link text-ink" href={mail}>
                  Email us
                </a>{" "}
                or call{" "}
                <a className="link text-ink" href={site.phone.href}>
                  {site.phone.display}
                </a>
                .
              </p>
            </>
          )}
          {state.status === "failed" && (
            <>
              <p className="font-medium">Unable to send the enquiry.</p>
              <p className="mt-1 text-ink-2">
                Your message is still in the form. Try again in a minute, or{" "}
                <a className="link text-ink" href={mail}>
                  email us
                </a>{" "}
                directly.
              </p>
            </>
          )}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={err.name}>
          <input
            className="field"
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v.name}
            aria-invalid={!!err.name}
            aria-describedby={err.name ? "name-error" : undefined}
          />
        </Field>
        <Field label="Email" name="email" error={err.email}>
          <input
            className="field"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="name@example.com"
            required
            defaultValue={v.email}
            aria-invalid={!!err.email}
            aria-describedby={err.email ? "email-error" : undefined}
          />
        </Field>
        <Field label="Phone" name="phone" optional>
          <input
            className="field"
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={v.phone}
          />
        </Field>
        <Field label="Practice or company" name="company" optional>
          <input
            className="field"
            id="company"
            name="company"
            autoComplete="organization"
            defaultValue={v.company}
          />
        </Field>
        <Field label="You are" name="role" optional>
          <select
            className="field"
            id="role"
            name="role"
            defaultValue={v.role ?? ""}
          >
            <option value="">Choose one</option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field label="This is about" name="topic">
          <select
            className="field"
            id="topic"
            name="topic"
            defaultValue={topic}
            key={topic}
          >
            {enquiryTopics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Stone or catalogue code"
        name="stone"
        optional
        hint="For example Kota Blue, or MM 071"
      >
        <input
          className="field"
          id="stone"
          name="stone"
          defaultValue={stone}
          key={stone}
          aria-describedby="stone-hint"
        />
      </Field>

      <Field
        label="The project"
        name="message"
        error={err.message}
        hint="Where it is, the area in square metres or feet, and when you need it"
      >
        <textarea
          className="field"
          id="message"
          name="message"
          required
          defaultValue={v.message}
          aria-invalid={!!err.message}
          aria-describedby={
            err.message ? "message-error message-hint" : "message-hint"
          }
        />
      </Field>

      {/* Honeypot. Hidden from people and from assistive technology. */}
      <div
        aria-hidden
        className="absolute -start-[9999px] h-0 w-0 overflow-hidden"
      >
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-solid" disabled={pending}>
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-caption text-ink-3">
          We use these details only to reply to you.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  optional,
  hint,
  error,
  children,
}: {
  label: string;
  name: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="flex items-baseline justify-between gap-4 text-small font-medium"
      >
        {label}
        {optional && (
          <span className="text-caption font-normal text-ink-3">Optional</span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {hint && (
        <p id={`${name}-hint`} className="mt-1.5 text-caption text-ink-3">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${name}-error`}
          className="mt-1.5 text-caption font-medium text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
}
