import { createFileRoute, Link } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import {
  BrandPanel,
  LocalIntro,
  NoDatesListed,
  OtherPlaces,
  PastEditions,
} from "@/components/LocalSections";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { pageSeo } from "@/lib/seo";

const title = "Caribang The Hague | Caribbean music close to home";
const description =
  "Caribang for The Hague: no dates announced yet. Follow @caribang on Instagram for new editions and see events in the Caribbean.";

export const Route = createFileRoute("/den-haag")({
  head: () => pageSeo(title, description, "/den-haag"),
  component: DenHaagPage,
});

const nearby = caribangPastEvents.filter((event) => event.city === "Hoek van Holland");

function DenHaagPage() {
  return (
    <CaribangPageLayout
      title="Caribang The Hague"
      description="Caribbean club music for The Hague. No date yet, and a place to stay up to date."
      back={{ to: "/", label: "Back to home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Caribang for The Hague"
        media={<BrandPanel bgClass="bg-club-3" />}
      >
        <p>
          The Hague has a large Caribbean community, with many Arubans and Curaçaoans who hold the
          music of the islands close. That is exactly the crowd Caribang exists for.
        </p>
        <p>
          There is no Caribang edition in The Hague on the calendar yet. We have been nearby: in
          September 2025 we celebrated Caribang At The Beach in Hoek van Holland, and in{" "}
          <Link
            to="/rotterdam"
            className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            Rotterdam
          </Link>{" "}
          we played Sahara and Superdisco.
        </p>
        <p>
          Until then you can watch Essovilla's live sets on our{" "}
          <Link
            to="/media"
            className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            media page
          </Link>
          .
        </p>
      </LocalIntro>
      <NoDatesListed city="The Hague" />
      <PastEditions
        lang="en"
        heading="Near The Hague"
        intro="The closest earlier Caribang edition, on the coast of Hoek van Holland."
        events={nearby}
      />
      <OtherPlaces current="/den-haag" lang="en" />
    </CaribangPageLayout>
  );
}
