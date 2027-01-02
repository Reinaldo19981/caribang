import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import { EventCard } from "@/components/ui/event-card";
import palmWit from "@/assets/caribang-palm-wit.png.asset.json";
import logoWit from "@/assets/caribang-woordmerk-wit.png.asset.json";
import type { CaribangEvent } from "@/lib/caribang-events";
import { caribangEvents } from "@/lib/caribang-events";
import type { PastEvent } from "@/lib/caribang-past-events";
import { caribangLiveSets } from "@/lib/caribang-media";
import { INSTAGRAM_URL } from "@/lib/social-links";
import type { PageLang } from "@/lib/seo";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";
const card = "rounded-[20px] border border-ink/10 bg-white/40";

const dutchMonths: Record<string, string> = {
  Jan: "jan",
  Feb: "feb",
  Mar: "mrt",
  Apr: "apr",
  May: "mei",
  Jun: "jun",
  Jul: "jul",
  Aug: "aug",
  Sep: "sep",
  Oct: "okt",
  Nov: "nov",
  Dec: "dec",
};

function formatPastDate(date: string, lang: PageLang) {
  if (lang === "en") return date;
  return date.replace(/\b([A-Z][a-z]{2})\b/, (month) => dutchMonths[month] ?? month);
}

/** Opening dark section with local copy beside a piece of existing Caribang media. */
export function LocalIntro({
  id,
  heading,
  children,
  media,
}: {
  id: string;
  heading: string;
  children: ReactNode;
  media: ReactNode;
}) {
  return (
    <section className="bg-background text-ink" aria-labelledby={id}>
      <div className="ade-gutter section-space grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="min-w-0">
          <h2 data-reveal id={id} className="section-heading font-display">
            {heading}
          </h2>
          <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ink/75 md:text-base">
            {children}
          </div>
        </div>
        <div className="min-w-0">{media}</div>
      </div>
    </section>
  );
}

