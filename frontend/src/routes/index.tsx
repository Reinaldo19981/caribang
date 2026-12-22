import { createFileRoute, Link } from "@tanstack/react-router";
import { MotionConfig, motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { WordReveal, ease, once, useFinePointer } from "@/components/motion-kit";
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
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { EventGlobe } from "@/components/ui/event-globe";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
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

const dropTilts = [-6, 4, -3, 5];

function StoryLink({ to, children }: { to: "/aruba" | "/curacao" | "/amsterdam" | "/rotterdam" | "/den-haag"; children: string }) {
  return (
    <Link
      to={to}
      className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

function Index() {
  const motionRef = useScrollReveal();
  const fine = useFinePointer();
  return (
    <MotionConfig reducedMotion="user">
      <div ref={motionRef} className="caribang-motion min-h-screen bg-background text-foreground">
        <h1 className="sr-only">{homeTitle}</h1>
        <div className="bg-immersive-plain">
          <section
            id="top"
            className="relative aspect-[9/16] overflow-hidden rounded-b-[20px] bg-ink md:aspect-auto md:min-h-[84vh]"
          >
            <HeroVideo />
          </section>
        </div>

        <section id="events" aria-labelledby="events-heading" className="section-space bg-immersive px-6 text-cream">
          <div className="content-shell">
            <h2 id="events-heading" className="section-heading text-center font-display font-extrabold!">
              Upcoming events
            </h2>
            <div className="mt-8 flex flex-col items-center md:mt-12">
              <p className="mb-5 rounded-full bg-destructive px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-destructive-foreground">
                LAST TICKETS
              </p>
              {upcomingCaribangEvents.map((event) => (
                <EventCard key={event.title} {...event} />
              ))}
            </div>
            <p className="mt-8 text-center md:mt-10">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-cream/80 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
              >
                Event details and previous events
                <ArrowRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        <section
          id="available-in"
          aria-label="Featured with"
          className="overflow-hidden bg-immersive-plain pt-12 pb-3 md:pt-16 md:pb-5"
        >
          <p className="px-6 text-center text-sm font-medium tracking-normal text-white">Featured with</p>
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

        <section id="menu" className="relative overflow-hidden border-y border-cream/10 bg-immersive-plain">
          <div className="content-shell px-6 pt-20 pb-10 md:pt-24 md:pb-16">
            <div
              data-reveal
              className="flex flex-col items-start justify-between gap-6 text-cream md:flex-row md:items-end md:gap-10"
            >
              <h2 className="section-heading font-display">Our Story</h2>
              <div className="contents md:flex md:items-center md:gap-6">
                <div className="max-w-md">
                  <p className="font-display text-xl text-white md:text-2xl">One Caribbean Family. Worldwide.</p>
                  <p className="mt-3 text-[15px] text-white/80 md:text-base">
                    From the islands of <StoryLink to="/aruba">Aruba</StoryLink> and{" "}
                    <StoryLink to="/curacao">Curaçao</StoryLink> to the cities of{" "}
                    <StoryLink to="/amsterdam">Amsterdam</StoryLink>, <StoryLink to="/rotterdam">Rotterdam</StoryLink>{" "}
                    and <StoryLink to="/den-haag">The Hague</StoryLink>, Caribang brings Caribbean music, culture and
                    people together across borders.
                  </p>
                </div>
                <img
                  src={palmWit.url}
                  alt=""
                  aria-hidden="true"
                  className="kk-spin-slow order-first h-16 w-16 shrink-0 rounded-full border-4 border-white bg-ink p-2.5 md:order-none md:h-20 md:w-20"
                />
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden pb-20 md:pb-24">
            <div className="story-marquee flex w-max py-3">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 || undefined}
                  className="flex shrink-0 gap-6 pr-6 sm:gap-8 sm:pr-8"
                >
                  {storyCards.map((card, i) => (
                    <motion.article
                      data-m
                      key={`${dup}-${card.title}`}
                      className="group w-[80vw] max-w-[360px] shrink-0 rounded-[2rem] bg-cream p-5 sm:w-[340px] sm:max-w-none md:w-[360px]"
                      initial={{ opacity: 0, y: 48, rotate: dropTilts[i] ?? 0 }}
                      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.12 }}
                      {...(fine ? { whileHover: { rotate: -1.5, transition: { duration: 0.35, ease } } } : {})}
                    >
                      <div className="overflow-hidden rounded-[12px]">
                        <img
                          src={card.img}
                          alt={dup === 0 ? card.alt : ""}
                          loading="lazy"
                          className="zoom-on-hover aspect-[4/5] w-full object-cover"
                        />
                      </div>
                      <div className="px-1 pt-5 text-ink">
                        <h3 className="font-display text-2xl">{card.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed opacity-75">{card.desc}</p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <CaribangSections />

        <footer className="relative bg-immersive-plain pt-20 pb-14 text-center text-cream md:pt-24 md:pb-16">
          <div className="absolute top-0 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-cream bg-announcement-bg md:h-24 md:w-24">
            <motion.img
              data-m
              src={palmWit.url}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-12 w-auto md:h-14"
              whileInView={{ rotate: [0, -16, 13, -9, 5, 0] }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
            />
          </div>
          <img
            src={logoWit.url}
            alt="Caribang"
            loading="lazy"
            className="mx-auto h-16 w-auto max-w-[85%] object-contain md:h-24"
          />
          <p className="mt-12 font-display text-2xl font-semibold! tracking-normal! text-cream md:text-3xl">
            Follow us
          </p>
          <SocialTooltip className="mt-5 gap-3" items={socialItems} />
          <FooterLinks />
          <p className="mt-6 text-sm opacity-60">© 2026 Caribang</p>
          <DesignCredit />
        </footer>
      </div>
    </MotionConfig>
  );
}

// Stylised map coordinates (viewBox 1259×477). Aruba is the western island
// just north of the South American coast; Curaçao is the island to its east.
const globeMarkers = [
  { id: "aruba", x: 338, y: 212, label: "Aruba, 27 Dec", emoji: "1f1e6-1f1fc" },
  { id: "curacao", x: 363, y: 207, label: "Curaçao, 19 Dec", emoji: "1f1e8-1f1fc", below: true },
];

const festivalFrames = [
  {
    name: "Stage",
    img: festival1.url,
    alt: "Performers on stage at Caribang Festival",
    bgClass: "bg-club-4",
  },
  {
    name: "Friends",
    img: festival2.url,
    alt: "Friends enjoying Caribang Festival",
    bgClass: "bg-club-2",
  },
  {
    name: "Selfie",
    img: festival3.url,
    alt: "Festival guests taking a selfie under blue lights",
    bgClass: "bg-club-1",
  },
  {
    name: "Dance",
    img: festival4.url,
    alt: "Guest dancing at Caribang Festival",
    bgClass: "bg-club-3",
  },
] as const;

const reels = Array.from({ length: 4 }, () => caribangReels).flat();

function CaribangSections() {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setFrameIndex((i) => (i + 1) % festivalFrames.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  const activeFrame = festivalFrames[frameIndex] ?? festivalFrames[0];

  return (
    <>
      <section id="brand-showcase" aria-label="Caribang brand showcase" className="bg-background">
        <div className="grid w-full grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink sm:aspect-square md:aspect-auto md:h-[min(50vw,680px)]">
            {festivalFrames.map((frame, i) => (
              <img
                key={frame.name}
                src={frame.img}
                alt={i === frameIndex ? frame.alt : ""}
                aria-hidden={i !== frameIndex || undefined}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${i === frameIndex ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
              aria-hidden="true"
            />
            <motion.img
              data-m
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.4, ease: "easeInOut", repeat: Infinity }}
              src={palmWit.url}
              alt="Caribang icon"
              className="absolute bottom-5 left-1/2 z-10 h-auto w-16 -translate-x-1/2 drop-shadow-lg sm:w-24 md:right-10 md:bottom-10 md:left-auto md:w-28 md:translate-x-0 lg:w-32"
            />
          </div>
          <div
            className={`flex h-40 items-center justify-center px-10 py-8 transition-colors sm:h-auto sm:aspect-[2/1] sm:p-10 duration-300 md:aspect-auto md:h-[min(50vw,680px)] md:p-16 ${activeFrame.bgClass}`}
          >
            <motion.img
              data-m
              key={frameIndex}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 14 }}
              src={logoWit.url}
              alt="Caribang"
              className="h-auto w-[62%] max-w-[440px] md:w-[76%]"
            />
          </div>
        </div>
      </section>

      <section id="flavors" aria-labelledby="past-events-heading" className="bg-immersive text-cream">
        <div className="content-shell section-space px-6">
          <h2 id="past-events-heading" className="section-heading font-display">
            <WordReveal text="Previous events" stagger={0.18} />
          </h2>
          <p className="mt-4 max-w-xl text-[15px] text-white md:text-base">
            A look back at the nights we danced together, globally.
          </p>
          <Carousel opts={{ align: "start", slidesToScroll: 1 }} aria-label="Previous events" className="mt-8 md:mt-12">
            <CarouselContent className="-ml-5">
              {caribangPastEvents.map((ev) => (
                <CarouselItem key={`${ev.title}-${ev.date}`} className="basis-[86%] pl-5 sm:basis-1/2 lg:basis-1/3">
                  <article className="h-full overflow-hidden rounded-2xl border border-cream/15 bg-cream/5">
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
            <div className="mt-6 flex justify-end gap-3">
              <CarouselPrevious
                aria-label="Previous event"
                className="static size-11 translate-y-0 border-cream/20 bg-cream/5 text-cream hover:bg-cream/15 hover:text-cream"
              />
              <CarouselNext
                aria-label="Next event"
                className="static size-11 translate-y-0 border-cream/20 bg-cream/5 text-cream hover:bg-cream/15 hover:text-cream"
              />
            </div>
          </Carousel>
        </div>
      </section>

      <section id="reels" className="section-space overflow-hidden bg-club-mix text-ink">
        <div
          data-reveal
          className="content-shell flex flex-col items-center gap-6 px-6 text-center md:flex-row md:items-end md:justify-between md:text-left"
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

      <section id="visit" aria-labelledby="visit-heading" className="bg-immersive text-cream">
        <div className="content-shell section-space px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="min-w-0">
              <h2 id="visit-heading" data-reveal className="section-heading font-display">
                Where we go next
              </h2>
              <p className="mt-4 max-w-md text-base text-white">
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
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-cream/15 bg-cream/5 p-4 transition-colors hover:bg-cream/10"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-xl">{event.title}</span>
                      <span className="block text-sm text-white">{event.location}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink">
                      Get tickets
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <EventGlobe markers={globeMarkers} className="mt-14 w-full" />
        </div>
      </section>
    </>
  );
}
