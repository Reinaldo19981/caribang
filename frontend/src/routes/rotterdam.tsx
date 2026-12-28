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

const title = "Caribang Rotterdam | Caribbean club nights on the Maas";
const description =
  "Caribang in Rotterdam: earlier nights at Sahara, Superdisco and Hoek van Holland. No new dates yet; follow @caribang on Instagram for announcements.";

export const Route = createFileRoute("/rotterdam")({
  head: () => pageSeo(title, description, "/rotterdam"),
  component: RotterdamPage,
});

const pastInCity = caribangPastEvents.filter(
  (event) => event.city === "Rotterdam" || event.city === "Hoek van Holland",
);

function RotterdamPage() {
  return (
    <CaribangPageLayout
      title="Caribang Rotterdam"
      description="From club nights in the city to a beach party on the coast: Caribang brings Caribbean music to Rotterdam."
      back={{ to: "/", label: "Back to home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Caribbean energy on the Maas"
        media={<BrandPanel bgClass="bg-club-4" />}
      >
        <p>
          Rotterdam is a city with a large Caribbean community, and you feel that on the dance
          floor. In November 2025 Caribang played Sahara with Caribang presents Essovilla, around
          the DJ you know from our live sets.
        </p>
        <p>
          A month earlier Caribang was part of the Pikaboo Halloween Party at Superdisco. And on
          the coast, in Rotterdam's Hoek van Holland, we celebrated Caribang At The Beach at
          Beachclub Pep in September 2025.
        </p>
        <p>
          Want to watch the Essovilla sets again? They are on our{" "}
          <Link
            to="/media"
            className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            media page
          </Link>
          .
        </p>
      </LocalIntro>
      <NoDatesListed city="Rotterdam" />
      <PastEditions
        lang="en"
        heading="Earlier editions in Rotterdam"
        intro="Caribang nights in Rotterdam and Hoek van Holland, as listed on public event listings."
        events={pastInCity}
      />
      <OtherPlaces current="/rotterdam" lang="en" />
    </CaribangPageLayout>
  );
}
