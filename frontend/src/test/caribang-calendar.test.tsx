import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { EventCalendar } from "@/components/ui/event-calendar";
import { caribangCalendarEvents, splitCalendarEvents } from "@/lib/caribang-calendar";

afterEach(cleanup);

const now = new Date("2026-12-30T12:00:00Z");

it("lists verified past events and no invented upcoming dates", () => {
  const { past, upcoming } = splitCalendarEvents(caribangCalendarEvents, now);
  expect(upcoming).toEqual([]);
  expect(past.map((event) => event.title)).toContain("Caribang Festival");
  expect(past.map((event) => event.title)).toContain("Caribang Curaçao");
  expect(past).toHaveLength(11);
});

it("opens a past event card from the calendar and links the Instagram post", async () => {
  render(<EventCalendar now={now} />);
  expect(screen.getByRole("heading", { name: "Upcoming" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Past" })).toBeInTheDocument();
  expect(screen.getByText("MON")).toBeInTheDocument();
  expect(screen.getByText("SUN")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Switch calendar to light" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Caribang Festival, 27 Dec 2026" }));
  expect(screen.getByRole("dialog", { name: "Caribang Festival" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /View on Instagram/i })).toHaveAttribute(
    "href",
    "https://www.instagram.com/p/DhdfNAxHcB0/",
  );
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  await waitFor(() => {
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
