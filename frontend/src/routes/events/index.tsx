import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { OtherPlaces, PastEditions } from "@/components/LocalSections";
import { EventCard } from "@/components/ui/event-card";
import { upcomingCaribangEvents } from "@/lib/caribang-events";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { pageSeo } from "@/lib/seo";

const description =
  "The next Caribang night is Caribang X Papiamentu/o.tv at The Village, Aruba on 8 January 2027.";
const seoDescription =
  "Upcoming Caribang event: Caribang X Papiamentu/o.tv at The Village, Aruba on 8 January 2027. Previous nights include Caribang Festival.";

export const Route = createFileRoute("/events/")({
  head: () => pageSeo("Caribang Events | Upcoming night in Aruba", seoDescription, "/events"),
  component: EventsPage,
});

function EventsPage() {
  return (
    <CaribangPageLayout title="Events" description={description}>
      <section className="bg-background text-ink" aria-labelledby="upcoming-heading">
        <div className="ade-gutter pb-20 md:pb-28">
          <h2 id="upcoming-heading" className="font-display text-3xl md:text-4xl">
            Upcoming events
          </h2>
          <div className="mt-10 grid gap-16 md:grid-cols-2 md:gap-10">
            {upcomingCaribangEvents.map((event) => (
              <div key={event.slug} className="min-w-0">
                <div className="mb-8 max-w-sm">
                  <h3 className="font-display text-2xl">
                    <Link
                      to="/events/$slug"
                      params={{ slug: event.slug }}
                      className="rounded-sm hover:underline hover:decoration-ink/40 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                      {event.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm text-ink/70">{event.location}</p>
                  <p className="mt-1 text-sm text-ink/70">
                    {event.date} · {event.time}
                  </p>
                </div>
                <EventCard {...event} />
                <div className="mt-4 flex max-w-sm flex-col gap-3">
                  <a
                    href={event.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream"
                  >
                    Get Tickets
                    <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                  </a>
                  <Link
                    to="/events/$slug"
                    params={{ slug: event.slug }}
                    aria-label={`Event details for ${event.title}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ink/80 transition-colors hover:text-ink"
                  >
                    Event details
                    <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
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
