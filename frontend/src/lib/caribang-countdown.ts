// Sunday 27 December 2026, 19:00 America/Aruba (AST, UTC-4, no DST).
export const CARIBANG_COUNTDOWN_TARGET = "2026-12-27T19:00:00-04:00";
export const CARIBANG_COUNTDOWN_TIMEZONE = "America/Aruba";
export const CARIBANG_COUNTDOWN_TARGET_MS = Date.parse(CARIBANG_COUNTDOWN_TARGET);

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

export function remainingUntil(
  nowMs: number,
  targetMs = CARIBANG_COUNTDOWN_TARGET_MS,
): CountdownParts {
  const total = Math.max(0, targetMs - nowMs);
  const secondsTotal = Math.floor(total / 1000);
  return {
    days: Math.floor(secondsTotal / 86400),
    hours: Math.floor((secondsTotal % 86400) / 3600),
    minutes: Math.floor((secondsTotal % 3600) / 60),
    seconds: secondsTotal % 60,
    ended: total <= 0,
  };
}

export function padCountdownUnit(value: number) {
  return String(value).padStart(2, "0");
}
