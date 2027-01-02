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
import islandRootsImage from "@/assets/caribang-stage-night.jpg.asset.json";
import islandFamilyImage from "@/assets/caribang-djs-crowd.jpg.asset.json";
import danceFloorImage from "@/assets/caribang-dance-floor.jpg.asset.json";
import festivalMomentImage from "@/assets/caribang-dj-moment.jpg.asset.json";
import { upcomingCaribangEvents } from "@/lib/caribang-events";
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
import heroFlyer from "@/assets/caribang-hero-event-flyer.png.asset.json";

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
  "Experience Caribang in Amsterdam, Rotterdam, The Hague, Aruba and Curaçao. Discover Caribbean music, club nights and festivals.";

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
      className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
  { img: festival1.url, alt: "Performers on stage at Caribang Festival" },
  { img: festival2.url, alt: "Friends enjoying Caribang Festival" },
  { img: festival3.url, alt: "Festival guests taking a selfie under blue lights" },
  { img: festival4.url, alt: "Guest dancing at Caribang Festival" },
] as const;

const cities = [
  { to: "/amsterdam" as const, label: "Amsterdam" },
  { to: "/rotterdam" as const, label: "Rotterdam" },
  { to: "/den-haag" as const, label: "The Hague" },
  { to: "/aruba" as const, label: "Aruba" },
  { to: "/curacao" as const, label: "Curaçao" },
];

const reels = Array.from({ length: 4 }, () => caribangReels).flat();

