import { useEffect, useState } from "react";
import {
  CARIBANG_COUNTDOWN_TARGET,
  CARIBANG_COUNTDOWN_TIMEZONE,
  padCountdownUnit,
  remainingUntil,
  type CountdownParts,
} from "@/lib/caribang-countdown";

const units = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hrs" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Sec" },
] as const;

function formatRemaining(parts: CountdownParts) {
  return `${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, ${parts.seconds} seconds remaining`;
}

export function CountdownBar() {
  const [parts, setParts] = useState<CountdownParts>(() => remainingUntil(Date.now()));

  useEffect(() => {
    const tick = () => setParts(remainingUntil(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      role="timer"
      aria-live="polite"
      aria-label="Countdown to 28 December 2026, 19:00 Aruba time"
      data-countdown-target={CARIBANG_COUNTDOWN_TARGET}
      data-countdown-timezone={CARIBANG_COUNTDOWN_TIMEZONE}
      className="fixed inset-x-0 top-0 z-20 flex h-14 flex-col items-center justify-center gap-0.5 bg-announcement-bg px-4 text-cream"
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest md:text-xs">
        CARIBANG FESTIVAL BEGINS IN:
      </p>
      <p className="sr-only">{formatRemaining(parts)}</p>
      <div aria-hidden="true" className="flex items-baseline gap-3 md:gap-5">
        {units.map(({ key, label }) => (
          <span key={key} className="flex items-baseline gap-1.5">
            <span
              suppressHydrationWarning
              className="font-display text-sm font-bold tabular-nums tracking-normal md:text-base"
            >
              {padCountdownUnit(parts[key])}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-cream/70 md:text-xs">
              {label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
