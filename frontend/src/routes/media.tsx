import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { caribangLiveSets } from "@/lib/caribang-media";

const description = "Watch Essovilla live DJ sets from Caribang events, Aruba's Carnival and Caribang Worldwide.";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Live sets and media | Caribang" },
      { name: "description", content: description },
      { property: "og:title", content: "Live sets and media | Caribang" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://caribang.com/social-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Caribang" },
      { name: "twitter:image", content: "https://caribang.com/social-image.png" },
    ],
  }),
  component: MediaPage,
});

function MediaPage() {
  return (
    <CaribangPageLayout eyebrow="Caribang media" title="Live sets" description={description}>
      <section className="bg-immersive text-cream" aria-label="Caribang live DJ sets">
        <div className="content-shell section-space grid gap-8 px-6 md:grid-cols-2">
          {caribangLiveSets.map((set, index) => (
            <article key={set.id} className="overflow-hidden rounded-[20px] border border-cream/15 bg-cream/5">
              <a
                href={`https://www.youtube.com/watch?v=${set.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                aria-label={`Watch ${set.title} on YouTube`}
              >
                <div className="aspect-video overflow-hidden bg-ink">
                  <img
                    src={`https://i.ytimg.com/vi/${set.id}/hqdefault.jpg`}
                    alt=""
                    width={480}
                    height={360}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <h2 className="font-display text-xl leading-snug">{set.title}</h2>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cream">
                    Watch on YouTube
                    <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
    </CaribangPageLayout>
  );
}
