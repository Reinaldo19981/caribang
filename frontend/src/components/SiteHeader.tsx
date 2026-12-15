import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import logoWit from "@/assets/caribang-woordmerk-wit.png.asset.json";
import palmWit from "@/assets/caribang-palm-wit.png.asset.json";
import { socialItems } from "@/lib/social-links";
import { SocialTooltip } from "@/components/ui/social-media";
import { caribangEvents } from "@/lib/caribang-events";

const TICKETS_URL = "https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646";

const announcements = [
  { text: "CARIBANG FESTIVAL ARUBA 27 DEC" },
  { text: "GET TICKETS", href: TICKETS_URL },
  { text: "CARIBANG CURAÇAO 19 DEC" },
  { text: "GET TICKETS", href: caribangEvents[0].href },
];

const navLinks = [
  { to: "/about", hash: "", label: "About" },
  { to: "/events", hash: "", label: "Events" },
  { to: "/media", hash: "", label: "Media" },
  { to: "/contact", hash: "", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);
  const heroPage = home;
  const solid = !heroPage || scrolled;
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 640px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const controls = dialogRef.current?.querySelectorAll<HTMLElement>(".island-top > a[href], .island-top > button, #island-mobile-content a[href], #island-mobile-content button");
      const first = controls?.[0];
      const last = controls?.[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open]);
  return (
    <>
      <div
        role="region"
        aria-label="Announcement"
        className="fixed inset-x-0 top-0 z-20 h-9 overflow-hidden bg-announcement-bg text-cream"
      >
        <p className="sr-only">Caribang Festival 27 Dec. Get tickets. Caribang Curaçao 19 Dec. Get tickets.</p>
        <div
          aria-hidden="true"
          className="flex h-full w-max items-center animate-[story-marquee_60s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((rep) =>
                announcements.map(({ text, href }) => {
                  const className =
                    "flex shrink-0 items-center gap-5 pr-5 text-[11px] font-semibold uppercase tracking-widest md:text-xs";
                  const icon = <img src={palmWit.url} alt="" className="h-5 w-auto" />;
                  return href ? (
                    <a
                      key={rep + "-" + href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${className} hover:opacity-70`}
                    >
                      {text}
                      {icon}
                    </a>
                  ) : (
                    <span key={rep + "-" + text} className={className}>
                      {text}
                      {icon}
                    </span>
                  );
                }),
              )}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="h-9" />
      <motion.header
        data-m
        initial={false}
        animate={{ y: 0 }}
        ref={dialogRef}
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? "Mobile navigation" : undefined}
        data-open={open}
        data-compact={solid}
        className="dynamic-island fixed z-20 text-cream"
      >
        <div className="island-top">
        <Link to="/" aria-label="Caribang home" className="island-logo rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream">
          <img src={logoWit.url} alt="Caribang" className="h-4 w-auto sm:h-[18px]" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 font-display text-[13px] font-bold tracking-normal sm:flex">
          {navLinks.map(({ to, hash, label }) => (
            <Link key={label} to={to} hash={hash} activeOptions={{ exact: true, includeHash: true }} className="island-link relative rounded-full px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-cream" aria-current={pathname === to && !hash ? "page" : undefined}>
              <span className="relative">{label}</span>
            </Link>
          ))}
        </nav>
        <a href={TICKETS_URL} target="_blank" rel="noopener noreferrer" className="island-tickets ml-auto inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-cream px-3.5 py-2.5 text-[11px] font-semibold text-announcement-bg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream sm:ml-0 sm:px-4 sm:text-xs">
          Get tickets
          <ArrowUpRight className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="island-toggle rounded-full p-2.5 focus-visible:outline-2 focus-visible:outline-cream sm:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="island-mobile-content"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} />
          </svg>
        </button>
        </div>
        <div id="island-mobile-content" inert={!open} aria-hidden={!open} className="island-mobile-content sm:hidden">
        <div className="island-mobile-inner">
        <nav aria-label="Mobile links" className="px-2 pt-3">
          <ul className="space-y-3">
            {navLinks.map(({ to, hash, label }, i) => (
              <li
                key={label}
                style={{ transitionDelay: open ? `${60 + i * 50}ms` : "0ms" }}
                className={`transition-all duration-300 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              >
                <Link
                  to={to}
                  hash={hash}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-xl px-3 py-2 font-display text-3xl font-bold tracking-tight text-cream transition"
                >
                  <span>{label}</span>
                  <ArrowUpRight
                    className="h-7 w-7 opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          style={{ transitionDelay: open ? "240ms" : "0ms" }}
          className={`mt-4 space-y-4 border-t border-cream/15 px-2 pb-3 pt-4 transition-all duration-300 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <a
            href={TICKETS_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 font-semibold text-ink transition active:scale-[0.98]"
          >
            Get Tickets
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          </a>
          <div className="flex justify-center">
            <SocialTooltip className="justify-center gap-3" items={socialItems} />
          </div>
        </div>
        </div>
        </div>
      </motion.header>

      {!heroPage && <div aria-hidden="true" className="h-[100px]" />}
    </>
  );
}
