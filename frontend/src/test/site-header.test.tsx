import { act, fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";

vi.mock("@tanstack/react-router", () => ({
  useRouterState: () => "/flavors",
  Link: ({ to, hash, children, ...props }: { to: string; hash?: string; children: React.ReactNode }) => (
    <a href={`${to}${hash ? `#${hash}` : ""}`} {...props}>{children}</a>
  ),
}));
afterEach(cleanup);

it("unlocks scrolling when the mobile menu closes with Escape", () => {
  render(<SiteHeader />);
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(document.body.style.overflow).toBe("hidden");
  fireEvent.keyDown(window, { key: "Escape" });
  expect(document.body.style.overflow).not.toBe("hidden");
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
});

it("unlocks scrolling when the viewport enters desktop navigation", () => {
  let resize: (() => void) | undefined;
  const media = { matches: false, addEventListener: vi.fn((_event, callback) => { resize = callback; }), removeEventListener: vi.fn() };
  vi.spyOn(window, "matchMedia").mockReturnValue(media as unknown as MediaQueryList);
  render(<SiteHeader />);
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(document.body.style.overflow).toBe("hidden");
  media.matches = true;
  act(() => { resize?.(); });
  expect(document.body.style.overflow).not.toBe("hidden");
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  vi.restoreAllMocks();
});

it("links the festival announcement to the ticket page", () => {
  const { container } = render(<SiteHeader />);
  const link = container.querySelector<HTMLAnchorElement>(
    'a[href="https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646"]',
  );
  expect(link).not.toBeNull();
  expect(link?.textContent?.trim()).toBe("GET TICKETS");
  expect(link?.getAttribute("target")).toBe("_blank");
  const bar = container.querySelector('[aria-label="Announcement"]');
  expect(bar?.textContent).toContain("CARIBANG FESTIVAL ARUBA 27 DEC");
  expect(bar?.textContent).not.toContain("Fresh ice cream");
});

it("links the main navigation to the Caribang content pages", () => {
  render(<SiteHeader />);
  const navigation = screen.getByRole("navigation", { name: "Main navigation" });
  const links = Array.from(navigation.querySelectorAll("a")).map((link) => [link.getAttribute("href"), link.textContent?.trim()]);
  expect(links).toEqual([
    ["/about", "About"],
    ["/events", "Events"],
    ["/media", "Media"],
    ["/contact", "Contact"],
  ]);
});

it("announces only the 27 December festival", () => {
  const { container } = render(<SiteHeader />);
  const bar = container.querySelector('[aria-label="Announcement"]');
  expect(bar?.textContent).toContain("CARIBANG FESTIVAL ARUBA 27 DEC");
  expect(bar?.textContent).not.toMatch(/Curaçao|CURAÇAO|19 DEC/i);
  expect(bar?.querySelector('a[href="https://theeventoapp.com/@caribang/caribang-curacao"]')).toBeNull();
});

it("places a countdown above the announcement that ends 27 December 2026 at 19:00 Aruba time", () => {
  const { container } = render(<SiteHeader />);
  const countdown = container.querySelector('[role="timer"]');
  const announcement = container.querySelector('[aria-label="Announcement"]');
  expect(countdown).not.toBeNull();
  expect(announcement).not.toBeNull();
  expect(countdown!.compareDocumentPosition(announcement!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(countdown).toHaveAttribute("data-countdown-target", "2026-12-27T19:00:00-04:00");
  expect(countdown).toHaveAttribute("data-countdown-timezone", "America/Aruba");
  expect(countdown?.textContent).toMatch(/CARIBANG FESTIVAL BEGINS IN:/);
  expect(countdown?.textContent).toMatch(/Days/);
  expect(countdown?.textContent).toMatch(/Hrs/);
  expect(countdown?.textContent).toMatch(/Min/);
  expect(countdown?.textContent).toMatch(/Sec/);
  expect(
    new Date("2026-12-27T19:00:00-04:00").toLocaleString("en-US", {
      timeZone: "America/Aruba",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    }),
  ).toBe("Sunday, December 27, 2026 at 19:00");
});
