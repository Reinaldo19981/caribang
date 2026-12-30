import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Moon, Sun, X } from "lucide-react";
import palmWit from "@/assets/caribang-palm-wit.png.asset.json";
import {
  calendarEventStatus,
  caribangCalendarEvents,
  defaultCalendarMonth,
  eventsOnDate,
  parseMonthKey,
  splitCalendarEvents,
  type CalendarEvent,
} from "@/lib/caribang-calendar";
import { INSTAGRAM_URL } from "@/lib/social-links";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;

type EventCalendarProps = {
  events?: CalendarEvent[];
  now?: Date;
  className?: string;
};

function daysInMonth(year: number, monthIndex: number) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function mondayIndex(year: number, monthIndex: number) {
  const sundayBased = new Date(year, monthIndex, 1).getDay();
  return (sundayBased + 6) % 7;
}

function isoDate(year: number, monthIndex: number, day: number) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function monthLabel(year: number, monthIndex: number) {
  return new Date(year, monthIndex, 1).toLocaleString("en-GB", { month: "long", year: "numeric" });
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function eventDescription(event: CalendarEvent) {
  const time = event.time ? `, ${event.time}` : "";
  return `${event.dateLabel}${time}. ${event.venue}, ${event.city}.`;
}

export function EventCalendar({
  events = caribangCalendarEvents,
  now = new Date(),
  className,
}: EventCalendarProps) {
  const headingId = useId();
  const { past, upcoming } = useMemo(() => splitCalendarEvents(events, now), [events, now]);
  const [month, setMonth] = useState(() => defaultCalendarMonth(events, now));
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState<{ event: CalendarEvent; origin: DOMRect } | null>(null);
  const parsed = parseMonthKey(month);
  const year = parsed.year;
  const monthIndex = parsed.monthIndex;
  const blanks = mondayIndex(year, monthIndex);
  const totalDays = daysInMonth(year, monthIndex);
  const todayIso = isoDate(now.getFullYear(), now.getMonth(), now.getDate());
  const viewingCurrentMonth = now.getFullYear() === year && now.getMonth() === monthIndex;
  const todayWeekday = viewingCurrentMonth ? (now.getDay() + 6) % 7 : -1;

  const shiftMonth = (delta: number) => {
    const next = new Date(year, monthIndex + delta, 1);
    setMonth(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`);
  };

  return (
    <div className={cn("event-calendar", className)} data-theme={theme}>
      <div
        className={cn(
          "rounded-[28px] px-4 py-6 sm:px-8 sm:py-8",
          theme === "dark" ? "bg-black text-white" : "bg-[#f4f4f5] text-zinc-900",
        )}
      >
        <div className="mb-5 flex flex-col items-center gap-4">
          <button
            type="button"
            aria-label={theme === "dark" ? "Switch calendar to light" : "Switch calendar to dark"}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            className={cn(
              "relative inline-flex h-10 w-[4.6rem] items-center rounded-full px-2",
              theme === "dark" ? "bg-zinc-700" : "bg-zinc-300",
            )}
          >
            <Moon className="size-3.5 text-zinc-400" aria-hidden="true" />
            <Sun className="ml-auto size-3.5 text-zinc-400" aria-hidden="true" />
            <span
              className={cn(
                "absolute top-1 flex size-8 items-center justify-center rounded-full bg-white shadow-sm transition-transform",
                theme === "dark" ? "translate-x-[1.7rem]" : "translate-x-0",
              )}
            >
              {theme === "dark" ? (
                <Sun className="size-3.5 text-zinc-800" aria-hidden="true" />
              ) : (
                <Moon className="size-3.5 text-zinc-800" aria-hidden="true" />
              )}
            </span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => shiftMonth(-1)}
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-full",
                theme === "dark" ? "bg-zinc-900 text-zinc-300" : "bg-white text-zinc-700",
              )}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <h3
              id={headingId}
              className="min-w-[9.5rem] text-center text-sm font-medium sm:text-base"
            >
              {monthLabel(year, monthIndex)}
            </h3>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => shiftMonth(1)}
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-full",
                theme === "dark" ? "bg-zinc-900 text-zinc-300" : "bg-white text-zinc-700",
              )}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mb-3 grid grid-cols-7 gap-2 sm:gap-3">
          {WEEKDAYS.map((day, index) => (
            <div
              key={day}
              className={cn(
                "rounded-full py-2 text-center text-[10px] font-semibold tracking-[0.08em] sm:text-xs",
                index === todayWeekday
                  ? theme === "dark"
                    ? "bg-zinc-700 text-white"
                    : "bg-zinc-800 text-white"
                  : theme === "dark"
                    ? "bg-zinc-900 text-zinc-500"
                    : "bg-white text-zinc-500",
              )}
            >
              {day}
            </div>
          ))}
        </div>

        <div role="grid" aria-labelledby={headingId} className="grid grid-cols-7 gap-2 sm:gap-3">
          {Array.from({ length: blanks }, (_, index) => (
            <div key={`blank-${index}`} className="aspect-square" />
          ))}
          {Array.from({ length: totalDays }, (_, index) => {
            const day = index + 1;
            const date = isoDate(year, monthIndex, day);
            return (
              <DayCell
                key={date}
                day={day}
                today={date === todayIso}
                events={eventsOnDate(date, events)}
                now={now}
                theme={theme}
                onOpen={(event, origin) => setOpen({ event, origin })}
              />
            );
          })}
        </div>

        <div
          className={cn(
            "mt-5 flex flex-wrap gap-4 text-xs",
            theme === "dark" ? "text-zinc-400" : "text-zinc-600",
          )}
        >
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-cyan-400" aria-hidden="true" />
            Past
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-rose-500" aria-hidden="true" />
            Upcoming
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <EventGroup
          title="Upcoming"
          empty="No upcoming dates are announced yet. New nights are posted first on Instagram."
          events={upcoming}
          now={now}
          onOpen={(event, origin) => setOpen({ event, origin })}
        />
        <EventGroup
          title="Past"
          events={past}
          now={now}
          onOpen={(event, origin) => setOpen({ event, origin })}
        />
      </div>

      {open && (
        <EventDetailCard
          event={open.event}
          origin={open.origin}
          now={now}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}

function DayCell({
  day,
  today,
  events,
  now,
  theme,
  onOpen,
}: {
  day: number;
  today: boolean;
  events: CalendarEvent[];
  now: Date;
  theme: "dark" | "light";
  onOpen: (event: CalendarEvent, origin: DOMRect) => void;
}) {
  const event = events[0];
  const cellTone =
    theme === "dark" ? "bg-[#1c1c1e] text-zinc-500" : "bg-white text-zinc-400 shadow-sm";

  if (!event) {
    return (
      <div
        className={cn(
          "flex aspect-square items-center justify-center rounded-[18px] text-sm sm:rounded-[22px] sm:text-base",
          cellTone,
          today && (theme === "dark" ? "font-semibold text-white" : "font-semibold text-zinc-900"),
        )}
      >
        {day}
      </div>
    );
  }

  const status = calendarEventStatus(event.date, now);
  return (
    <button
      type="button"
      data-calendar-event={event.id}
      aria-label={`${event.title}, ${event.dateLabel}`}
      onClick={(click) => onOpen(event, click.currentTarget.getBoundingClientRect())}
      className={cn(
        "relative flex aspect-square flex-col items-center justify-center rounded-[18px] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:rounded-[22px]",
        cellTone,
      )}
    >
      <span
        className={cn(
          "absolute right-1.5 top-1.5 size-2 rounded-full sm:right-2 sm:top-2",
          status === "past" ? "bg-cyan-400" : "bg-rose-500",
        )}
        aria-hidden="true"
      />
      <img
        src={palmWit.url}
        alt=""
        aria-hidden="true"
        className={cn("mb-2 h-7 w-7 object-contain sm:h-9 sm:w-9", theme === "light" && "invert")}
      />
      <span
        className={cn(
          "absolute bottom-1.5 text-xs sm:bottom-2 sm:text-sm",
          today
            ? theme === "dark"
              ? "font-semibold text-white"
              : "font-semibold text-zinc-900"
            : theme === "dark"
              ? "text-zinc-300"
              : "text-zinc-700",
        )}
      >
        {day}
      </span>
    </button>
  );
}

function EventGroup({
  title,
  empty,
  events,
  now,
  onOpen,
}: {
  title: string;
  empty?: string;
  events: CalendarEvent[];
  now: Date;
  onOpen: (event: CalendarEvent, origin: DOMRect) => void;
}) {
  return (
    <section aria-labelledby={`${title.toLowerCase()}-calendar-heading`}>
      <h3
        id={`${title.toLowerCase()}-calendar-heading`}
        className="border-b border-ink/15 pb-2 font-display text-xl text-ink"
      >
        {title}
      </h3>
      {events.length === 0 ? (
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          {empty}{" "}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            Follow @caribang
          </a>
        </p>
      ) : (
        <ul className="mt-3 grid max-h-80 gap-2 overflow-auto pr-1">
          {events.map((event) => {
            const status = calendarEventStatus(event.date, now);
            return (
              <li key={event.id}>
                <button
                  type="button"
                  data-calendar-event={event.id}
                  onClick={(click) => onOpen(event, click.currentTarget.getBoundingClientRect())}
                  className="flex w-full items-start gap-3 rounded-xl border border-ink/10 bg-white/40 px-3 py-3 text-left transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span
                    className={cn(
                      "mt-1 size-2.5 shrink-0 rounded-full",
                      status === "past" ? "bg-cyan-400" : "bg-rose-500",
                    )}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-base text-ink">{event.title}</span>
                    <span className="mt-0.5 block text-sm text-ink/65">
                      {event.dateLabel} · {event.venue}, {event.city}
                    </span>
                    <span className="sr-only">
                      {status === "past" ? "Past event" : "Upcoming event"}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function EventDetailCard({
  event,
  origin,
  now,
  onClose,
}: {
  event: CalendarEvent;
  origin: DOMRect;
  now: Date;
  onClose: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const status = calendarEventStatus(event.date, now);
  const [ready, setReady] = useState(prefersReducedMotion());

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (keyboard: KeyboardEvent) => {
      if (keyboard.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) {
      setReady(true);
      return;
    }
    const last = card.getBoundingClientRect();
    const dx = origin.left + origin.width / 2 - (last.left + last.width / 2);
    const dy = origin.top + origin.height / 2 - (last.top + last.height / 2);
    const sx = Math.max(origin.width / last.width, 0.08);
    const sy = Math.max(origin.height / last.height, 0.08);
    card.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    card.style.opacity = "0.35";
    const frame = requestAnimationFrame(() => {
      card.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease";
      card.style.transform = "translate(0, 0) scale(1)";
      card.style.opacity = "1";
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [origin]);

  const close = () => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) {
      onClose();
      return;
    }
    const last = card.getBoundingClientRect();
    const dx = origin.left + origin.width / 2 - (last.left + last.width / 2);
    const dy = origin.top + origin.height / 2 - (last.top + last.height / 2);
    const sx = Math.max(origin.width / last.width, 0.08);
    const sy = Math.max(origin.height / last.height, 0.08);
    card.style.transition = "transform 320ms cubic-bezier(0.4, 0, 1, 1), opacity 240ms ease";
    card.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    card.style.opacity = "0";
    window.setTimeout(onClose, 280);
  };

  return createPortal(
    <div className="event-calendar-card fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close event details"
        className="absolute inset-0 bg-white/55 backdrop-blur-md"
        onClick={close}
      />
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendar-event-title"
        className={cn(
          "relative z-10 w-full max-w-[22rem] origin-center overflow-hidden rounded-[22px] bg-white text-zinc-900 shadow-[0_24px_80px_rgba(0,0,0,0.18)]",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="flex items-center gap-3 px-5 py-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-900">
            <img src={palmWit.url} alt="" aria-hidden="true" className="h-5 w-5 object-contain" />
          </span>
          <h3 id="calendar-event-title" className="min-w-0 flex-1 text-base font-semibold">
            {event.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            onClick={close}
            className="inline-flex size-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="border-t border-zinc-100 px-5 py-4">
          <p className="text-sm leading-relaxed text-zinc-500">{eventDescription(event)}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.12em] text-zinc-400">
            {status === "past" ? "Past event" : "Upcoming event"}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {event.instagramUrl && (
              <a
                href={event.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900"
              >
                View on Instagram
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
            {event.href && (
              <a href={event.href} className="text-sm font-medium text-zinc-900">
                Event page
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
