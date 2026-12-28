import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { DesignCredit } from "@/components/DesignCredit";
import { FooterLinks } from "@/components/FooterLinks";
import logoWit from "@/assets/caribang-woordmerk-wit.png.asset.json";
import { SocialTooltip } from "@/components/ui/social-media";
import { socialItems } from "@/lib/social-links";
import type { PageLang } from "@/lib/seo";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

type CaribangPageLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
  lang?: PageLang;
  back?: { to: string; label: string };
  hideHeader?: boolean;
};

export function CaribangPageLayout({
  title,
  description,
  children,
  lang = "en",
  back,
  hideHeader = false,
}: CaribangPageLayoutProps) {
  const motionRef = useScrollReveal();
  return (
    <div ref={motionRef} className="caribang-motion min-h-screen bg-background text-foreground">
      <main>
        {hideHeader ? null : (
          <header className="ade-gutter pb-12 pt-8 md:pb-24 md:pt-16">
            {back && (
              <Link
                to={back.to}
                className="kk-rise mb-8 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-ink/70 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:mb-10"
              >
                <ArrowLeft className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                {back.label}
              </Link>
            )}
            <h1 className="kk-rise max-w-4xl font-display text-4xl leading-[1.04] tracking-[-0.04em] text-ink sm:text-5xl md:text-8xl">
              {title}
            </h1>
            <p className="kk-rise kk-rise-2 mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/70 md:text-lg">
              {description}
            </p>
          </header>
        )}
        {children}
      </main>
      <footer className="ade-gutter bg-immersive-plain pb-28 pt-16 text-center text-cream md:pb-16 md:pt-24">
        <Link
          to="/"
          aria-label="Caribang home"
          className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-cream"
        >
          <img
            src={logoWit.url}
            alt="Caribang"
            loading="lazy"
            className="mx-auto h-16 w-auto max-w-[85%] object-contain md:h-24"
          />
        </Link>
        <p data-reveal className="mt-12 font-display text-2xl text-cream md:text-3xl">
          Social
        </p>
        <SocialTooltip className="mt-5 justify-center gap-3" items={socialItems} />
        <FooterLinks lang={lang} />
        <p className="mt-6 text-sm text-cream/60">© 2026 Caribang</p>
        <DesignCredit />
      </footer>
    </div>
  );
}
