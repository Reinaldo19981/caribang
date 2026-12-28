import { createFileRoute, Link } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import logoWit from "@/assets/caribang-woordmerk-wit.png.asset.json";
import palmWit from "@/assets/caribang-palm-wit.png.asset.json";
import adeA from "@/assets/caribang-partner-ade.png.asset.json";
import vunzigeA from "@/assets/caribang-partner-vunzige-deuntjes.png.asset.json";
import paradisoA from "@/assets/caribang-partner-paradiso.png.asset.json";
import basshallA from "@/assets/caribang-partner-basshall.png.asset.json";
import villaThaliaA from "@/assets/caribang-partner-villa-thalia.png.asset.json";
import voltageA from "@/assets/caribang-partner-voltage.png.asset.json";
import paardA from "@/assets/caribang-partner-paard.png.asset.json";
import bitterzoetA from "@/assets/caribang-partner-bitterzoet.png.asset.json";
import maassiloA from "@/assets/caribang-partner-maassilo.png.asset.json";
import { EventCard } from "@/components/ui/event-card";
import { upcomingCaribangEvents } from "@/lib/caribang-events";
import { HeroVideo } from "@/components/HeroVideo";
import islandRootsImage from "@/assets/caribang-stage-night.jpg.asset.json";
import islandFamilyImage from "@/assets/caribang-djs-crowd.jpg.asset.json";
import danceFloorImage from "@/assets/caribang-dance-floor.jpg.asset.json";
import festivalMomentImage from "@/assets/caribang-dj-moment.jpg.asset.json";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { EventGlobe, type GlobeMarker } from "@/components/ui/event-globe";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ReelVideo } from "@/components/ReelVideo";
import { caribangReels } from "@/lib/caribang-reels";
import festival1 from "@/assets/caribang-festival-1.jpg.asset.json";
import festival2 from "@/assets/caribang-festival-2.jpg.asset.json";
import festival3 from "@/assets/caribang-festival-3.jpg.asset.json";
import festival4 from "@/assets/caribang-festival-4.jpg.asset.json";
import { SocialTooltip } from "@/components/ui/social-media";
import { DesignCredit } from "@/components/DesignCredit";
import { socialItems } from "@/lib/social-links";
import { pageSeo } from "@/lib/seo";
import partnerEA from "@/assets/partner-e-logo.webp.asset.json";

const retailerLogos = [
  { name: "Amsterdam Dance Event", src: adeA.url },
  { name: "Vunzige Deuntjes", src: vunzigeA.url },
  { name: "Paradiso", src: paradisoA.url },
  { name: "Basshall", src: basshallA.url },
  { name: "Villa Thalia", src: villaThaliaA.url },
  { name: "Voltage", src: voltageA.url },
  { name: "Paard", src: paardA.url },
  { name: "Bitterzoet", src: bitterzoetA.url },
  { name: "Maassilo", src: maassiloA.url },
  { name: "Partner logo", src: partnerEA.url },
] as const;

const homeTitle = "Caribang | Caribbean Music & Events in Europe and the Caribbean";
const homeDescription =
  "Experience Caribang in Amsterdam, Rotterdam, The Hague, Aruba and Curaçao. Discover Caribbean music festivals, unforgettable parties and upcoming events.";

export const Route = createFileRoute("/")({
  head: () => pageSeo(homeTitle, homeDescription, "/"),
  component: Index,
});

function StoryLink({
  to,
  children,
}: {
  to: "/aruba" | "/curacao" | "/amsterdam" | "/rotterdam" | "/den-haag";
  children: string;
}) {
  return (
    <Link
      to={to}
      className="font-semibold text-cream underline decoration-cream/30 underline-offset-4 transition-colors hover:decoration-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
    >
      {children}
    </Link>
  );
}

const storyCards = [
  {
    title: "Island roots",
    img: islandRootsImage.url,
    alt: "Guests dancing between lit stage towers at a Caribang night",
    desc: "Caribbean sounds and island energy are at the heart of every Caribang celebration.",
  },
  {
    title: "One island family",
    img: islandFamilyImage.url,
    alt: "Two Caribang DJs posing in front of the crowd",
    desc: "From Aruba and Curaçao to Amsterdam, Caribang brings people together through music.",
  },
  {
    title: "Made for the dance floor",
    img: danceFloorImage.url,
    alt: "Friends cheering at the front of the Caribang dance floor",
    desc: "Latin, urban and Caribbean rhythms keep the energy moving all night.",
  },
  {
    title: "Moments to remember",
    img: festivalMomentImage.url,
    alt: "Caribang DJ smiling behind the decks",
    desc: "Big stages, bright lights and shared moments. This is the Caribang experience.",
  },
];

