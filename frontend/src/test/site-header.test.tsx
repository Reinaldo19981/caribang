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

it("announces Caribbean music and events without a festival countdown", () => {
  const { container } = render(<SiteHeader />);
  const bar = container.querySelector('[aria-label="Announcement"]');
  expect(bar?.textContent).toContain("CARIBBEAN MUSIC AND EVENTS");
  expect(bar?.textContent).not.toContain("CARIBANG FESTIVAL ARUBA 27 DEC");
  expect(bar?.textContent).not.toContain("GET TICKETS");
  expect(container.querySelector('[role="timer"]')).toBeNull();
  expect(container.textContent).not.toMatch(/CARIBANG FESTIVAL BEGINS IN:/);
});

it("paints the announcement bar yellow with black letters", () => {
  const { container } = render(<SiteHeader />);
  const bar = container.querySelector('[aria-label="Announcement"]');
  expect(bar?.className).toContain("bg-[#ffff05]");
  expect(bar?.className).toContain("text-black");
});

it("links the main navigation to the Caribang content pages", () => {
  render(<SiteHeader />);
  const navigation = screen.getByRole("navigation", { name: "Main navigation" });
  const links = Array.from(navigation.querySelectorAll("a")).map((link) => [link.getAttribute("href"), link.textContent?.trim()]);
  expect(links).toEqual([
    ["/about", "ABOUT"],
    ["/events", "EVENTS"],
    ["/media", "MEDIA"],
    ["/contact", "CONTACT"],
  ]);
});

it("opens tickets from the header Get Tickets button", () => {
  render(<SiteHeader />);
  const tickets = screen.getAllByRole("link", { name: /Get Tickets/i }).find((link) => link.classList.contains("island-tickets"));
  expect(tickets?.textContent).toContain("Get Tickets");
  expect(tickets).toHaveAttribute("href", "https://theeventoapp.com/@caribang/caribang");
});

it("shows the mobile menu items in normal case", () => {
  render(<SiteHeader />);
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  const navigation = screen.getByRole("navigation", { name: "Mobile links" });
  const links = Array.from(navigation.querySelectorAll("a")).map((link) => link.textContent?.trim());
  expect(links).toEqual(["About", "Events", "Media", "Contact"]);
});
