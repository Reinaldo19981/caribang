import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { readCookieConsent, writeCookieConsent, type CookieConsent } from "@/lib/cookie-consent";

export function CookiePopup() {
  const [choice, setChoice] = useState<CookieConsent | null | "pending">("pending");

  useEffect(() => {
    setChoice(readCookieConsent());
  }, []);

  useEffect(() => {
    const open = choice === null;
    document.documentElement.classList.toggle("cookie-banner-open", open);
    return () => document.documentElement.classList.remove("cookie-banner-open");
  }, [choice]);

  if (choice !== null) return null;

  const save = (value: CookieConsent) => {
    writeCookieConsent(value);
    setChoice(value);
  };

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-popup-title"
      aria-describedby="cookie-popup-copy"
      className="cookie-popup fixed inset-x-3 bottom-3 z-40 mx-auto max-w-xl border border-cream/15 bg-ink p-4 text-cream shadow-[0_18px_50px_rgba(0,0,0,0.35)] sm:inset-x-4 sm:bottom-4 sm:p-5 md:inset-x-auto md:right-6 md:bottom-6 md:p-6"
    >
      <p id="cookie-popup-title" className="font-display text-xl tracking-[-0.03em]">
        Cookies
      </p>
      <p id="cookie-popup-copy" className="mt-2 text-sm leading-relaxed text-cream/75 sm:mt-3">
        This site stores your cookie choice on this device. Read the{" "}
        <Link
          to="/privacy"
          className="underline decoration-cream/40 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3 sm:mt-5">
        <button
          type="button"
          onClick={() => save("accepted")}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => save("declined")}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-cream/30 px-5 py-2.5 text-sm font-semibold text-cream"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
