import curacao from "@/assets/caribang-event-1.png.asset.json";
import aruba from "@/assets/caribang-event-2.png.asset.json";

export const caribangEvents = [
  { title: "Caribang Curaçao", date: "19 December 2026", location: "Skondi, Curaçao", time: "21:00 to 03:00", image: curacao.url, href: "https://theeventoapp.com/@caribang/caribang-curacao" },
  { title: "Caribang Festival Aruba", date: "27 December 2026", location: "Mainstreet, Aruba", time: "19:00 to 01:00", image: aruba.url, href: "https://www.eventbrite.nl/e/caribang-festival-2026-tickets-2003819359646" },
] as const;