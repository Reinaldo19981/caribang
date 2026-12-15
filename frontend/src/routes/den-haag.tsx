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

const title = "Caribang Den Haag | Caribische muziek dichtbij huis";
const description =
  "Caribang voor Den Haag: nog geen data aangekondigd. Volg @caribang op Instagram voor nieuwe edities en bekijk de aankomende events in het Caribisch gebied.";

export const Route = createFileRoute("/den-haag")({
  head: () => pageSeo(title, description, "/den-haag", { lang: "nl" }),
  component: DenHaagPage,
});

const nearby = caribangPastEvents.filter((event) => event.city === "Hoek van Holland");

function DenHaagPage() {
  return (
    <CaribangPageLayout
      lang="nl"
      eyebrow="Caribang Den Haag"
      title="Caribang Den Haag"
      description="Caribische clubmuziek voor de Hofstad. Nog geen datum, wel een plek om op de hoogte te blijven."
      back={{ to: "/", label: "Terug naar home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Caribang voor de Hofstad"
        media={<BrandPanel bgClass="bg-club-3" />}
      >
        <p>
          Den Haag heeft een grote Caribische gemeenschap, met veel Arubanen en Curaçaoënaars die de
          muziek van de eilanden een warm hart toedragen. Precies het publiek waar Caribang voor
          bestaat.
        </p>
        <p>
          Er staat nog geen Caribang-editie in Den Haag op de agenda. Dichtbij waren we wel: in
          september 2025 vierden we Caribang At The Beach in Hoek van Holland, en in{" "}
          <Link
            to="/rotterdam"
            hrefLang="nl"
            className="font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
          >
            Rotterdam
          </Link>{" "}
          stonden we in Sahara en Superdisco.
        </p>
        <p>
          Tot die tijd kun je de live sets van Essovilla terugkijken op onze{" "}
          <Link
            to="/media"
            className="font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
          >
            mediapagina
          </Link>
          .
        </p>
      </LocalIntro>
      <NoDatesListed city="Den Haag" />
      <PastEditions
        lang="nl"
        heading="In de buurt van Den Haag"
        intro="De dichtstbijzijnde eerdere Caribang-editie, aan de kust van Hoek van Holland."
        events={nearby}
      />
      <OtherPlaces current="/den-haag" lang="nl" />
    </CaribangPageLayout>
  );
}
