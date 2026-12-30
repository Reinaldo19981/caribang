import { createFileRoute } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { OtherPlaces, PastEditions } from "@/components/LocalSections";
import { EventCalendar } from "@/components/ui/event-calendar";
import { caribangPastEvents } from "@/lib/caribang-past-events";
import { pageSeo } from "@/lib/seo";

const description =
  "A look back at Caribang nights in Europe and the Caribbean, including Caribang Festival.";
const seoDescription =
  "Previous Caribang events, including Caribang Festival on Mainstreet, Aruba on 27 December 2026.";

export const Route = createFileRoute("/events/")({
  head: () => pageSeo("Caribang Events | Previous nights and festivals", seoDescription, "/events"),
  component: EventsPage,
});

function EventsPage() {
  return (
    <CaribangPageLayout title="Previous events" description={description}>
      <section className="bg-background text-ink" aria-labelledby="events-calendar-heading">
        <div className="ade-gutter pb-16 md:pb-20">
          <h2 id="events-calendar-heading" className="font-display text-3xl md:text-4xl">
            Events calendar
          </h2>
          <p className="mt-4 max-w-xl text-[15px] text-ink/75 md:text-base">
            Past nights and any upcoming dates listed on the Caribang site and Instagram.
          </p>
          <div className="mt-8">
            <EventCalendar />
          </div>
        </div>
      </section>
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
