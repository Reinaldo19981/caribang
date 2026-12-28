import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CookiePopup } from "@/components/CookiePopup";
import { COOKIE_CONSENT_KEY } from "@/lib/cookie-consent";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, ...props }: { to: string; children: React.ReactNode }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

it("links the cookie popup to the privacy page and stores accept", async () => {
  render(<CookiePopup />);
  const dialog = await screen.findByRole("dialog", { name: "Cookies" });
  expect(dialog).toBeTruthy();
  expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe("/privacy");
  fireEvent.click(screen.getByRole("button", { name: "Accept" }));
  expect(window.localStorage.getItem(COOKIE_CONSENT_KEY)).toBe("accepted");
  expect(screen.queryByRole("dialog", { name: "Cookies" })).toBeNull();
});

it("stores decline and hides the cookie popup", async () => {
  render(<CookiePopup />);
  await screen.findByRole("dialog", { name: "Cookies" });
  fireEvent.click(screen.getByRole("button", { name: "Decline" }));
  expect(window.localStorage.getItem(COOKIE_CONSENT_KEY)).toBe("declined");
  expect(screen.queryByRole("dialog", { name: "Cookies" })).toBeNull();
});
