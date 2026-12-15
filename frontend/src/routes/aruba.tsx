import { createFileRoute, Link } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import {
  BrandPanel,
  LiveSetsFor,
  LocalIntro,
  OtherPlaces,
  UpcomingEventFeature,
} from "@/components/LocalSections";
import { caribangEvents } from "@/lib/caribang-events";
import { pageSeo } from "@/lib/seo";

const title = "Caribang Aruba | Caribang Festival Aruba 2026 and Live Sets";
const description =
  "Caribang Festival Aruba comes to Mainstreet on 27 December 2026. Get official tickets and watch live sets from previous Caribang nights on Aruba.";

export const Route = createFileRoute("/aruba")({
  head: () => pageSeo(title, description, "/aruba"),
  component: ArubaPage,
});

const festival = caribangEvents.find((event) => event.slug === "caribang-festival-aruba-2026")!;
const linkClass =
  "font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream";

function ArubaPage() {
  return (
    <CaribangPageLayout
      eyebrow="Caribang Aruba"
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
          On 27 December 2026, Caribang Festival Aruba takes over Mainstreet from 19:00 to 01:00,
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
            all upcoming events
          </Link>
          .
        </p>
      </LocalIntro>
      <UpcomingEventFeature event={festival} />
      <LiveSetsFor
        match="Aruba"
        heading="Live sets from Aruba"
        intro="Relive previous Caribang nights on the island through Essovilla's sets on the official Caribang YouTube channel."
      />
      <OtherPlaces current="/aruba" lang="en" />
    </CaribangPageLayout>
  );
}
