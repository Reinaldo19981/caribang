import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { CONTACT_INBOX } from "@/lib/contact";
import { pageSeo } from "@/lib/seo";

const description =
  "Send Caribang a message about nights, bookings, or this website. You can also email info@caribang.com or DM @caribang on Instagram.";

export const Route = createFileRoute("/contact")({
  head: () => pageSeo("Contact us | Caribang", description, "/contact"),
  component: ContactPage,
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
          message: String(data.get("message") ?? "").trim(),
          company: String(data.get("company") ?? "").trim(),
        }),
      });
      const result = (await response.json()) as { ok?: boolean; to?: string };
      if (!response.ok || !result.ok || result.to !== CONTACT_INBOX) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <CaribangPageLayout title="Contact" description={description} hideHeader>
      <section className="ade-gutter pb-36 pt-8 md:pb-28 md:pt-16" aria-labelledby="contact-heading">
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div>
            <h1
              id="contact-heading"
              className="kk-rise max-w-xl font-display text-4xl leading-[1.04] tracking-[-0.04em] text-ink sm:text-5xl md:text-8xl"
            >
              Contact
            </h1>
            <p className="kk-rise kk-rise-2 mt-6 max-w-md text-[15px] leading-relaxed text-ink/70 md:text-lg">
              Questions about Caribang nights, bookings, or this website? Send a message and we will get back to you.
            </p>
            <p className="mt-6 text-sm text-ink/60">
              Or email{" "}
              <a href={`mailto:${CONTACT_INBOX}`} className="underline decoration-ink/30 underline-offset-4 hover:text-ink">
                {CONTACT_INBOX}
              </a>{" "}
              or DM{" "}
              <a
                href="https://www.instagram.com/caribang/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink/30 underline-offset-4 hover:text-ink"
              >
                @caribang
              </a>
              .
            </p>
          </div>
          <form
            onSubmit={onSubmit}
            className="kk-rise kk-rise-3 w-full border border-ink/10 bg-white/50 p-4 sm:p-6 md:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm font-medium text-ink">
                Name
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="h-12 border border-ink/15 bg-background px-3 text-base text-ink outline-none focus-visible:border-ink"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-ink">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="h-12 border border-ink/15 bg-background px-3 text-base text-ink outline-none focus-visible:border-ink"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-ink">
                Message
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="min-h-36 resize-y border border-ink/15 bg-background px-3 py-3 text-base text-ink outline-none focus-visible:border-ink"
                />
              </label>
              <label className="sr-only" aria-hidden="true">
                Company
                <input name="company" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? "Sending" : "Send"}
            </button>
            {status === "sent" ? (
              <p className="mt-4 text-sm text-ink/70" role="status">
                Thanks. Your message was sent to {CONTACT_INBOX}.
              </p>
            ) : null}
            {status === "error" ? (
              <p className="mt-4 text-sm text-ink/70" role="status">
                The message could not be sent. Please email {CONTACT_INBOX} directly.
              </p>
            ) : null}
          </form>
        </div>
      </section>
    </CaribangPageLayout>
  );
}
