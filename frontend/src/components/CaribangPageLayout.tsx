import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { DesignCredit } from "@/components/DesignCredit";
import logoWit from "@/assets/caribang-woordmerk-wit.png.asset.json";
import { SocialTooltip } from "@/components/ui/social-media";
import { socialItems } from "@/lib/social-links";

type CaribangPageLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function CaribangPageLayout({ title, description, children }: CaribangPageLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-ink">
      <main>
        <header className="content-shell px-6 pb-16 pt-10 md:pb-24 md:pt-16">
          <h1 className="max-w-4xl font-display text-5xl leading-[1.04] tracking-[-0.04em] md:text-8xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/70 md:text-lg">{description}</p>
        </header>
        {children}
      </main>
      <footer className="bg-immersive-plain px-6 pb-14 pt-20 text-center text-cream md:pb-16 md:pt-24">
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
        <p className="mt-12 font-display text-2xl text-cream md:text-3xl">Follow us</p>
        <SocialTooltip className="mt-5 justify-center gap-3" items={socialItems} />
        <p className="mt-6 text-sm text-cream/60">© 2026 Caribang</p>
        <DesignCredit />
      </footer>
    </div>
  );
}
