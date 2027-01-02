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
it("lists the January Aruba night as the upcoming event", () => {
  expect(upcomingCaribangEvents).toHaveLength(1);
  expect(upcomingCaribangEvents[0]?.title).toBe("Caribang X Papiamentu/o.tv");
  expect(upcomingCaribangEvents[0]?.date).toBe("8 January 2027");
  expect(upcomingCaribangEvents[0]?.venue).toBe("The Village");
  expect(upcomingCaribangEvents[0]?.href).toBe("https://theeventoapp.com/@caribang/caribang");
});
it("opens the Papiamentu night tickets at the official Evento destination", () => {
  render(<EventCard {...upcomingCaribangEvents[0]!} />);
  expect(screen.getByRole("link", { name: "View Caribang X Papiamentu/o.tv" })).toHaveAttribute(
    "href",
    "https://theeventoapp.com/@caribang/caribang",
  );
});
it("lists Caribang Festival among previous events", () => {
  expect(caribangPastEvents[0]?.title).toBe("Caribang Festival");
  expect(caribangPastEvents.some((event) => event.title === "Caribang Festival")).toBe(true);
});
