import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import {
  EventFacts,
  OtherPlaces,
  primaryButton,
  secondaryButton,
} from "@/components/LocalSections";
import { EventCard } from "@/components/ui/event-card";
import { caribangEvents, type CaribangEvent } from "@/lib/caribang-events";
import { musicEventJsonLd } from "@/lib/event-schema";
import { pageSeo } from "@/lib/seo";

type EventCopy = { title: string; description: string; intro: string; ticketsVia: string };

const copy: Record<CaribangEvent["slug"], EventCopy> = {
  "caribang-curacao-2026": {
    title: "Caribang Curaçao 2026 | Skondi, 19 December | Tickets",
    description:
      "Caribang Curaçao at Skondi, Curaçao on 19 December 2026 from 21:00 to 03:00. Event details and official tickets via Evento.",
    intro:
      "Caribbean club music at Skondi, Curaçao on Saturday 19 December 2026, from 21:00 to 03:00.",
    ticketsVia: "Evento",
  },
  "caribang-festival-aruba-2026": {
    title: "Caribang Festival Aruba 2026 | Mainstreet, 27 December | Tickets",
    description:
      "Caribang Festival Aruba on Mainstreet, Aruba on 27 December 2026 from 19:00 to 01:00. Event details and official tickets via Eventbrite.",
    intro:
      "Caribang Festival Aruba takes place on Sunday 27 December 2026, on Mainstreet from 19:00 to 01:00.",
    ticketsVia: "Eventbrite",
  },
};

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => {
    const event = caribangEvents.find((item) => item.slug === params.slug);
    if (!event) throw notFound();
    return { slug: event.slug };
  },
  head: ({ loaderData }) => {
    const event = caribangEvents.find((item) => item.slug === loaderData?.slug);
    if (!event) return {};
    const text = copy[event.slug];
    return pageSeo(text.title, text.description, `/events/${event.slug}`, {
      jsonLd: musicEventJsonLd(event, text.description),
    });
  },
  component: EventPage,
});

const linkClass =
  "font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream";

function EventPage() {
  const { slug } = Route.useLoaderData();
  const event = caribangEvents.find((item) => item.slug === slug)!;
  const text = copy[event.slug];
  const other = caribangEvents.find((item) => item.slug !== event.slug);

  return (
    <CaribangPageLayout
      eyebrow={event.title}
      title={event.title}
      description={text.intro}
      back={{ to: "/events", label: "Back to events" }}
    >
      <section className="bg-immersive text-cream" aria-labelledby="details-heading">
        <div className="content-shell section-space grid items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="min-w-0">
            <EventCard {...event} />
          </div>
          <div className="min-w-0">
            <h2 id="details-heading" className="section-heading font-display">
              Event details
            </h2>
            <EventFacts event={event} className="mt-8" />
            <p className="mt-6 text-[15px] leading-relaxed text-cream/75 md:text-base">
              Official tickets are sold through {text.ticketsVia}. For questions, see our{" "}
              <Link to="/contact" className={linkClass}>
                contact page
              </Link>
              .
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={event.href}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                Get tickets
                <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              </a>
              <Link to={event.islandPath} className={secondaryButton}>
                Caribang in {event.country}
                <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      {other && (
        <section className="bg-immersive-plain text-cream" aria-labelledby="also-heading">
          <div className="content-shell px-6 pb-20 md:pb-28">
            <h2 id="also-heading" className="font-display text-2xl md:text-3xl">
              Also coming up
            </h2>
            <p className="mt-4 text-[15px] text-cream/75 md:text-base">
              <Link to="/events/$slug" params={{ slug: other.slug }} className={linkClass}>
                {other.title}
              </Link>
              , {other.location}, {other.date}.
            </p>
          </div>
        </section>
      )}
      <OtherPlaces current={event.islandPath} lang="en" />
    </CaribangPageLayout>
  );
}
