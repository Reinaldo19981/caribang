import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { OtherPlaces, PastEditions } from "@/components/LocalSections";
import { EventCard } from "@/components/ui/event-card";
import { caribangEvents } from "@/lib/caribang-events";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { pageSeo } from "@/lib/seo";

const description =
  "Discover the next Caribang events in Curaçao and Aruba, with official tickets, venues and times.";
const seoDescription =
  "Upcoming Caribang events: Caribang Curaçao at Skondi on 19 December 2026 and Caribang Festival Aruba on Mainstreet on 27 December 2026. Official tickets.";

export const Route = createFileRoute("/events/")({
  head: () =>
    pageSeo("Caribang Events | Upcoming Parties in Curaçao and Aruba", seoDescription, "/events"),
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
                <h2 className="font-display text-3xl">
                  <Link
                    to="/events/$slug"
                    params={{ slug: event.slug }}
                    className="rounded-sm hover:underline hover:decoration-cream/40 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                  >
                    {event.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm text-cream/70">{event.location}</p>
                <p className="mt-1 text-sm text-cream/70">
                  {event.date} · {event.time}
                </p>
              </div>
              <EventCard {...event} />
              <div className="mx-auto mt-4 max-w-sm">
                <Link
                  to="/events/$slug"
                  params={{ slug: event.slug }}
                  aria-label={`Event details for ${event.title}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cream/80 transition-colors hover:text-cream"
                >
                  Event details
                  <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <PastEditions
        lang="en"
        heading="Previous events"
        intro="Earlier Caribang nights, as listed on public event listings."
        events={caribangPastEvents}
      />
      <OtherPlaces current="/events" lang="en" />
    </CaribangPageLayout>
  );
}
