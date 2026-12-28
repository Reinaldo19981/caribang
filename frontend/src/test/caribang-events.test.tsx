import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { EventCard } from "@/components/ui/event-card";
import { caribangEvents, upcomingCaribangEvents } from "@/lib/caribang-events";
import { caribangPastEvents } from "@/lib/caribang-past-events";

afterEach(cleanup);
it("opens Curaçao tickets at the official Evento destination", () => {
  render(<EventCard {...caribangEvents[0]} />);
  expect(screen.getByRole("link", { name: "View Caribang Curaçao" })).toHaveAttribute("href", "https://theeventoapp.com/@caribang/caribang-curacao");
});
it("opens Aruba festival tickets at the official Eventbrite destination", () => {
  render(<EventCard {...caribangEvents[1]} />);
  expect(screen.getByRole("link", { name: "View Caribang Festival Aruba" })).toHaveAttribute("href", "https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646");
});
it("lists no remaining upcoming events after the December 2026 island nights", () => {
  expect(upcomingCaribangEvents).toEqual([]);
});
it("lists Caribang Festival among previous events", () => {
  expect(caribangPastEvents[0]?.title).toBe("Caribang Festival");
  expect(caribangPastEvents.some((event) => event.title === "Caribang Festival")).toBe(true);
});
