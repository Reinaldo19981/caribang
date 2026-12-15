import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { EventCard } from "@/components/ui/event-card";
import { caribangEvents } from "@/lib/caribang-events";

afterEach(cleanup);
it("opens Curaçao tickets at the official Evento destination", () => {
  render(<EventCard {...caribangEvents[0]} />);
  expect(screen.getByRole("link", { name: "Get tickets for Caribang Curaçao" })).toHaveAttribute("href", "https://theeventoapp.com/@caribang/caribang-curacao");
});
it("opens Aruba festival tickets at the official Eventbrite destination", () => {
  render(<EventCard {...caribangEvents[1]} />);
  expect(screen.getByRole("link", { name: "Get tickets for Caribang Festival Aruba" })).toHaveAttribute("href", "https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646");
});