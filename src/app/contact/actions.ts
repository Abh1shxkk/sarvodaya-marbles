"use server";

import { enquiryTopics, site } from "@/lib/site";

export type EnquiryState = {
  status: "idle" | "sent" | "invalid" | "unconfigured" | "failed";
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: Record<string, string>;
};

const text = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "").trim().slice(0, max);

/**
 * Sends an enquiry by email through Resend (https://resend.com).
 * Needs RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM in the environment; see docs/CONFIGURATION.md.
 * Until those are set it reports "unconfigured" so the page can say so honestly.
 */
export async function sendEnquiry(
  _prev: EnquiryState,
  form: FormData,
): Promise<EnquiryState> {
  const values = {
    name: text(form.get("name"), 120),
    email: text(form.get("email"), 200),
    phone: text(form.get("phone"), 40),
    company: text(form.get("company"), 160),
    role: text(form.get("role"), 60),
    topic: text(form.get("topic"), 40),
    stone: text(form.get("stone"), 160),
    message: text(form.get("message"), 5000),
  };

  // Honeypot: real visitors never see or fill this field.
  if (text(form.get("website"), 200)) return { status: "sent" };

  const errors: EnquiryState["errors"] = {};
  if (!values.name) errors.name = "Enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email =
      "Enter an email address we can reply to, like name@example.com";
  if (values.message.length < 10)
    errors.message = "Tell us a little about the project, in a sentence or two";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM;
  if (!key || !to || !from) return { status: "unconfigured", values };

  const topic =
    enquiryTopics.find((t) => t.value === values.topic)?.label ?? "General";
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    ...(values.phone ? [`Phone: ${values.phone}`] : []),
    ...(values.company ? [`Practice or company: ${values.company}`] : []),
    ...(values.role ? [`Role: ${values.role}`] : []),
    `About: ${topic}`,
    ...(values.stone ? [`Stone: ${values.stone}`] : []),
    "",
    values.message,
    "",
    `Sent from the enquiry form at ${site.url}/contact`,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: values.email,
        subject: `Website enquiry: ${topic} (${values.name})`,
        text: body,
      }),
    });
    if (!res.ok) return { status: "failed", values };
    return { status: "sent" };
  } catch {
    return { status: "failed", values };
  }
}
