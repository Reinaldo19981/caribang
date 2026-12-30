import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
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

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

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

export function EventCalendar({
  events = caribangCalendarEvents,
  now = new Date(),
  className,
}: EventCalendarProps) {
  const headingId = useId();
  const { past, upcoming } = useMemo(() => splitCalendarEvents(events, now), [events, now]);
  const [month, setMonth] = useState(() => defaultCalendarMonth(events, now));
  const [open, setOpen] = useState<{ event: CalendarEvent; origin: DOMRect } | null>(null);
  const parsed = parseMonthKey(month);
  const year = parsed.year;
  const monthIndex = parsed.monthIndex;
  const blanks = mondayIndex(year, monthIndex);
  const totalDays = daysInMonth(year, monthIndex);

  const shiftMonth = (delta: number) => {
    const next = new Date(year, monthIndex + delta, 1);
    setMonth(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`);
  };

  return (
    <div className={cn("event-calendar", className)}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:items-start">
        <div className="min-w-0 rounded-[20px] border border-ink/10 bg-white/50 p-3 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 id={headingId} className="font-display text-2xl text-ink md:text-3xl">
              {monthLabel(year, monthIndex)}
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => shiftMonth(-1)}
                className="inline-flex size-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => shiftMonth(1)}
                className="inline-flex size-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] uppercase tracking-[0.08em] text-ink/50 sm:text-xs">
            {WEEKDAYS.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>
          <div role="grid" aria-labelledby={headingId} className="grid grid-cols-7 gap-1">
            {Array.from({ length: blanks }, (_, index) => (
              <div key={`blank-${index}`} className="min-h-16 sm:min-h-[5.5rem]" />
            ))}
            {Array.from({ length: totalDays }, (_, index) => {
              const day = index + 1;
              const date = isoDate(year, monthIndex, day);
              const dayEvents = eventsOnDate(date, events);
              return (
                <DayCell
                  key={date}
                  day={day}
                  events={dayEvents}
                  now={now}
                  onOpen={(event, origin) => setOpen({ event, origin })}
                />
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-ink/70">
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-ink/35" aria-hidden="true" />
              Past
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-flavor-berry" aria-hidden="true" />
              Upcoming
            </span>
          </div>
        </div>

        <div className="grid gap-6">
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
  events,
  now,
  onOpen,
}: {
  day: number;
  events: CalendarEvent[];
  now: Date;
  onOpen: (event: CalendarEvent, origin: DOMRect) => void;
}) {
  const event = events[0];
  if (!event) {
    return (
      <div className="min-h-16 rounded-md bg-ink/[0.03] px-1 py-1 text-left text-xs text-ink/40 sm:min-h-[5.5rem] sm:px-1.5 sm:py-1.5">
        {day}
      </div>
    );
  }

  const status = calendarEventStatus(event.date, now);
  return (
    <button
      type="button"
      data-calendar-event={event.id}
      onClick={(click) => onOpen(event, click.currentTarget.getBoundingClientRect())}
      className={cn(
        "flex min-h-16 flex-col items-start rounded-md px-1 py-1 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:min-h-[5.5rem] sm:px-1.5 sm:py-1.5",
        status === "past" ? "bg-ink/10 text-ink" : "bg-flavor-berry text-cream",
      )}
    >
      <span className="text-xs font-semibold">{day}</span>
      <span className="mt-auto line-clamp-2 text-[10px] leading-tight sm:text-xs">
        {event.title}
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
        <ul className="mt-3 grid gap-2">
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
                      status === "past" ? "bg-ink/35" : "bg-flavor-berry",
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
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previousOverflow;
    };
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
    const sx = origin.width / last.width;
    const sy = origin.height / last.height;
    card.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    card.style.opacity = "0.4";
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
    const sx = origin.width / last.width;
    const sy = origin.height / last.height;
    card.style.transition = "transform 320ms cubic-bezier(0.4, 0, 1, 1), opacity 240ms ease";
    card.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    card.style.opacity = "0";
    window.setTimeout(onClose, 280);
  };

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close event details"
        className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
        onClick={close}
      />
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendar-event-title"
        className={cn(
          "relative z-10 w-full max-w-md origin-center rounded-[24px] border border-ink/10 bg-background p-6 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.28)]",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full border border-ink/15 text-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
        <p className="text-xs uppercase tracking-[0.12em] text-ink/55">
          {status === "past" ? "Past event" : "Upcoming event"}
        </p>
        <h3 id="calendar-event-title" className="mt-2 pr-10 font-display text-3xl leading-tight">
          {event.title}
        </h3>
        <dl className="mt-5 grid gap-3 text-sm">
          <div>
            <dt className="text-ink/50">Date</dt>
            <dd className="mt-0.5">{event.dateLabel}</dd>
          </div>
          {event.time && (
            <div>
              <dt className="text-ink/50">Time</dt>
              <dd className="mt-0.5">{event.time}</dd>
            </div>
          )}
          <div>
            <dt className="text-ink/50">Venue</dt>
            <dd className="mt-0.5">
              {event.venue}, {event.city}
            </dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {event.instagramUrl && (
            <a
              href={event.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream"
            >
              View on Instagram
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
          {event.href && (
            <a
              href={event.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink"
            >
              Event page
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
