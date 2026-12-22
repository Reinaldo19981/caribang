import curacao from "@/assets/caribang-event-1.png.asset.json";
import aruba from "@/assets/caribang-event-2.png.asset.json";

// Confirmed details as listed on caribang.com and the official ticket pages.
// Aruba and Curaçao both use Atlantic Standard Time (UTC−4) all year.
export const caribangEvents = [
  {
    title: "Caribang Curaçao",
    slug: "caribang-curacao-2026",
    date: "19 December 2026",
    location: "Skondi, Curaçao",
    venue: "Skondi",
    country: "Curaçao",
    countryCode: "CW",
    islandPath: "/curacao",
    time: "21:00 to 03:00",
    startDate: "2026-12-19T21:00:00-04:00",
    endDate: "2026-12-20T03:00:00-04:00",
    image: curacao.url,
    href: "https://theeventoapp.com/@caribang/caribang-curacao",
  },
  {
    title: "Caribang Festival Aruba",
    slug: "caribang-festival-aruba-2026",
    date: "27 December 2026",
    location: "Mainstreet, Aruba",
    venue: "Mainstreet",
    country: "Aruba",
    countryCode: "AW",
    islandPath: "/aruba",
    time: "19:00 to 01:00",
    startDate: "2026-12-27T19:00:00-04:00",
    endDate: "2026-12-28T01:00:00-04:00",
    image: aruba.url,
    href: "https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646",
  },
] as const;

export type CaribangEvent = (typeof caribangEvents)[number];

// Curaçao on 19 December 2026 has already taken place. Keep it in the catalog
// so the island and event pages still resolve, and list only Aruba as upcoming.
export const upcomingCaribangEvents = caribangEvents.filter(
  (event) => event.slug === "caribang-festival-aruba-2026",
);
