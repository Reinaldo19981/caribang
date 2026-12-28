import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { pageSeo } from "@/lib/seo";

const description =
  "For any questions or uncertainties, contact us via DM on Instagram @caribang or send an email to info@caribang.com.";

export const Route = createFileRoute("/contact")({
  head: () => pageSeo("Contact us | Caribang", description, "/contact"),
  component: ContactPage,
});

function ContactPage() {
  return (
    <CaribangPageLayout eyebrow="Caribang contact" title="Contact us" description={description}>
      <section className="bg-immersive-plain text-cream" aria-label="Ways to contact Caribang">
        <div className="preview-gutter section-space grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <a
            href="https://www.instagram.com/caribang/"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-t border-cream/15 pt-6 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            <Instagram className="size-7" strokeWidth={1.8} aria-hidden="true" />
            <h2 className="mt-8 font-display text-3xl">Instagram</h2>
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
            className="group border-t border-cream/15 pt-6 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            <Mail className="size-7" strokeWidth={1.8} aria-hidden="true" />
            <h2 className="mt-8 font-display text-3xl">Email</h2>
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
