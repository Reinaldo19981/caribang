import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { caribangEvents } from "@/lib/caribang-events";
import { musicEventJsonLd } from "@/lib/event-schema";
import { langForPath, pageSeo } from "@/lib/seo";

const pages = [
  "/amsterdam",
  "/den-haag",
  "/rotterdam",
  "/aruba",
  "/curacao",
  "/events",
  "/events/caribang-curacao-2026",
  "/events/caribang-festival-aruba-2026",
  "/events/caribang-papiamentu-aruba-2027",
  "/privacy",
];

describe("SEO pages", () => {
  it("matches a route for every local and event page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of pages) {
      expect(router.matchRoutes(path).at(-1)?.routeId, path).not.toBe(rootRouteId);
    }
  });

  it("marks every page as English", () => {
    expect(langForPath("/amsterdam")).toBe("en");
    expect(langForPath("/den-haag/")).toBe("en");
    expect(langForPath("/rotterdam")).toBe("en");
    expect(langForPath("/aruba")).toBe("en");
    expect(langForPath("/events/caribang-curacao-2026")).toBe("en");
  });

  it("uses self canonicals on caribang.com", () => {
    expect(pageSeo("t", "d", "/curacao").links[0]).toEqual({
      rel: "canonical",
      href: "https://caribang.com/curacao",
    });
    expect(pageSeo("t", "d", "/").links[0]?.href).toBe("https://caribang.com/");
  });

  it("builds MusicEvent data from the confirmed event details", () => {
    const [curacao] = caribangEvents;
    const data = musicEventJsonLd(curacao, "x");
    expect(data["@type"]).toBe("MusicEvent");
    expect(data.startDate).toBe("2026-12-19T21:00:00-04:00");
    expect(data.location.name).toBe("Skondi");
    expect(data.location.address.addressCountry).toBe("CW");
    expect(data.offers.url).toBe("https://theeventoapp.com/@caribang/caribang-curacao");
  });
});
