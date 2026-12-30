export type CalendarEventStatus = "past" | "upcoming";

export type CalendarEvent = {
  id: string;
  title: string;
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  dateLabel: string;
  venue: string;
  city: string;
  time?: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  instagramUrl?: string;
  sourceUrl: string;
};

// Dates, titles and venues match the live Previous events list on caribang.com.
// Instagram URLs are attached only when that post or reel was readable without login.
export const caribangCalendarEvents: CalendarEvent[] = [
  {
    id: "caribang-festival-aruba-2026",
    title: "Caribang Festival",
    date: "2026-12-27",
    dateLabel: "27 Dec 2026",
    venue: "Mainstreet",
    city: "Aruba",
    time: "19:00 to 01:00",
    href: "/events/caribang-festival-aruba-2026",
    instagramUrl: "https://www.instagram.com/p/DhdfNAxHcB0/",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-curacao-2026",
    title: "Caribang Curaçao",
    date: "2026-12-19",
    dateLabel: "19 Dec 2026",
    venue: "Skondi",
    city: "Curaçao",
    time: "21:00 to 03:00",
    href: "/events/caribang-curacao-2026",
    instagramUrl: "https://www.instagram.com/caribang/reel/DgsirTFIphV/",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "rum-punch-caribang-2026",
    title: "Rum Punch × Caribang",
    date: "2026-12-05",
    dateLabel: "5 Dec 2026",
    venue: "Westeweelde",
    city: "Amsterdam",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-ade-brunch-2026",
    title: "Caribang ADE Brunch",
    date: "2026-10-24",
    dateLabel: "24 Oct 2026",
    venue: "Cut Throat",
    city: "Amsterdam",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-bitterzoet-2026",
    title: "Caribang",
    date: "2026-09-19",
    dateLabel: "19 Sep 2026",
    venue: "Bitterzoet",
    city: "Amsterdam",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-essovilla-2025",
    title: "Caribang presents Essovilla",
    date: "2025-11-29",
    dateLabel: "29 Nov 2025",
    venue: "Sahara",
    city: "Rotterdam",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "pikaboo-halloween-2025",
    title: "Pikaboo Halloween Party",
    date: "2025-10-30",
    dateLabel: "30 Oct 2025",
    venue: "Superdisco",
    city: "Rotterdam",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-ade-brunch-2025",
    title: "Caribang ADE Brunch",
    date: "2025-10-26",
    dateLabel: "26 Oct 2025",
    venue: "Cut Throat",
    city: "Amsterdam",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-at-the-beach-2025",
    title: "Caribang At The Beach",
    date: "2025-09-06",
    dateLabel: "6 Sep 2025",
    venue: "Beachclub Pep",
    city: "Hoek van Holland",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-kingsnight-2025",
    title: "Caribang Kingsnight Special",
    date: "2025-04-25",
    dateLabel: "25 Apr 2025",
    venue: "Cut Throat",
    city: "Amsterdam",
    sourceUrl: "https://caribang.com/",
  },
  {
    id: "caribang-bitterzoet-2024",
    title: "Caribang",
    date: "2024-05-23",
    dateLabel: "23 May 2024",
    venue: "Bitterzoet",
    city: "Amsterdam",
    sourceUrl: "https://caribang.com/",
  },
];

export function calendarEventStatus(date: string, now = new Date()): CalendarEventStatus {
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
  return date < today ? "past" : "upcoming";
}

export function eventsOnDate(date: string, events = caribangCalendarEvents) {
  return events.filter((event) => event.date === date);
}

export function splitCalendarEvents(events = caribangCalendarEvents, now = new Date()) {
  const past: CalendarEvent[] = [];
  const upcoming: CalendarEvent[] = [];
  for (const event of events) {
    (calendarEventStatus(event.date, now) === "past" ? past : upcoming).push(event);
  }
  past.sort((a, b) => b.date.localeCompare(a.date));
  upcoming.sort((a, b) => a.date.localeCompare(b.date));
  return { past, upcoming };
}

export function monthKey(year: number, monthIndex: number) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

export function parseMonthKey(key: string) {
  const [yearText, monthText] = key.split("-");
  const year = Number(yearText);
  const month = Number(monthText);
  return { year, monthIndex: month - 1 };
}

export function defaultCalendarMonth(events = caribangCalendarEvents, now = new Date()) {
  const { upcoming, past } = splitCalendarEvents(events, now);
  const focus = upcoming[0] ?? past[0];
  if (!focus) return monthKey(now.getFullYear(), now.getMonth());
  return focus.date.slice(0, 7);
}
