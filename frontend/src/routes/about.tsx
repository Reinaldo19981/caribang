import { createFileRoute } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { pageSeo } from "@/lib/seo";
import festivalImage from "@/assets/caribang-festival-1.jpg.asset.json";

const description =
  "Caribang, Caribbean Bangers, is a dynamic music platform that showcases Caribbean club genres through digital content, live events, and cultural storytelling. We connect global audiences with the energy, rhythm, and innovation of Caribbean music.";

export const Route = createFileRoute("/about")({
  head: () => pageSeo("About Caribang | Caribbean music and culture", description, "/about"),
  component: AboutPage,
});

function AboutPage() {
  return (
    <CaribangPageLayout
      eyebrow="About Caribang"
      title="Connecting Caribbean culture worldwide"
      description={description}
    >
      <section aria-label="Caribang event atmosphere" className="content-shell px-6 pb-16 md:pb-24">
        <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-announcement-bg">
          <img
            src={festivalImage.url}
            alt="Crowd and stage lights at a Caribang event"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </section>
      <section className="bg-immersive text-cream" aria-labelledby="about-story-heading">
        <div className="content-shell section-space grid gap-10 px-6 md:grid-cols-2 md:gap-16">
          <div>
            <h2 id="about-story-heading" className="font-display text-4xl leading-tight md:text-5xl">
              From a YouTube channel to dance floors worldwide
            </h2>
          </div>
          <div className="space-y-6 text-[15px] leading-relaxed text-cream/75 md:text-base">
            <p>
              Caribang was founded in 2019 as a YouTube channel, dedicated to sharing Caribbean music. With a strong
              social media presence, the platform evolved into a thriving community for Caribbean music lovers and
              supporters.
            </p>
            <p>
              In 2021 Caribang expanded into club events and festivals, bringing the community together to celebrate our
              music experience and culture.
            </p>
            <p>
              With the goal of bringing Caribbean music to the world, Caribang aims to travel globally, spreading the
              culture, rhythms, and vibes worldwide.
            </p>
          </div>
        </div>
      </section>
    </CaribangPageLayout>
  );
}
