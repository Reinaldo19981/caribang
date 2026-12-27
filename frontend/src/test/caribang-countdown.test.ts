import { expect, it } from "vitest";
import {
  CARIBANG_COUNTDOWN_TARGET,
  CARIBANG_COUNTDOWN_TARGET_MS,
  remainingUntil,
} from "@/lib/caribang-countdown";

it("targets Monday 28 December 2026 at 19:00 America/Aruba", () => {
  expect(CARIBANG_COUNTDOWN_TARGET).toBe("2026-12-28T19:00:00-04:00");
  expect(CARIBANG_COUNTDOWN_TARGET_MS).toBe(Date.parse("2026-12-28T23:00:00.000Z"));
  expect(
    new Date(CARIBANG_COUNTDOWN_TARGET_MS).toLocaleString("en-US", {
      timeZone: "America/Aruba",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }),
  ).toBe("Monday, December 28, 2026 at 19:00");
});

it("counts down in days, hours, minutes, and seconds", () => {
  const parts = remainingUntil(Date.parse("2026-12-27T19:00:00-04:00"));
  expect(parts).toEqual({ days: 1, hours: 0, minutes: 0, seconds: 0, ended: false });
});
