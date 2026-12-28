import { createFileRoute, Link } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { LocalIntro, NoDatesListed, OtherPlaces, PastEditions } from "@/components/LocalSections";
import ade2026 from "@/assets/caribang-ade-2026.png.asset.json";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { pageSeo } from "@/lib/seo";

const title = "Caribang Amsterdam | Caribbean music and parties";
const description =
  "Caribang in Amsterdam: Caribbean club music, earlier editions at Bitterzoet, Cut Throat and Westeweelde, and new dates first via Instagram.";

export const Route = createFileRoute("/amsterdam")({
  head: () => pageSeo(title, description, "/amsterdam"),
  component: AmsterdamPage,
});

const pastInCity = caribangPastEvents.filter((event) => event.city === "Amsterdam");

function AmsterdamPage() {
  return (
    <CaribangPageLayout
      title="Caribang Amsterdam"
      description="Caribbean club music, island feeling and one big family on the dance floor. This is how Caribang sounds in the capital."
      back={{ to: "/", label: "Back to home" }}
    >
      <LocalIntro
        id="intro-heading"
        heading="Caribbean vibes in the capital"
        media={
          <figure>
            <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-announcement-bg">
              <img
                src={ade2026.url}
                alt="Official poster for Caribang ADE Brunch 2026 at Cut Throat, Amsterdam"
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
            <figcaption className="mt-3 text-sm text-ink/60">
              Official poster, Caribang ADE Brunch 2026
            </figcaption>
          </figure>
        }
      >
        <p>
          Amsterdam is the city where Caribang shows up most often. We brought Caribbean club
          genres to Bitterzoet, celebrated Kingsnight at Cut Throat, and came together twice during
          Amsterdam Dance Event for the Caribang ADE Brunch.
        </p>
        <p>
          A Caribang night is built on island rhythms, with latin and urban alongside them, for a
          crowd of Arubans, Curaçaoans, Amsterdammers and anyone who loves the vibe.
        </p>
        <p>
          Curious how that sounds? Watch the live sets on our{" "}
          <Link
            to="/media"
            className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            media page
          </Link>{" "}
          or read{" "}
          <Link
            to="/about"
            className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            the Caribang story
          </Link>
          .
        </p>
      </LocalIntro>
      <NoDatesListed city="Amsterdam" />
      <PastEditions
        lang="en"
        heading="Earlier editions in Amsterdam"
        intro="An overview of Caribang nights in the city, as listed on public event listings."
        events={pastInCity}
      />
      <OtherPlaces current="/amsterdam" lang="en" />
    </CaribangPageLayout>
  );
}
