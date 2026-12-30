import { CONTACT_INBOX, type ContactSubmission } from "@/lib/contact";
import { SITE_ORIGIN } from "@/lib/seo";

export const CONTACT_EMAIL_LOGO_PATH =
  "/__l5e/assets-v1/d8fe3c96-a786-46a4-bd09-f97db5827dcf/caribang-woordmerk-wit.png";
export const CONTACT_EMAIL_LOGO_URL = `${SITE_ORIGIN}${CONTACT_EMAIL_LOGO_PATH}`;

export type ContactEmail = {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
};

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildContactEmail(
  submission: Pick<ContactSubmission, "name" | "email" | "message">,
  logoUrl = CONTACT_EMAIL_LOGO_URL,
): ContactEmail {
  const name = submission.name.trim();
  const email = submission.email.trim();
  const message = submission.message.trim();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  return {
    to: CONTACT_INBOX,
    replyTo: email,
    subject: `Caribang contact from ${name}`,
    text: [`Name: ${name}`, `Email: ${email}`, "", message].join("\n"),
    html: `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f3f3f3;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f3f3;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;background:#ffffff;">
            <tr>
              <td align="center" style="background:#111111;padding:28px 24px;">
                <img src="${escapeHtml(logoUrl)}" alt="Caribang" width="180" style="display:block;width:180px;height:auto;border:0;" />
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 32px;font-family:Helvetica,Arial,sans-serif;color:#1a1a1a;">
                <p style="margin:0 0 24px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#666666;">New contact message</p>
                <p style="margin:0 0 18px;font-size:15px;line-height:1.5;">
                  <span style="display:block;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#666666;">Name</span>
                  ${safeName}
                </p>
                <p style="margin:0 0 18px;font-size:15px;line-height:1.5;">
                  <span style="display:block;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#666666;">Email</span>
                  <a href="mailto:${safeEmail}" style="color:#1a1a1a;text-decoration:underline;">${safeEmail}</a>
                </p>
                <p style="margin:0;font-size:15px;line-height:1.6;">
                  <span style="display:block;margin-bottom:6px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#666666;">Message</span>
                  ${safeMessage}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}
