import { createTransport } from "nodemailer";
import { CONTACT_INBOX, type ContactSubmission } from "@/lib/contact";
import type { ContactEmail } from "@/lib/contact-email";

const LOCAL_CATCHER = { host: "127.0.0.1", port: 2525 };

let lastContactEmailHtml: string | null = null;

export function rememberContactEmail(html: string) {
  lastContactEmailHtml = html;
}

export function readLastContactEmailHtml() {
  return lastContactEmailHtml;
}

function env(name: string) {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : "";
}

async function sendWithSmtp(
  email: ContactEmail,
  options: { host: string; port: number; user?: string; pass?: string },
) {
  const transporter = createTransport({
    host: options.host,
    port: options.port,
    secure: options.port === 465,
    auth: options.user && options.pass ? { user: options.user, pass: options.pass } : undefined,
    ignoreTLS: !options.user,
    tls: { rejectUnauthorized: false },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  await transporter.sendMail({
    from: `Caribang <${CONTACT_INBOX}>`,
    to: email.to,
    replyTo: email.replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
}

async function sendWithMx(email: ContactEmail) {
  const hosts = ["mx1.mijndomein.nl", "mx2.mijndomein.nl"];
  let lastError: unknown;
  for (const host of hosts) {
    try {
      await sendWithSmtp(email, { host, port: 25 });
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("The inbox mail server did not accept the message.");
}

async function sendWithFormSubmit(email: ContactEmail, submission: Pick<ContactSubmission, "name" | "email" | "message">) {
  const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INBOX}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: "https://caribang.com",
      Referer: "https://caribang.com/contact",
    },
    body: JSON.stringify({
      name: submission.name,
      email: submission.email,
      message: submission.message,
      _replyto: submission.email,
      _subject: email.subject,
      _template: "box",
      _captcha: "false",
    }),
  });
  const payload = (await response.json().catch(() => null)) as { success?: boolean | string } | null;
  if (!response.ok || payload?.success === false || payload?.success === "false") {
    throw new Error("FormSubmit did not accept the contact email.");
  }
}

async function sendWithNetlifyForm(
  request: Request,
  submission: Pick<ContactSubmission, "name" | "email" | "message">,
) {
  const origin = new URL(request.url).origin;
  const body = new URLSearchParams({
    "form-name": "contact",
    name: submission.name,
    email: submission.email,
    message: submission.message,
  });
  const response = await fetch(`${origin}/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) {
    throw new Error("The site form did not accept the contact message.");
  }
}

export async function sendContactEmail(
  email: ContactEmail,
  submission: Pick<ContactSubmission, "name" | "email" | "message">,
  request: Request,
  localPreview: boolean,
) {
  rememberContactEmail(email.html);

  if (localPreview) {
    await sendWithSmtp(email, LOCAL_CATCHER);
    return "local";
  }

  const smtpHost = env("CONTACT_SMTP_HOST");
  const smtpUser = env("CONTACT_SMTP_USER");
  const smtpPass = env("CONTACT_SMTP_PASS");
  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(env("CONTACT_SMTP_PORT") || "587");
    await sendWithSmtp(email, { host: smtpHost, port, user: smtpUser, pass: smtpPass });
    return "smtp";
  }

  const errors: unknown[] = [];
  try {
    await sendWithMx(email);
    return "mx";
  } catch (error) {
    errors.push(error);
  }

  try {
    await sendWithSmtp(email, { host: "smtp.mijndomein.nl", port: 587 });
    return "smtp587";
  } catch (error) {
    errors.push(error);
  }

  try {
    await sendWithFormSubmit(email, submission);
    return "formsubmit";
  } catch (error) {
    errors.push(error);
  }

  const detail = errors
    .map((error) => (error instanceof Error ? error.message : String(error)))
    .join(" | ");
  throw new Error(detail || "The contact email could not be sent.");
}
