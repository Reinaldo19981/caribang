import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { readCookieConsent, writeCookieConsent, type CookieConsent } from "@/lib/cookie-consent";

export function CookiePopup() {
  const [choice, setChoice] = useState<CookieConsent | null | "pending">("pending");

  useEffect(() => {
    setChoice(readCookieConsent());
  }, []);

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
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-xl border border-cream/15 bg-ink p-5 text-cream shadow-[0_18px_50px_rgba(0,0,0,0.35)] md:inset-x-auto md:right-6 md:bottom-6 md:p-6"
    >
      <p id="cookie-popup-title" className="font-display text-xl tracking-[-0.03em]">
        Cookies
      </p>
      <p id="cookie-popup-copy" className="mt-3 text-sm leading-relaxed text-cream/75">
        This site stores your cookie choice on this device. Read the{" "}
        <Link
          to="/privacy"
          className="underline decoration-cream/40 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => save("accepted")}
          className="inline-flex items-center justify-center rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => save("declined")}
          className="inline-flex items-center justify-center rounded-full border border-cream/30 px-5 py-2.5 text-sm font-semibold text-cream"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
