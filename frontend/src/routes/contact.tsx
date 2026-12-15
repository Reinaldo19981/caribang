import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";

const description =
  "For any questions or uncertainties, contact us via DM on Instagram @caribang or send an email to info@caribang.com.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact us | Caribang" },
      { name: "description", content: description },
      { property: "og:title", content: "Contact us | Caribang" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://caribang.com/social-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Caribang" },
      { name: "twitter:image", content: "https://caribang.com/social-image.png" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <CaribangPageLayout eyebrow="Caribang contact" title="Contact us" description={description}>
      <section className="bg-immersive text-cream" aria-label="Ways to contact Caribang">
        <div className="content-shell section-space grid gap-6 px-6 md:grid-cols-2">
          <a
            href="https://www.instagram.com/caribang/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[20px] border border-cream/15 bg-cream/5 p-6 transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:p-8"
          >
            <Instagram className="size-7" strokeWidth={1.8} aria-hidden="true" />
            <h2 className="mt-10 font-display text-3xl">Instagram</h2>
            <p className="mt-3 text-[15px] text-cream/70">Send us a DM @caribang</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              Open Instagram
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </span>
          </a>
          <a
            href="mailto:info@caribang.com"
            className="group rounded-[20px] border border-cream/15 bg-cream/5 p-6 transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:p-8"
          >
            <Mail className="size-7" strokeWidth={1.8} aria-hidden="true" />
            <h2 className="mt-10 font-display text-3xl">Email</h2>
            <p className="mt-3 break-all text-[15px] text-cream/70">info@caribang.com</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              Send an email
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </section>
    </CaribangPageLayout>
  );
}
