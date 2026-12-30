import { expect, it } from "vitest";
import { caribangReels } from "@/lib/caribang-reels";

it("uses only original Caribang Reels with actual video sources", () => {
  expect(caribangReels).toHaveLength(5);
  expect(caribangReels[0]?.id).toBe("DhlsIuFxQw4");
  expect(caribangReels.some((reel) => reel.id === "DhdbqkVIjFo")).toBe(true);
  for (const reel of caribangReels) {
    expect(new URL(reel.href).hostname).toBe("www.instagram.com");
    expect(new URL(reel.href).pathname).toContain(`/reel/${reel.id}/`);
    expect(reel.src).toContain(`caribang-reel-${reel.id}.mp4`);
    expect(reel.poster).toContain(`caribang-instagram-${reel.id}.jpg`);
  }
});