function Index() {
  const motionRef = useScrollReveal();

  return (
    <MotionConfig reducedMotion="user">
      <div ref={motionRef} className="caribang-motion min-h-screen bg-background text-foreground">
        <h1 className="sr-only">{homeTitle}</h1>

        <section id="top" className="relative min-h-[calc(100svh-36px)] overflow-hidden bg-ink">
          <img
            src={islandRootsImage.url}
            alt=""
            aria-hidden="true"
            className="kk-hero-img absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20" aria-hidden="true" />
          <div className="hero-copy ade-gutter relative z-10 flex min-h-[calc(100svh-36px)] flex-col justify-end pt-28 md:pt-24">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="hero-copy-group flex max-w-5xl flex-col items-start gap-2">
                <p className="kk-rise hero-title font-display text-[2.15rem] leading-[0.95] tracking-[-0.04em] text-cream sm:text-5xl md:text-[4.75rem]">
                  Caribbean Music & Events
                </p>
                <p className="kk-rise kk-rise-2 hero-support max-w-xl text-sm text-cream/85 md:text-base">
                  Club nights, festivals and island energy from Amsterdam to Aruba and Curaçao.
                </p>
                <Link
                  to="/about"
                  className="kk-rise kk-rise-3 hero-story inline-flex items-center gap-2 text-sm font-semibold leading-none text-cream md:text-base"
                >
                  Our story
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
              <div className="hero-event flex w-full max-w-xl flex-col items-start gap-4">
                <img
                  src={heroFlyer.url}
                  alt="Caribang X Papiamentu/o.tv flyer for Friday 8 January 2027 at The Village, Aruba"
                  width={1152}
                  height={447}
                  className="h-auto w-full"
                />
                <a
                  href={upcomingCaribangEvents[0]?.href ?? "https://theeventoapp.com/@caribang/caribang"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-ink"
                >
                  Get Tickets
                  <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="events"
          aria-labelledby="upcoming-events-heading"
          className="section-space bg-background"
        >
          <div className="ade-gutter">
            <h2
              data-reveal
              id="upcoming-events-heading"
              className="border-b border-ink/20 pb-4 font-display text-3xl text-ink md:text-4xl"
            >
              Upcoming events
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {upcomingCaribangEvents.map((event) => (
                <article
                  key={event.slug}
                  className="event-poster max-w-xl overflow-hidden bg-ink/5"
                >
                  <Link to="/events/$slug" params={{ slug: event.slug }} className="block">
                    <div className="overflow-hidden bg-announcement-bg">
                      <img
                        src={event.image}
                        alt={`${event.title} official event artwork`}
                        width={1680}
                        height={652}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl text-ink">{event.title}</h3>
                      <p className="mt-2 text-sm text-ink/70">
                        {event.venue}, {event.country}
                      </p>
                      <p className="mt-1 text-sm text-ink/55">{event.date}</p>
                    </div>
                  </Link>
                  <div className="px-5 pb-5">
                    <a
                      href={event.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream"
                    >
                      Get Tickets
                      <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="available-in"
          aria-label="Partner logos"
          className="overflow-hidden bg-background py-10"
        >
          <div className="reels-track-wrap relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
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
                          className="h-full w-auto shrink-0 object-contain [filter:brightness(0)]"
                        />
                      </div>
                    )),
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="menu" aria-labelledby="story-cards-heading" className="section-space overflow-hidden bg-background">
          <Carousel opts={{ align: "start", slidesToScroll: 1 }} aria-label="Caribang nights">
            <div data-reveal className="ade-gutter flex items-end justify-between gap-6">
              <h2 id="story-cards-heading" className="font-display text-3xl text-ink md:text-4xl">
                Caribang nights
              </h2>
              <div className="flex shrink-0 gap-3">
                <CarouselPrevious
                  aria-label="Previous story card"
                  className="static size-11 translate-y-0 rounded-none border-ink/20 bg-transparent text-ink hover:bg-ink/5 hover:text-ink"
                />
                <CarouselNext
                  aria-label="Next story card"
                  className="static size-11 translate-y-0 rounded-none border-ink/20 bg-transparent text-ink hover:bg-ink/5 hover:text-ink"
                />
              </div>
            </div>
            <div className="ade-gutter mt-10">
            <CarouselContent className="mt-0">
              {storyCards.map((card) => (
                <CarouselItem key={card.title} className="basis-[78%] sm:basis-[46%] lg:basis-[28%]">
                  <article className="story-card relative aspect-[3/4] overflow-hidden">
                    <img src={card.img} alt={card.alt} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                    <div className="relative flex h-full flex-col justify-end p-5 md:p-6">
                      <h3 className="font-display text-2xl text-cream md:text-3xl">{card.title}</h3>
                      <p className="mt-2 max-w-sm text-sm text-cream/80">{card.desc}</p>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            </div>
          </Carousel>
        </section>

        <section className="section-space bg-background" aria-labelledby="family-heading">
          <div className="ade-gutter">
            <h2 data-reveal id="family-heading" className="ade-title max-w-3xl font-display text-ink">
              One Caribbean Family. Worldwide.
            </h2>
            <div data-reveal className="mt-10 grid gap-8 md:grid-cols-3 md:items-start">
              <p className="font-display text-2xl text-ink">From the islands to the cities</p>
              <p className="text-[15px] leading-relaxed text-ink/75 md:text-base">
                From the islands of <StoryLink to="/aruba">Aruba</StoryLink> and{" "}
                <StoryLink to="/curacao">Curaçao</StoryLink> to the cities of{" "}
                <StoryLink to="/amsterdam">Amsterdam</StoryLink>, <StoryLink to="/rotterdam">Rotterdam</StoryLink> and{" "}
                <StoryLink to="/den-haag">The Hague</StoryLink>, Caribang brings Caribbean music, culture and people
                together across borders.
              </p>
              <Link
                to="/about"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream"
              >
                Read our story
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div data-reveal-group className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {festivalFrames.map((frame) => (
                <figure key={frame.alt} className="story-card min-w-0 overflow-hidden">
                  <img src={frame.img} alt={frame.alt} className="aspect-[3/4] w-full object-cover" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="flavors" aria-labelledby="past-events-heading" className="section-space overflow-hidden bg-background">
          <div className="ade-gutter">
            <h2 data-reveal id="past-events-heading" className="border-b border-ink/20 pb-4 font-display text-3xl text-ink md:text-4xl">
              Previous events
            </h2>
          </div>
          <Carousel opts={{ align: "start", slidesToScroll: 1 }} aria-label="Previous events" className="mt-10">
            <div className="ade-gutter">
            <CarouselContent>
              {caribangPastEvents.map((ev, index) => (
                <CarouselItem key={`${ev.title}-${ev.date}`} className="basis-[86%] sm:basis-[46%] lg:basis-[28%]">
                  <article className="relative h-full">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-2 top-8 z-0 font-display text-[7rem] leading-none text-ink/10 md:text-[9rem]"
                    >
                      {index + 1}
                    </span>
                    <div className="event-poster relative z-10 overflow-hidden bg-ink/5">
                      <div className="aspect-[4/5] overflow-hidden bg-announcement-bg">
                        <img
                          src={ev.image}
                          alt={ev.imageAlt}
                          width={640}
                          height={800}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-xl text-ink">{ev.title}</h3>
                        <p className="mt-2 text-sm text-ink/70">
                          {ev.venue}, {ev.city}
                        </p>
                        <p className="mt-1 text-sm text-ink/55">{ev.date}</p>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            </div>
            <div className="ade-gutter mt-6 flex justify-end gap-3">
              <CarouselPrevious
                aria-label="Previous event"
                className="static size-11 translate-y-0 rounded-none border-ink/20 bg-transparent text-ink hover:bg-ink/5 hover:text-ink"
              />
              <CarouselNext
                aria-label="Next event"
                className="static size-11 translate-y-0 rounded-none border-ink/20 bg-transparent text-ink hover:bg-ink/5 hover:text-ink"
              />
            </div>
          </Carousel>
        </section>

        <section id="reels" className="section-space overflow-hidden bg-club-mix text-ink">
          <div
            data-reveal
            className="ade-gutter flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left"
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
          <div className="reels-track-wrap ade-gutter relative mt-12 overflow-hidden">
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
                      className="group relative isolate block aspect-[9/16] w-[min(72vw,240px)] shrink-0 overflow-hidden rounded-[2rem] bg-ink/10 sm:w-[270px]"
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

        <section id="visit" aria-labelledby="visit-heading" className="section-space bg-background">
          <div className="ade-gutter grid items-start gap-12 md:grid-cols-2 md:gap-16">
            <div data-reveal className="min-w-0">
              <h2 id="visit-heading" className="ade-title font-display text-ink">
                Where we gather
              </h2>
              <p className="mt-4 max-w-md text-base text-ink/75">
                Caribang nights across Europe and the Caribbean.
              </p>
              <EventGlobe markers={globeMarkers} className="mt-10 w-full" />
            </div>
            <ul data-reveal-group className="grid gap-3">
              {cities.map((city) => (
                <li key={city.to}>
                  <Link
                    to={city.to}
                    className="city-row grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-ink/15 py-4"
                  >
                    <span className="font-display text-xl text-ink">{city.label}</span>
                    <ArrowRight className="size-4 text-ink" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="ade-gutter bg-immersive-plain pb-28 pt-16 text-cream md:pb-16 md:pt-20">
          <div data-reveal className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="font-display text-5xl md:text-6xl">Social</p>
              <SocialTooltip className="mt-6 justify-start gap-3" items={socialItems} />
            </div>
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <p className="font-display text-lg">Information</p>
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
                  <li>
                    <Link to="/privacy" className="hover:text-cream">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-display text-lg">Cities</p>
                <ul className="mt-4 space-y-2 text-sm text-cream/70">
                  {cities.map((city) => (
                    <li key={city.to}>
                      <Link to={city.to} className="hover:text-cream">
                        {city.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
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
