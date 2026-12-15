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

const title = "Caribang Rotterdam | Caribische clubavonden aan de Maas";
const description =
  "Caribang in Rotterdam: eerdere avonden in Sahara, Superdisco en Hoek van Holland. Nog geen nieuwe data, volg @caribang op Instagram voor aankondigingen.";

export const Route = createFileRoute("/rotterdam")({
  head: () => pageSeo(title, description, "/rotterdam", { lang: "nl" }),
  component: RotterdamPage,
});

const pastInCity = caribangPastEvents.filter(
  (event) => event.city === "Rotterdam" || event.city === "Hoek van Holland",
);

function RotterdamPage() {
  return (
    <CaribangPageLayout
      lang="nl"
      eyebrow="Caribang Rotterdam"
      title="Caribang Rotterdam"
      description="Van clubnachten in de stad tot een strandfeest aan de kust: Caribang brengt Caribische muziek naar Rotterdam."
      back={{ to: "/", label: "Terug naar home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Caribische energie aan de Maas"
        media={<BrandPanel bgClass="bg-club-4" />}
      >
        <p>
          Rotterdam is een stad met een grote Caribische gemeenschap, en dat voel je op de
          dansvloer. In november 2025 stond Caribang in Sahara met Caribang presents Essovilla, rond
          de DJ die je kent van onze live sets.
        </p>
        <p>
          Een maand eerder was Caribang onderdeel van de Pikaboo Halloween Party in Superdisco. En
          aan de kust, in het Rotterdamse Hoek van Holland, vierden we in september 2025 Caribang At
          The Beach bij Beachclub Pep.
        </p>
        <p>
          Wil je de sets van Essovilla terugkijken? Ze staan op onze{" "}
          <Link
            to="/media"
            className="font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
          >
            mediapagina
          </Link>
          .
        </p>
      </LocalIntro>
      <NoDatesListed city="Rotterdam" />
      <PastEditions
        lang="nl"
        heading="Eerdere edities in Rotterdam"
        intro="Caribang-avonden in Rotterdam en Hoek van Holland, zoals vermeld op openbare evenementenlijsten."
        events={pastInCity}
      />
      <OtherPlaces current="/rotterdam" lang="nl" />
    </CaribangPageLayout>
  );
}
