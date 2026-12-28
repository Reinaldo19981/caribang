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
import { upcomingCaribangEvents } from "@/lib/caribang-events";
import { HeroVideo } from "@/components/HeroVideo";
import islandRootsImage from "@/assets/caribang-stage-night.jpg.asset.json";
import islandFamilyImage from "@/assets/caribang-djs-crowd.jpg.asset.json";
import danceFloorImage from "@/assets/caribang-dance-floor.jpg.asset.json";
import festivalMomentImage from "@/assets/caribang-dj-moment.jpg.asset.json";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { EventGlobe, type GlobeMarker } from "@/components/ui/event-globe";
import { ReelVideo } from "@/components/ReelVideo";
import { caribangReels } from "@/lib/caribang-reels";
import festival1 from "@/assets/caribang-festival-1.jpg.asset.json";
import festival2 from "@/assets/caribang-festival-2.jpg.asset.json";
import festival3 from "@/assets/caribang-festival-3.jpg.asset.json";
import festival4 from "@/assets/caribang-festival-4.jpg.asset.json";
import { SocialTooltip } from "@/components/ui/social-media";
import { DesignCredit } from "@/components/DesignCredit";
import { FooterLinks } from "@/components/FooterLinks";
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
    meta: "Stage lights",
    desc: "Caribbean sounds and island energy are at the heart of every Caribang celebration.",
  },
  {
    title: "One island family",
    img: islandFamilyImage.url,
    alt: "Two Caribang DJs posing in front of the crowd",
    meta: "Aruba to Amsterdam",
    desc: "From Aruba and Curaçao to Amsterdam, Caribang brings people together through music.",
  },
  {
    title: "Made for the dance floor",
    img: danceFloorImage.url,
    alt: "Friends cheering at the front of the Caribang dance floor",
    meta: "Latin, urban, Caribbean",
    desc: "Latin, urban and Caribbean rhythms keep the energy moving all night.",
  },
  {
    title: "Moments to remember",
    img: festivalMomentImage.url,
    alt: "Caribang DJ smiling behind the decks",
    meta: "The Caribang experience",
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

function Index() {
  const motionRef = useScrollReveal();
  const upcoming = upcomingCaribangEvents[0];

  return (
    <MotionConfig reducedMotion="user">
      <div ref={motionRef} className="caribang-motion min-h-screen bg-immersive-plain text-cream">
        <h1 className="sr-only">{homeTitle}</h1>

        <section id="top" className="relative min-h-[calc(100vh-92px)] overflow-hidden bg-ink">
          <HeroVideo />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-1 gap-2 px-6 pb-6 text-sm text-cream sm:grid-cols-3">
            <p>Caribbean Music & Events</p>
            <p className="sm:text-center">Aruba · 27 December 2026</p>
            <p className="sm:text-right">Mainstreet</p>
          </div>
        </section>

        <section
          id="available-in"
          aria-label="Featured with"
          className="overflow-hidden bg-immersive-plain py-8 md:py-10"
        >
          <p className="preview-gutter text-center text-sm font-medium text-cream/70">Featured with</p>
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

        {upcoming && (
          <section id="events" aria-labelledby="events-heading" className="relative min-h-screen overflow-hidden bg-ink">
            <img
              src={festival1.url}
              alt="Performers on stage at Caribang Festival"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
            <div className="relative z-10 flex min-h-screen flex-col items-center justify-end px-6 pb-16 text-center md:pb-20">
              <p className="mb-5 rounded-full bg-destructive px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-destructive-foreground">
                LAST TICKETS
              </p>
              <h2 id="events-heading" className="font-display text-4xl text-cream md:text-6xl">
                {upcoming.title}
              </h2>
              <p className="mt-3 text-sm text-cream/80 md:text-base">
                {upcoming.date} · {upcoming.location}
              </p>
              <a
                href={upcoming.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-ink"
              >
                Get tickets
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                to="/events"
                className="mt-5 text-sm font-semibold text-cream/80 underline decoration-cream/30 underline-offset-4 hover:text-cream"
              >
                Event details and previous events
              </Link>
            </div>
          </section>
        )}

        <section id="menu" aria-label="Our Story">
          {storyCards.map((card) => (
            <article key={card.title} className="relative min-h-screen overflow-hidden bg-ink">
              <img src={card.img} alt={card.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
              <div className="relative z-10 flex min-h-screen flex-col items-center justify-end px-6 pb-16 text-center md:pb-20">
                <h2 className="font-display text-4xl text-cream md:text-6xl">{card.title}</h2>
                <p className="mt-3 text-sm text-cream/80 md:text-base">{card.meta}</p>
                <p className="mt-4 max-w-lg text-[15px] text-cream/75">{card.desc}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="brand-showcase" aria-label="Caribang brand showcase" className="grid grid-cols-2 gap-0 md:grid-cols-4">
          {festivalFrames.map((frame) => (
            <figure key={frame.name} className="relative aspect-[3/4] overflow-hidden bg-ink md:aspect-[4/5]">
              <img src={frame.img} alt={frame.alt} loading="lazy" className="h-full w-full object-cover" />
            </figure>
          ))}
        </section>

        <section id="about-statement" className="preview-gutter preview-open bg-immersive-plain">
          <div className="flex items-start gap-5">
            <img
              src={palmWit.url}
              alt=""
              aria-hidden="true"
              className="kk-spin-slow mt-1 h-12 w-12 shrink-0 object-contain md:h-14 md:w-14"
            />
            <h2 className="preview-statement max-w-6xl font-display text-cream">
              From the islands of <StoryLink to="/aruba">Aruba</StoryLink> and{" "}
              <StoryLink to="/curacao">Curaçao</StoryLink> to the cities of{" "}
              <StoryLink to="/amsterdam">Amsterdam</StoryLink>, <StoryLink to="/rotterdam">Rotterdam</StoryLink> and{" "}
              <StoryLink to="/den-haag">The Hague</StoryLink>, Caribang brings Caribbean music, culture and people
              together across borders.
            </h2>
          </div>
          <div className="mt-16 grid gap-10 border-t border-cream/15 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <p className="text-sm font-medium text-cream/60">Where we gather</p>
            <div className="grid gap-8 sm:grid-cols-2">
              <ul className="space-y-2 text-[15px] text-cream/80">
                <li>
                  <StoryLink to="/aruba">Aruba</StoryLink>
                </li>
                <li>
                  <StoryLink to="/curacao">Curaçao</StoryLink>
                </li>
                <li>
                  <StoryLink to="/amsterdam">Amsterdam</StoryLink>
                </li>
              </ul>
              <ul className="space-y-2 text-[15px] text-cream/80">
                <li>
                  <StoryLink to="/rotterdam">Rotterdam</StoryLink>
                </li>
                <li>
                  <StoryLink to="/den-haag">The Hague</StoryLink>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
                  >
                    About Caribang
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="flavors" aria-labelledby="past-events-heading" className="preview-gutter section-space bg-immersive-plain">
          <h2 id="past-events-heading" className="text-center font-display text-4xl md:text-6xl">
            Previous events
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[15px] text-cream/70">
            A look back at the nights we danced together, globally.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {caribangPastEvents.map((ev) => (
              <article key={`${ev.title}-${ev.date}`} className="min-w-0">
                <div className="aspect-[4/5] overflow-hidden bg-ink">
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
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg">{ev.title}</h3>
                  <p className="shrink-0 text-sm text-cream/60">
                    {ev.venue}, {ev.city}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="reels" className="preview-gutter section-space bg-immersive-plain">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-4xl md:text-6xl">Watch us on Instagram</h2>
            <a
              href="https://www.instagram.com/caribang/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cream"
            >
              Follow us <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {caribangReels.map((reel, index) => (
              <a
                key={reel.id}
                href={reel.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`View Caribang reel ${index + 1} on Instagram`}
                className="group relative isolate block aspect-[9/16] overflow-hidden bg-ink"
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
        </section>

        <section id="visit" aria-labelledby="visit-heading" className="preview-gutter section-space bg-immersive-plain">
          <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
            <div className="min-w-0">
              <h2 id="visit-heading" className="font-display text-4xl md:text-6xl">
                Where we go next
              </h2>
              <p className="mt-4 max-w-md text-base text-cream/75">
                Our upcoming events across the globe. Grab your tickets.
              </p>
            </div>
            <ul className="grid gap-3">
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
          <EventGlobe markers={globeMarkers} className="mt-14 w-full" />
        </section>

        <footer className="bg-immersive-plain px-6 pb-10 pt-20 text-cream md:pb-12 md:pt-28">
          <a
            href={upcoming?.href ?? "https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646"}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto block max-w-4xl text-center font-display text-4xl leading-tight tracking-[-0.04em] text-cream underline decoration-cream/40 underline-offset-8 hover:decoration-cream md:text-6xl"
          >
            Get tickets
          </a>
          <div className="mt-16 grid items-center gap-6 border-t border-cream/15 pt-6 text-sm text-cream/60 md:grid-cols-3">
            <Link to="/" aria-label="Caribang home" className="inline-flex items-center gap-2 justify-self-start">
              <img src={palmWit.url} alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
              <img src={logoWit.url} alt="Caribang" loading="lazy" className="h-4 w-auto object-contain" />
            </Link>
            <SocialTooltip className="justify-center gap-3" items={socialItems} />
            <p className="md:justify-self-end">© 2026 Caribang</p>
          </div>
          <FooterLinks />
          <DesignCredit />
        </footer>
      </div>
    </MotionConfig>
  );
}
