export const COOKIE_CONSENT_KEY = "caribang-cookie-consent";

export type CookieConsent = "accepted" | "declined";

export function readCookieConsent(): CookieConsent | null {
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

export function writeCookieConsent(value: CookieConsent) {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Ignore private-mode storage failures; the popup can still close for this visit.
  }
}
