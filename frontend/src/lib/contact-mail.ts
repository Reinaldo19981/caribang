import { createTransport } from "nodemailer";
import { CONTACT_INBOX } from "@/lib/contact";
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
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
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

export async function sendContactEmail(email: ContactEmail, localPreview: boolean) {
  rememberContactEmail(email.html);

  if (localPreview) {
    await sendWithSmtp(email, LOCAL_CATCHER);
    return;
  }

  const smtpHost = env("CONTACT_SMTP_HOST");
  const smtpUser = env("CONTACT_SMTP_USER");
  const smtpPass = env("CONTACT_SMTP_PASS");
  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(env("CONTACT_SMTP_PORT") || "587");
    await sendWithSmtp(email, { host: smtpHost, port, user: smtpUser, pass: smtpPass });
    return;
  }

  await sendWithMx(email);
}