/** Brand panel used where no location-specific photo exists. */
export function BrandPanel({ bgClass }: { bgClass: string }) {
  return (
    <div
      className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[20px] px-10 ${bgClass}`}
    >
      <img
        src={logoWit.url}
        alt="Caribang"
        loading="lazy"
        className="h-auto w-[72%] max-w-[360px]"
      />
      <img
        src={palmWit.url}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute bottom-6 left-1/2 h-auto w-14 -translate-x-1/2 drop-shadow-lg md:w-16"
      />
    </div>
  );
}

/** Notice for cities without announced dates. */
export function NoDatesListed({ city }: { city: string }) {
  return (
    <section className="bg-background text-ink" aria-labelledby="dates-heading">
      <div className="ade-gutter pb-20 md:pb-28">
        <div data-reveal className={`${card} p-6 md:p-10`}>
          <h2 id="dates-heading" className="font-display text-3xl md:text-4xl">
            Dates in {city}
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/75 md:text-base">
            There are no dates planned for {city} right now. We announce new editions first on
            Instagram, so follow @caribang so you do not miss them.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButton}
            >
              <Instagram className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              Follow @caribang on Instagram
            </a>
            <Link to="/events" className={secondaryButton}>
              See all events
              <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-10 border-t border-ink/15 pt-6 text-sm text-ink/70">
            Recent Caribang nights in the Caribbean:{" "}
            {caribangEvents.map((event, i) => (
              <span key={event.slug}>
                {i > 0 && " and "}
                <Link
                  to="/events/$slug"
                  params={{ slug: event.slug }}
                  className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                >
                  {event.title}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </div>
    </section>
  );
}

/** Verified previous editions for a place. */
export function PastEditions({
  heading,
  intro,
  events,
  lang,
}: {
  heading: string;
  intro?: string;
  events: PastEvent[];
  lang: PageLang;
}) {
  if (events.length === 0) return null;
  return (
    <section className="bg-background text-ink" aria-labelledby="past-heading">
      <div className="ade-gutter pb-20 md:pb-28">
        <h2 data-reveal id="past-heading" className="font-display text-3xl md:text-4xl">
          {heading}
        </h2>
        {intro && <p className="mt-4 max-w-xl text-[15px] text-ink/75 md:text-base">{intro}</p>}
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {events.map((event) => (
            <li key={`${event.title}-${event.date}`} className={`${card} p-5`}>
              <p className="text-sm text-ink/60">{formatPastDate(event.date, lang)}</p>
              <h3 className="mt-1 font-display text-xl">{event.title}</h3>
              <p className="mt-1 text-sm text-ink/70">
                {event.venue}, {event.city}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Upcoming island event with poster, details and a ticket link. */
export function UpcomingEventFeature({ event }: { event: CaribangEvent }) {
  return (
    <section className="bg-background text-ink" aria-labelledby="upcoming-event-heading">
      <div className="ade-gutter grid items-center gap-12 pb-20 md:grid-cols-2 md:gap-16 md:pb-28">
        <div className="min-w-0 md:order-2">
          <h2 id="upcoming-event-heading" className="font-display text-3xl md:text-4xl">
            {event.title}
          </h2>
          <EventFacts event={event} className="mt-6" />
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
            <Link to="/events/$slug" params={{ slug: event.slug }} className={secondaryButton}>
              Event details
              <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="min-w-0 md:order-1">
          <EventCard {...event} />
        </div>
      </div>
    </section>
  );
}

/** Past island event with poster, details and links. */
export function PastEventFeature({ event }: { event: CaribangEvent }) {
  return (
    <section className="bg-background text-ink" aria-labelledby="past-event-heading">
      <div className="ade-gutter grid items-center gap-12 pb-20 md:grid-cols-2 md:gap-16 md:pb-28">
        <div className="min-w-0 md:order-2">
          <h2 id="past-event-heading" className="font-display text-3xl md:text-4xl">
            {event.title}
          </h2>
          <EventFacts event={event} className="mt-6" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/events/$slug" params={{ slug: event.slug }} className={secondaryButton}>
              Event details
              <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="min-w-0 md:order-1">
          <EventCard {...event} />
        </div>
      </div>
    </section>
  );
}

export function EventFacts({
  event,
  className = "",
}: {
  event: CaribangEvent;
  className?: string;
}) {
  const facts = [
    { label: "Date", value: event.date },
    { label: "Time", value: event.time },
    { label: "Venue", value: event.venue },
    { label: "Country", value: event.country },
  ];
  return (
    <dl className={`grid grid-cols-2 gap-3 ${className}`}>
      {facts.map((fact) => (
        <div key={fact.label} className={`${card} p-4`}>
          <dt className="text-xs font-semibold text-ink/60">{fact.label}</dt>
          <dd className="mt-1 font-display text-lg leading-snug">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Essovilla live sets whose official titles name a given place. */
export function LiveSetsFor({
  match,
  heading,
  intro,
}: {
  match: string;
  heading: string;
  intro: string;
}) {
  const sets = caribangLiveSets.filter((set) => set.title.includes(match));
  if (sets.length === 0) return null;
  return (
    <section className="bg-background text-ink" aria-labelledby="sets-heading">
      <div className="ade-gutter pb-20 md:pb-28">
        <h2 id="sets-heading" className="font-display text-3xl md:text-4xl">
          {heading}
        </h2>
        <p className="mt-4 max-w-xl text-[15px] text-ink/75 md:text-base">{intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {sets.map((set) => (
            <a
              key={set.id}
              href={`https://www.youtube.com/watch?v=${set.id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${set.title} on YouTube`}
              className={`group block overflow-hidden ${card} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink`}
            >
              <div className="aspect-video overflow-hidden bg-ink">
                <img
                  src={`https://i.ytimg.com/vi/${set.id}/hqdefault.jpg`}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg leading-snug">{set.title}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  Watch on YouTube
                  <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const placeLinks = [
  { to: "/amsterdam", label: "Amsterdam", lang: "en" },
  { to: "/rotterdam", label: "Rotterdam", lang: "en" },
  { to: "/den-haag", label: "The Hague", lang: "en" },
  { to: "/aruba", label: "Aruba", lang: "en" },
  { to: "/curacao", label: "Curaçao", lang: "en" },
] as const;

/** Links to the other Caribang places, excluding the current page. */
export function OtherPlaces({ current, lang }: { current: string; lang: PageLang }) {
  return (
    <section className="bg-background text-ink" aria-labelledby="places-heading">
      <div className="ade-gutter border-t border-ink/10 py-16 md:py-20">
        <h2 id="places-heading" className="font-display text-2xl md:text-3xl">
          Caribang in other places
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {placeLinks
            .filter((place) => place.to !== current)
            .map((place) => (
              <li key={place.to}>
                <Link to={place.to} hrefLang={place.lang} className={secondaryButton}>
                  {place.label}
                </Link>
              </li>
            ))}
          {current !== "/events" && (
            <li>
              <Link to="/events" hrefLang="en" className={secondaryButton}>
                Events
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

export { primaryButton, secondaryButton };