const globeMarkers: GlobeMarker[] = [];

const festivalFrames = [
  { name: "Stage", img: festival1.url, alt: "Performers on stage at Caribang Festival" },
  { name: "Friends", img: festival2.url, alt: "Friends enjoying Caribang Festival" },
  { name: "Selfie", img: festival3.url, alt: "Festival guests taking a selfie under blue lights" },
  { name: "Dance", img: festival4.url, alt: "Guest dancing at Caribang Festival" },
] as const;

const reels = Array.from({ length: 4 }, () => caribangReels).flat();

function RailHeader({
  id,
  title,
  count,
}: {
  id?: string;
  title: string;
  count: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <h2 id={id} className="unvrs-rail-title font-display text-cream">
        {title}
        <sup className="ml-2 align-super text-sm font-medium tracking-normal text-cream/55">{count}</sup>
      </h2>
    </div>
  );
}

function Index() {
  const motionRef = useScrollReveal();
  const upcoming = upcomingCaribangEvents[0];

  return (
    <MotionConfig reducedMotion="user">
      <div ref={motionRef} className="caribang-motion min-h-screen bg-background text-cream">
        <h1 className="sr-only">{homeTitle}</h1>

        <section id="top" className="relative min-h-[calc(100vh-92px)] overflow-hidden bg-ink">
          <HeroVideo />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" aria-hidden="true" />
          <div className="relative z-10 flex min-h-[calc(100vh-92px)] flex-col items-center justify-end px-6 pb-16 text-center md:pb-20">
            <img src={palmWit.url} alt="" aria-hidden="true" className="mb-5 h-14 w-14 object-contain md:h-16 md:w-16" />
            <p className="font-display text-4xl tracking-[-0.04em] text-cream md:text-6xl">Caribbean Music & Events</p>
            <p className="mt-4 text-sm text-cream/75">Aruba · 27 December 2026 · Mainstreet</p>
          </div>
        </section>

        <section
          id="available-in"
          aria-label="Featured with"
          className="overflow-hidden bg-immersive-plain py-10"
        >
          <p className="unvrs-gutter text-center text-sm font-medium text-cream/70">Featured with</p>
          <div className="reels-track-wrap relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="logos-marquee flex w-max items-center py-2">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 || undefined}
                  className="flex shrink-0 items-center pr-12 sm:pr-16"
                >
                  {[0, 1, 2].map((rep) =>
                    retailerLogos.map((logo) => (
                      <div
                        key={`${dup}-${rep}-${logo.name}`}
                        className="flex h-8 shrink-0 items-center justify-center px-5 sm:h-9 sm:px-7"
                      >
                        <img
                          src={logo.src}
                          alt={dup === 0 && rep === 0 ? logo.name : ""}
                          loading="eager"
                          decoding="async"
                          className="h-full w-auto shrink-0 object-contain [filter:brightness(0)_invert(1)]"
                        />
                      </div>
                    )),
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="events" aria-labelledby="events-heading" className="section-space bg-immersive-plain">
          <div className="unvrs-gutter">
            <RailHeader id="events-heading" title="Upcoming events" count={String(upcomingCaribangEvents.length).padStart(2, "0")} />
            <p className="mt-4 max-w-xl text-[15px] text-cream/70">
              LAST TICKETS for Caribang Festival Aruba. Event details and previous events are on the events page.
            </p>
            <div className="mt-8 flex flex-col items-start gap-8 md:flex-row md:items-end">
              {upcomingCaribangEvents.map((event) => (
                <EventCard key={event.title} {...event} />
              ))}
            </div>
            <p className="mt-8">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cream/80 transition-colors hover:text-cream"
              >
                Event details and previous events
                <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        <section id="menu" className="section-space overflow-hidden bg-immersive-plain">
          <div className="unvrs-gutter">
            <RailHeader title="Our Story" count="04" />
            <div className="mt-4 flex items-start gap-4">
              <img
                src={palmWit.url}
                alt=""
                aria-hidden="true"
                className="kk-spin-slow mt-1 h-12 w-12 shrink-0 object-contain"
              />
              <div className="max-w-2xl">
                <p className="font-display text-xl text-cream md:text-2xl">One Caribbean Family. Worldwide.</p>
                <p className="mt-3 text-[15px] text-cream/75 md:text-base">
                  From the islands of <StoryLink to="/aruba">Aruba</StoryLink> and{" "}
                  <StoryLink to="/curacao">Curaçao</StoryLink> to the cities of{" "}
                  <StoryLink to="/amsterdam">Amsterdam</StoryLink>, <StoryLink to="/rotterdam">Rotterdam</StoryLink> and{" "}
                  <StoryLink to="/den-haag">The Hague</StoryLink>, Caribang brings Caribbean music, culture and people
                  together across borders.
                </p>
              </div>
            </div>
          </div>
          <Carousel opts={{ align: "start", slidesToScroll: 1 }} aria-label="Our Story" className="mt-8">
            <CarouselContent className="ml-0 pl-5 md:pl-10">
              {storyCards.map((card) => (
                <CarouselItem key={card.title} className="basis-[78%] pl-4 sm:basis-[46%] lg:basis-[28%]">
                  <article className="relative aspect-[3/4] overflow-hidden bg-ink">
                    <img src={card.img} alt={card.alt} loading="lazy" className="h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                      <h3 className="font-display text-2xl text-cream">{card.title}</h3>
                      <p className="mt-2 text-sm text-cream/75">{card.desc}</p>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="unvrs-gutter mt-6 flex justify-end gap-3">
              <CarouselPrevious
                aria-label="Previous story"
                className="static size-11 translate-y-0 rounded-none border-cream/20 bg-cream/5 text-cream hover:bg-cream/15 hover:text-cream"
              />
              <CarouselNext
                aria-label="Next story"
                className="static size-11 translate-y-0 rounded-none border-cream/20 bg-cream/5 text-cream hover:bg-cream/15 hover:text-cream"
              />
            </div>
          </Carousel>
        </section>

        <section id="brand-showcase" aria-label="Caribang brand showcase" className="relative min-h-[70vh] overflow-hidden bg-ink">
          <img
            src={festivalFrames[0].img}
            alt={festivalFrames[0].alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
          <div className="unvrs-gutter relative z-10 flex min-h-[70vh] flex-col justify-between py-10 md:py-14">
            <div>
              <p className="text-sm text-cream/70">Caribang Festival</p>
              <h2 className="unvrs-rail-title mt-3 max-w-xl font-display text-cream">One island family</h2>
            </div>
            <div className="flex flex-col items-start gap-5 md:items-end md:text-right">
              <p className="max-w-md font-display text-3xl text-cream md:text-5xl">Grab your tickets</p>
              <a
                href={upcoming?.href ?? "https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-cream px-8 py-3 text-sm font-semibold text-ink"
              >
                Get tickets
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="flavors" aria-labelledby="past-events-heading" className="section-space bg-immersive-plain">
          <div className="unvrs-gutter">
            <RailHeader
              id="past-events-heading"
              title="Previous events"
              count={String(caribangPastEvents.length).padStart(2, "0")}
            />
            <p className="mt-4 max-w-xl text-[15px] text-cream/70">
              A look back at the nights we danced together, globally.
            </p>
          </div>
          <Carousel opts={{ align: "start", slidesToScroll: 1 }} aria-label="Previous events" className="mt-8">
            <CarouselContent className="ml-0 pl-5 md:pl-10">
              {caribangPastEvents.map((ev) => (
                <CarouselItem key={`${ev.title}-${ev.date}`} className="basis-[78%] pl-4 sm:basis-[46%] lg:basis-[28%]">
                  <article className="h-full overflow-hidden bg-cream/5">
                    <div className="aspect-[4/5] overflow-hidden bg-announcement-bg">
                      <img
                        src={ev.image}
                        alt={ev.imageAlt}
                        width={640}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full ${ev.atmosphere ? "object-cover" : "object-contain"}`}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl">{ev.title}</h3>
                      <p className="mt-2 text-sm text-cream/70">
                        {ev.venue}, {ev.city}
                      </p>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="unvrs-gutter mt-6 flex justify-end gap-3">
              <CarouselPrevious
                aria-label="Previous event"
                className="static size-11 translate-y-0 rounded-none border-cream/20 bg-cream/5 text-cream hover:bg-cream/15 hover:text-cream"
              />
              <CarouselNext
                aria-label="Next event"
                className="static size-11 translate-y-0 rounded-none border-cream/20 bg-cream/5 text-cream hover:bg-cream/15 hover:text-cream"
              />
            </div>
          </Carousel>
        </section>

        <section id="reels" className="section-space overflow-hidden bg-club-mix text-ink">
          <div
            data-reveal
            className="unvrs-gutter flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left"
          >
            <div>
              <h2 className="section-heading max-w-xl font-display text-white">Watch us on Instagram</h2>
            </div>
            <a
              href="https://www.instagram.com/caribang/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream"
            >
              Follow us <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </a>
          </div>
          <div className="reels-track-wrap relative mt-12 overflow-hidden">
            <div className="reels-marquee flex w-max py-3">
              {[0, 1].map((dup) => (
                <div key={dup} aria-hidden={dup === 1 || undefined} className="flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6">
                  {reels.map((reel, index) => (
                    <a
                      key={`${dup}-${index}-${reel.id}`}
                      href={reel.href}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={dup === 1 || index >= caribangReels.length ? -1 : undefined}
                      aria-label={`View Caribang reel ${(index % caribangReels.length) + 1} on Instagram`}
                      className="group relative isolate block aspect-[9/16] w-[240px] shrink-0 overflow-hidden rounded-[2rem] bg-ink/10 sm:w-[270px]"
                    >
                      <ReelVideo src={reel.src} poster={reel.poster} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-ink/65 via-ink/25 to-transparent"
                      />
                      <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-ink p-1.5 ring-1 ring-cream/40">
                          <img src={palmWit.url} alt="" aria-hidden="true" className="h-full w-full object-contain" />
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold tracking-tight text-cream drop-shadow-sm">
                          caribang
                          <BadgeCheck
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 fill-verified stroke-cream"
                            strokeWidth={2.5}
                          />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" aria-labelledby="visit-heading" className="section-space bg-immersive-plain">
          <div className="unvrs-gutter grid items-start gap-12 md:grid-cols-2 md:gap-16">
            <div className="min-w-0">
              <h2 id="visit-heading" className="unvrs-rail-title font-display">
                Where we go next
              </h2>
              <p className="mt-4 max-w-md text-base text-cream/75">
                Our upcoming events across the globe. Grab your tickets.
              </p>
              <EventGlobe markers={globeMarkers} className="mt-10 w-full" />
            </div>
            <ul className="grid gap-3 bg-cream/5 p-6 md:p-8">
              {upcomingCaribangEvents.map((event) => (
                <li key={event.title}>
                  <a
                    href={event.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get tickets for ${event.title}`}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-cream/15 py-4"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-xl">{event.title}</span>
                      <span className="block text-sm text-cream/70">{event.location}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-cream">
                      Get tickets
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="bg-immersive-plain px-5 pb-10 pt-16 text-cream md:px-10 md:pt-20">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="font-display text-lg">Follow us</p>
              <SocialTooltip className="mt-4 justify-start gap-3" items={socialItems} />
            </div>
            <div>
              <p className="font-display text-lg">Pages</p>
              <ul className="mt-4 space-y-2 text-sm text-cream/70">
                <li>
                  <Link to="/about" className="hover:text-cream">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-cream">
                    Events
                  </Link>
                </li>
                <li>
                  <Link to="/media" className="hover:text-cream">
                    Media
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-cream">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-display text-lg">Cities</p>
              <ul className="mt-4 space-y-2 text-sm text-cream/70">
                <li>
                  <Link to="/amsterdam" className="hover:text-cream">
                    Amsterdam
                  </Link>
                </li>
                <li>
                  <Link to="/rotterdam" className="hover:text-cream">
                    Rotterdam
                  </Link>
                </li>
                <li>
                  <Link to="/den-haag" className="hover:text-cream">
                    Den Haag
                  </Link>
                </li>
                <li>
                  <Link to="/aruba" className="hover:text-cream">
                    Aruba
                  </Link>
                </li>
                <li>
                  <Link to="/curacao" className="hover:text-cream">
                    Curaçao
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <img src={palmWit.url} alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
            <img src={logoWit.url} alt="Caribang" loading="lazy" className="h-16 w-auto max-w-[85%] object-contain md:h-24" />
          </div>
          <p className="mt-6 text-sm text-cream/60">© 2026 Caribang</p>
          <DesignCredit />
        </footer>
      </div>
    </MotionConfig>
  );
}
