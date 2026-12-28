import festival1 from "@/assets/caribang-festival-1.jpg.asset.json";
import festival2 from "@/assets/caribang-festival-2.jpg.asset.json";
import festival3 from "@/assets/caribang-festival-3.jpg.asset.json";
import festival4 from "@/assets/caribang-festival-4.jpg.asset.json";
import ade2026 from "@/assets/caribang-ade-2026.png.asset.json";
import curacao from "@/assets/caribang-event-1.png.asset.json";
import aruba from "@/assets/caribang-event-2.png.asset.json";

export type PastEvent = { title: string; date: string; venue: string; city: string; image: string; imageAlt: string; atmosphere: boolean };

const atmosphereImages = [festival1, festival2, festival3, festival4];

// Verified via public listings (Mood, Bitterzoet, ADE, DJGuide, PartyPPL).
const pastEvents = [
  { title: "Rum Punch × Caribang", date: "5 Dec 2026", venue: "Westeweelde", city: "Amsterdam" },
  { title: "Caribang ADE Brunch", date: "24 Oct 2026", venue: "Cut Throat", city: "Amsterdam" },
  { title: "Caribang", date: "19 Sep 2026", venue: "Bitterzoet", city: "Amsterdam" },
  { title: "Caribang presents Essovilla", date: "29 Nov 2025", venue: "Sahara", city: "Rotterdam" },
  { title: "Pikaboo Halloween Party", date: "30 Oct 2025", venue: "Superdisco", city: "Rotterdam" },
  { title: "Caribang ADE Brunch", date: "26 Oct 2025", venue: "Cut Throat", city: "Amsterdam" },
  { title: "Caribang At The Beach", date: "6 Sep 2025", venue: "Beachclub Pep", city: "Hoek van Holland" },
  { title: "Caribang Kingsnight Special", date: "25 Apr 2025", venue: "Cut Throat", city: "Amsterdam" },
  { title: "Caribang", date: "23 May 2024", venue: "Bitterzoet", city: "Amsterdam" },
];

const earlierPastEvents: PastEvent[] = pastEvents.map((event, index) => {
  const officialPoster = event.title === "Caribang ADE Brunch" && event.date === "24 Oct 2026";
  return {
    ...event,
    image: officialPoster ? ade2026.url : (atmosphereImages[index % atmosphereImages.length] ?? festival1).url,
    imageAlt: officialPoster ? "Official Caribang ADE Brunch 2026 poster" : "Caribang festival atmosphere",
    atmosphere: !officialPoster,
  };
});

// Confirmed on the official ticket pages: Aruba, Mainstreet, 27 December 2026,
// and Skondi, Curaçao, 19 December 2026.
export const caribangPastEvents: PastEvent[] = [
  {
    title: "Caribang Festival",
    date: "27 Dec 2026",
    venue: "Mainstreet",
    city: "Aruba",
    image: aruba.url,
    imageAlt: "Caribang Festival Aruba official event artwork",
    atmosphere: false,
  },
  {
    title: "Caribang Curaçao",
    date: "19 Dec 2026",
    venue: "Skondi",
    city: "Curaçao",
    image: curacao.url,
    imageAlt: "Caribang Curaçao official event artwork",
    atmosphere: false,
  },
  ...earlierPastEvents,
];
