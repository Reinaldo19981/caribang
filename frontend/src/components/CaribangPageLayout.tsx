import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { DesignCredit } from "@/components/DesignCredit";
import { FooterLinks } from "@/components/FooterLinks";
import logoWit from "@/assets/caribang-woordmerk-wit.png.asset.json";
import palmWit from "@/assets/caribang-palm-wit.png.asset.json";
import { SocialTooltip } from "@/components/ui/social-media";
import { socialItems } from "@/lib/social-links";
import type { PageLang } from "@/lib/seo";

type CaribangPageLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  lang?: PageLang;
  back?: { to: string; label: string };
};

export function CaribangPageLayout({
  title,
  description,
  children,
  lang = "en",
  back,
}: CaribangPageLayoutProps) {
  return (
    <div className="min-h-screen bg-immersive-plain text-cream">
      <main>
        <header className="preview-gutter preview-open">
          {back && (
            <Link
              to={back.to}
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:mb-10"
            >
              <ArrowLeft className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              {back.label}
            </Link>
          )}
          <h1 className="preview-statement max-w-5xl font-display text-cream">{title}</h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-cream/70 md:text-lg">{description}</p>
        </header>
        {children}
      </main>
      <footer className="bg-immersive-plain px-6 pb-10 pt-20 text-cream md:pb-12 md:pt-28">
        <Link
          to="/contact"
          className="mx-auto block max-w-4xl text-center font-display text-4xl leading-tight tracking-[-0.04em] text-cream underline decoration-cream/40 underline-offset-8 transition-colors hover:decoration-cream focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-cream md:text-6xl"
        >
          {lang === "nl" ? "Neem contact op" : "Get in touch"}
        </Link>
        <div className="mt-16 grid items-center gap-6 border-t border-cream/15 pt-6 text-sm text-cream/60 md:grid-cols-3">
          <Link
            to="/"
            aria-label="Caribang home"
            className="inline-flex items-center gap-2 justify-self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            <img src={palmWit.url} alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
            <img src={logoWit.url} alt="Caribang" loading="lazy" className="h-4 w-auto object-contain" />
          </Link>
          <SocialTooltip className="justify-center gap-3" items={socialItems} />
          <p className="md:justify-self-end">© 2026 Caribang</p>
        </div>
        <FooterLinks lang={lang} />
        <DesignCredit />
      </footer>
    </div>
  );
}
