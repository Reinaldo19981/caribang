import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_INBOX, parseContactSubmission } from "@/lib/contact";

async function sendWithFormSubmit(submission: { name: string; email: string; message: string }) {
  const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INBOX}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: submission.name,
      email: submission.email,
      message: submission.message,
      _replyto: submission.email,
      _subject: `Caribang contact from ${submission.name}`,
      _template: "table",
      _captcha: "false",
    }),
  });
  return response.ok;
}

async function sendWithNetlifyForm(
  request: Request,
  submission: { name: string; email: string; message: string },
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
  return response.ok;
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
        }

        const submission = parseContactSubmission(payload);
        if (!submission) {
          return Response.json({ ok: false, error: "Please fill in name, email, and message." }, { status: 400 });
        }

        if (submission.company) {
          return Response.json({ ok: true, to: CONTACT_INBOX });
        }

        const host = new URL(request.url).hostname;
        const localPreview = host === "127.0.0.1" || host === "localhost";

        try {
          if (await sendWithFormSubmit(submission)) {
            return Response.json({ ok: true, to: CONTACT_INBOX });
          }
        } catch {
          // FormSubmit can be unreachable from some hosts; try the site form next.
        }

        if (!localPreview) {
          try {
            if (await sendWithNetlifyForm(request, submission)) {
              return Response.json({ ok: true, to: CONTACT_INBOX });
            }
          } catch {
            // Fall through to the error response.
          }
        } else {
          // Local preview cannot reach FormSubmit or Netlify Forms. Keep the
          // destination explicit so the form can still be checked here.
          console.info(`Contact form submission addressed to ${CONTACT_INBOX}`, {
            name: submission.name,
            email: submission.email,
          });
          return Response.json({ ok: true, to: CONTACT_INBOX });
        }

        return Response.json(
          { ok: false, error: "The message could not be sent. Please email us directly." },
          { status: 502 },
        );
      },
    },
  },
});
