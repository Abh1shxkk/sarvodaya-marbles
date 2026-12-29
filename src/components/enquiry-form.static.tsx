"use client";

import { Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { enquiryTopics, site } from "@/lib/site";

/**
 * The enquiry form for static hosting (GitHub Pages), where no server exists to
 * send mail. It writes the enquiry into the visitor's own email app instead, and
 * says so before they press the button. The server-backed form in
 * enquiry-form.tsx replaces this one on any host that can run it.
 */
export function EnquiryForm() {
  const params = useSearchParams();
  const topicParam = params.get("topic") ?? "";
  const [error, setError] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (get("message").length < 10) {
      setError("Tell us a little about the project, in a sentence or two");
      e.currentTarget.querySelector<HTMLTextAreaElement>("#message")?.focus();
      return;
    }
    setError("");
    const topic =
      enquiryTopics.find((t) => t.value === get("topic"))?.label ?? "General";
    const body = [
      ...(get("name") ? [`Name: ${get("name")}`] : []),
      ...(get("phone") ? [`Phone: ${get("phone")}`] : []),
      ...(get("company") ? [`Practice or company: ${get("company")}`] : []),
      `About: ${topic}`,
      ...(get("stone") ? [`Stone: ${get("stone")}`] : []),
      "",
      get("message"),
    ].join("\n");
    const to = site.emails.map((m) => m.address).join(",");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Website enquiry: ${topic}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      <p className="flex gap-3 border-s-2 border-accent bg-white/40 px-5 py-4 text-small">
        <Mail aria-hidden className="icon mt-0.5 text-accent" />
        <span>
          This form opens your own email app with the enquiry written out, ready
          for you to send. Nothing is sent from this page.
        </span>
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name">
          <input className="field" id="name" name="name" autoComplete="name" />
        </Field>
        <Field label="Phone" name="phone" optional>
          <input
            className="field"
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </Field>
        <Field label="Practice or company" name="company" optional>
          <input
            className="field"
            id="company"
            name="company"
            autoComplete="organization"
          />
        </Field>
        <Field label="This is about" name="topic">
          <select
            className="field"
            id="topic"
            name="topic"
            defaultValue={
              enquiryTopics.some((t) => t.value === topicParam)
                ? topicParam
                : "general"
            }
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
          defaultValue={params.get("stone") ?? ""}
          aria-describedby="stone-hint"
        />
      </Field>
      <Field
        label="The project"
        name="message"
        error={error}
        hint="Where it is, the area in square metres or feet, and when you need it"
      >
        <textarea
          className="field"
          id="message"
          name="message"
          required
          aria-invalid={!!error}
          aria-describedby={
            error ? "message-error message-hint" : "message-hint"
          }
        />
      </Field>
      <div>
        <button type="submit" className="btn btn-solid">
          Open in my email app
        </button>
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
          role="alert"
          className="mt-1.5 text-caption font-medium text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
}
