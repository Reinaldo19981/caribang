import { expect, it } from "vitest";
import { caribangReels } from "@/lib/caribang-reels";

it("uses only original Caribang Reels with actual video sources", () => {
  expect(caribangReels).toHaveLength(3);
  for (const reel of caribangReels) {
    expect(new URL(reel.href).hostname).toBe("www.instagram.com");
    expect(new URL(reel.href).pathname).toContain(`/reel/${reel.id}/`);
    expect(reel.src).toContain(`caribang-reel-${reel.id}.mp4`);
    expect(reel.poster).toContain(`caribang-instagram-${reel.id}.jpg`);
  }
});