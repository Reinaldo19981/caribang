import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_INBOX, parseContactSubmission } from "@/lib/contact";
import { buildContactEmail } from "@/lib/contact-email";
import { readLastContactEmailHtml, sendContactEmail } from "@/lib/contact-mail";

function isLocalPreview(request: Request) {
  const host = new URL(request.url).hostname;
  return host === "127.0.0.1" || host === "localhost";
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!isLocalPreview(request)) {
          return new Response("Not found.", { status: 404 });
        }
        const html = readLastContactEmailHtml();
        if (!html) {
          return new Response("No contact email has been sent yet.", { status: 404 });
        }
        return new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      },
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

        const email = buildContactEmail(submission);
        try {
          const via = await sendContactEmail(email, submission, request, isLocalPreview(request));
          return Response.json({ ok: true, to: CONTACT_INBOX, via });
        } catch (error) {
          console.error("Contact email could not be sent.", error);
          return Response.json(
            {
              ok: false,
              error: "The message could not be sent. Please email us directly.",
              detail: error instanceof Error ? error.message : String(error),
            },
            { status: 502 },
          );
        }
      },
    },
  },
});
