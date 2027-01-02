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
import { caribangEvents, upcomingCaribangEvents, type CaribangEvent } from "@/lib/caribang-events";
import { musicEventJsonLd } from "@/lib/event-schema";
import { pageSeo } from "@/lib/seo";

type EventCopy = { title: string; description: string; intro: string };

const copy: Record<CaribangEvent["slug"], EventCopy> = {
  "caribang-curacao-2026": {
    title: "Caribang Curaçao 2026 | Skondi, 19 December",
    description:
      "Caribang Curaçao at Skondi, Curaçao on 19 December 2026 from 21:00 to 03:00. Event details from the night.",
    intro:
      "Caribang Curaçao took place at Skondi on Saturday 19 December 2026, from 21:00 to 03:00.",
  },
  "caribang-festival-aruba-2026": {
    title: "Caribang Festival Aruba 2026 | Mainstreet, 27 December",
    description:
      "Caribang Festival on Mainstreet, Aruba on 27 December 2026 from 19:00 to 01:00. Event details from the night.",
    intro:
      "Caribang Festival took place on Sunday 27 December 2026, on Mainstreet from 19:00 to 01:00.",
  },
  "caribang-papiamentu-aruba-2027": {
    title: "Caribang X Papiamentu/o.tv | The Village, 8 January",
    description:
      "Caribang X Papiamentu/o.tv at The Village, Aruba on 8 January 2027 from 22:00 to 04:00. Official tickets.",
    intro:
      "Caribang X Papiamentu/o.tv is on Friday 8 January 2027 at The Village, Aruba, from 22:00 to 04:00.",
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
  "font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

function EventPage() {
  const { slug } = Route.useLoaderData();
  const event = caribangEvents.find((item) => item.slug === slug)!;
  const text = copy[event.slug];
  const upcoming = upcomingCaribangEvents.some((item) => item.slug === event.slug);
  const others = caribangEvents.filter((item) => item.slug !== event.slug);

  return (
    <CaribangPageLayout
      title={event.title}
      description={text.intro}
      back={{ to: "/events", label: "Back to events" }}
    >
      <section className="bg-background text-ink" aria-labelledby="details-heading">
        <div className="ade-gutter section-space grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="min-w-0">
            <EventCard {...event} />
          </div>
          <div className="min-w-0">
            <h2 id="details-heading" className="section-heading font-display">
              Event details
            </h2>
            <EventFacts event={event} className="mt-8" />
            <p className="mt-6 text-[15px] leading-relaxed text-ink/75 md:text-base">
              {upcoming
                ? "Tickets are on the official event page. For questions, see our "
                : "This night has already taken place. For questions, see our "}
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
                {upcoming ? "Get tickets" : "View event"}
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
      {others.length > 0 && (
        <section className="bg-background text-ink" aria-labelledby="also-heading">
          <div className="ade-gutter pb-20 md:pb-28">
            <h2 id="also-heading" className="font-display text-2xl md:text-3xl">
              Also from this season
            </h2>
            <ul className="mt-4 space-y-2 text-[15px] text-ink/75 md:text-base">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link to="/events/$slug" params={{ slug: item.slug }} className={linkClass}>
                    {item.title}
                  </Link>
                  , {item.location}, {item.date}.
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <OtherPlaces current={event.islandPath} lang="en" />
    </CaribangPageLayout>
  );
}
