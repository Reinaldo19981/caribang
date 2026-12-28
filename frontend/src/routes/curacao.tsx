import { createFileRoute, Link } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import {
  BrandPanel,
  LocalIntro,
  OtherPlaces,
  PastEventFeature,
} from "@/components/LocalSections";
import { caribangEvents } from "@/lib/caribang-events";
import { pageSeo } from "@/lib/seo";

const title = "Caribang Curaçao | 19 December 2026 at Skondi";
const description =
  "Caribang Curaçao took place at Skondi on 19 December 2026, 21:00 to 03:00. Caribbean club music in Curaçao.";

export const Route = createFileRoute("/curacao")({
  head: () => pageSeo(title, description, "/curacao"),
  component: CuracaoPage,
});

const party = caribangEvents.find((event) => event.slug === "caribang-curacao-2026")!;
const linkClass =
  "font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

function CuracaoPage() {
  return (
    <CaribangPageLayout
      eyebrow="Caribang Curaçao"
      title="Caribang Curaçao"
      description="Caribbean bangers on Dushi Kòrsou. Caribang brought the islands together this December."
      back={{ to: "/", label: "Back to home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Caribbean club music on Curaçao"
        media={<BrandPanel bgClass="bg-club-3" />}
      >
        <p>
          Curaçao and Aruba are the islands at the heart of Caribang. On 19 December 2026, Caribang
          Curaçao filled Skondi from 21:00 to 03:00.
        </p>
        <p>
          The night brought the Caribbean club genres Caribang is built on, from the platform that
          started in 2019 as a YouTube channel and has brought its community to club nights and
          festivals since 2021.
        </p>
        <p>
          The island run continued eight days later with{" "}
          <Link to="/aruba" className={linkClass}>
            Caribang Festival Aruba
          </Link>
          . Want a taste first? Watch the live sets on our{" "}
          <Link to="/media" className={linkClass}>
            media page
          </Link>
          .
        </p>
      </LocalIntro>
      <PastEventFeature event={party} />
      <OtherPlaces current="/curacao" lang="en" />
    </CaribangPageLayout>
  );
}
