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
  options: { host: string; port: number; user?: string; pass?: string; ignoreTLS?: boolean },
) {
  const transporter = createTransport({
    host: options.host,
    port: options.port,
    secure: options.port === 465,
    requireTLS: options.port === 587,
    auth: options.user && options.pass ? { user: options.user, pass: options.pass } : undefined,
    ignoreTLS: Boolean(options.ignoreTLS),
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
    await sendWithSmtp(email, { ...LOCAL_CATCHER, ignoreTLS: true });
    return;
  }

  const smtpHost = env("CONTACT_SMTP_HOST") || "smtp.mijndomein.nl";
  const smtpUser = env("CONTACT_SMTP_USER");
  const smtpPass = env("CONTACT_SMTP_PASS");
  if (smtpUser && smtpPass) {
    const port = Number(env("CONTACT_SMTP_PORT") || "587");
    await sendWithSmtp(email, { host: smtpHost, port, user: smtpUser, pass: smtpPass });
    return;
  }

  await sendWithNetlifyForm(request, submission);
}
