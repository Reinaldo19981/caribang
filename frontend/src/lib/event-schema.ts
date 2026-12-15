import type { CaribangEvent } from "@/lib/caribang-events";
import { absoluteUrl } from "@/lib/seo";

// MusicEvent structured data built only from confirmed event details:
// no prices, performers or availability are added because none are published.
export function musicEventJsonLd(event: CaribangEvent, description: string) {
  const pageUrl = absoluteUrl(`/events/${event.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: event.title,
    description,
    url: pageUrl,
    image: [absoluteUrl(event.image)],
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue,
      address: {
        "@type": "PostalAddress",
        addressCountry: event.countryCode,
      },
    },
    offers: {
      "@type": "Offer",
      url: event.href,
    },
    organizer: {
      "@type": "Organization",
      name: "Caribang",
      url: absoluteUrl("/"),
    },
  };
}
