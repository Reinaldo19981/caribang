import { createFileRoute } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { OtherPlaces, PastEditions } from "@/components/LocalSections";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { pageSeo } from "@/lib/seo";

const description = "A look back at Caribang nights in Europe and the Caribbean, including Caribang Festival.";
const seoDescription =
  "Previous Caribang events, including Caribang Festival on Mainstreet, Aruba on 27 December 2026.";

export const Route = createFileRoute("/events/")({
  head: () => pageSeo("Caribang Events | Previous nights and festivals", seoDescription, "/events"),
  component: EventsPage,
});

function EventsPage() {
  return (
    <CaribangPageLayout eyebrow="Caribang events" title="Previous events" description={description}>
      <PastEditions
        lang="en"
        heading="All nights"
        intro="Earlier Caribang nights, as listed on public event listings."
        events={caribangPastEvents}
      />
      <OtherPlaces current="/events" lang="en" />
    </CaribangPageLayout>
  );
}
