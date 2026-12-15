import { createFileRoute, Link } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { LocalIntro, NoDatesListed, OtherPlaces, PastEditions } from "@/components/LocalSections";
import ade2026 from "@/assets/caribang-ade-2026.png.asset.json";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { pageSeo } from "@/lib/seo";

const title = "Caribang Amsterdam | Caribische muziek en feesten";
const description =
  "Caribang in Amsterdam: Caribische clubmuziek, eerdere edities in Bitterzoet, Cut Throat en Westeweelde, en nieuwe data als eerste via Instagram.";

export const Route = createFileRoute("/amsterdam")({
  head: () => pageSeo(title, description, "/amsterdam", { lang: "nl" }),
  component: AmsterdamPage,
});

const pastInCity = caribangPastEvents.filter((event) => event.city === "Amsterdam");

function AmsterdamPage() {
  return (
    <CaribangPageLayout
      lang="nl"
      eyebrow="Caribang Amsterdam"
      title="Caribang Amsterdam"
      description="Caribische clubmuziek, eilandgevoel en één grote familie op de dansvloer. Zo klinkt Caribang in de hoofdstad."
      back={{ to: "/", label: "Terug naar home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Caribische vibes in de hoofdstad"
        media={
          <figure>
            <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-announcement-bg">
              <img
                src={ade2026.url}
                alt="Officiële poster van de Caribang ADE Brunch 2026 in Cut Throat, Amsterdam"
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
            <figcaption className="mt-3 text-sm text-cream/60">
              Officiële poster, Caribang ADE Brunch 2026
            </figcaption>
          </figure>
        }
      >
        <p>
          Amsterdam is de stad waar Caribang het vaakst te vinden is. We brachten Caribische
          clubgenres naar Bitterzoet, vierden Koningsnacht in Cut Throat en kwamen tijdens Amsterdam
          Dance Event twee keer samen voor de Caribang ADE Brunch.
        </p>
        <p>
          Een Caribang-avond draait om de ritmes van de eilanden, aangevuld met latin en urban, voor
          een publiek van Arubanen, Curaçaoënaars, Amsterdammers en iedereen die van de vibe houdt.
        </p>
        <p>
          Benieuwd hoe dat klinkt? Kijk de live sets terug op onze{" "}
          <Link
            to="/media"
            className="font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
          >
            mediapagina
          </Link>{" "}
          of lees{" "}
          <Link
            to="/about"
            className="font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
          >
            het verhaal van Caribang
          </Link>
          .
        </p>
      </LocalIntro>
      <NoDatesListed city="Amsterdam" />
      <PastEditions
        lang="nl"
        heading="Eerdere edities in Amsterdam"
        intro="Een overzicht van Caribang-avonden in de stad, zoals vermeld op openbare evenementenlijsten."
        events={pastInCity}
      />
      <OtherPlaces current="/amsterdam" lang="nl" />
    </CaribangPageLayout>
  );
}
