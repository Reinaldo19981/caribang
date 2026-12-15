import { createFileRoute } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { EventCard } from "@/components/ui/event-card";
import { caribangEvents } from "@/lib/caribang-events";
import { pageSeo } from "@/lib/seo";

const description = "Discover the next Caribang events in Curaçao and Aruba, with official tickets, venues and times.";

export const Route = createFileRoute("/events")({
  head: () => pageSeo("Upcoming events | Caribang", description, "/events"),
  component: EventsPage,
});

function EventsPage() {
  return (
    <CaribangPageLayout eyebrow="Caribang events" title="Upcoming events" description={description}>
      <section className="bg-immersive text-cream" aria-label="Upcoming Caribang events">
        <div className="content-shell section-space grid gap-16 px-6 md:grid-cols-2 md:gap-10">
          {caribangEvents.map((event) => (
            <div key={event.title} className="min-w-0">
              <div className="mx-auto mb-8 max-w-sm">
                <h2 className="font-display text-3xl">{event.title}</h2>
                <p className="mt-3 text-sm text-cream/70">{event.location}</p>
                <p className="mt-1 text-sm text-cream/70">
                  {event.date} · {event.time}
                </p>
              </div>
              <EventCard {...event} />
            </div>
          ))}
        </div>
      </section>
    </CaribangPageLayout>
  );
}
