import { createFileRoute, Link } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import {
  BrandPanel,
  LiveSetsFor,
  LocalIntro,
  OtherPlaces,
  PastEventFeature,
  UpcomingEventFeature,
} from "@/components/LocalSections";
import { caribangEvents } from "@/lib/caribang-events";
import { pageSeo } from "@/lib/seo";

const title = "Caribang Aruba | Caribang X Papiamentu/o.tv and Live Sets";
const description =
  "Caribang X Papiamentu/o.tv is at The Village, Aruba on 8 January 2027. Watch live sets from earlier Caribang nights on Aruba.";

export const Route = createFileRoute("/aruba")({
  head: () => pageSeo(title, description, "/aruba"),
  component: ArubaPage,
});

const festival = caribangEvents.find((event) => event.slug === "caribang-festival-aruba-2026")!;
const upcoming = caribangEvents.find((event) => event.slug === "caribang-papiamentu-aruba-2027")!;
const linkClass =
  "font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

function ArubaPage() {
  return (
    <CaribangPageLayout
      title="Caribang Aruba"
      description="Caribbean club music, island energy and the Caribang family on One Happy Island."
      back={{ to: "/", label: "Back to home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Where the island nights come alive"
        media={<BrandPanel bgClass="bg-club-2" />}
      >
        <p>
          Aruba is a regular stop for Caribang. Caribang Aruba in January 2025 and Caribang
          Worldwide Aruba in July and December 2025 were all captured in Essovilla's live sets, and
          Essovilla also played Aruba's Carnival Grand Parade 2026.
        </p>
        <p>
          On Friday 8 January 2027, Caribang X Papiamentu/o.tv is at The Village from 22:00 to
          04:00.
        </p>
        <p>
          On 27 December 2026, Caribang Festival took over Mainstreet from 19:00 to 01:00,
          eight days after{" "}
          <Link to="/curacao" className={linkClass}>
            Caribang Curaçao
          </Link>
          .
        </p>
        <p>
          New to Caribang? Read{" "}
          <Link to="/about" className={linkClass}>
            our story
          </Link>{" "}
          or see{" "}
          <Link to="/events" className={linkClass}>
            previous events
          </Link>
          .
        </p>
      </LocalIntro>
      <UpcomingEventFeature event={upcoming} />
      <PastEventFeature event={festival} />
      <LiveSetsFor
        match="Aruba"
        heading="Live sets from Aruba"
        intro="Relive previous Caribang nights on the island through Essovilla's sets on the official Caribang YouTube channel."
      />
      <OtherPlaces current="/aruba" lang="en" />
    </CaribangPageLayout>
  );
}
