import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import lingLogo from "@/assets/retailer-ling-and-sons.png.asset.json";
import superFoodLogo from "@/assets/retailer-super-food.png.asset.json";
import priceSmartLogo from "@/assets/retailer-pricesmart.svg.asset.json";
import airportLogo from "@/assets/retailer-aruba-airport.webp.asset.json";
import caribangPinDefault from "@/assets/caribang-palm-wit.png.asset.json";
import caribangPinActive from "@/assets/caribang-palm-wit.png.asset.json";

export interface ArubaStore {
  id: string;
  name: string;
  shortName: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  placeId: string;
  logo: string;
}

export const ARUBA_STORES: readonly ArubaStore[] = [
  {
    id: "ling-sons",
    logo: lingLogo.url,
    name: "Ling & Sons Food Market",
    shortName: "Ling & Sons",
    area: "Oranjestad",
    address: "Schotlandstraat 41, Oranjestad, Aruba",
    lat: 12.5330735,
    lng: -70.0505511,
    placeId: "ChIJSym68n1HhY4RAwFY17RTrx8",
  },
  {
    id: "super-food",
    logo: superFoodLogo.url,
    name: "Super Food Plaza",
    shortName: "Super Food Plaza",
    area: "Noord",
    address: "Bubali 141 A, Noord, Aruba",
    lat: 12.5523857,
    lng: -70.0508164,
    placeId: "ChIJs0vcDH1HhY4RIF5C1pf6TwY",
  },
  {
    id: "pricesmart",
    logo: priceSmartLogo.url,
    name: "PriceSmart Aruba",
    shortName: "PriceSmart",
    area: "Oranjestad",
    address: "Avenida Milio Croes 103, Oranjestad, Aruba",
    lat: 12.5061464,
    lng: -70.0152435,
    placeId: "ChIJ6yu30to4hY4RiJiLz7HqJ_8",
  },
  {
    id: "aruba-airport",
    logo: airportLogo.url,
    name: "Aruba Airport",
    shortName: "AUA Airport",
    area: "Sabana Berde",
    address: "Sabana Berde 75, Oranjestad, Aruba",
    lat: 12.5038667,
    lng: -70.007786,
    placeId: "ChIJUQPyxM84hY4ReXn8NdGJUc4",
  },
] as const;

interface GMapInstance {
  fitBounds: (bounds: GLatLngBounds, padding?: number) => void;
  panTo: (pos: { lat: number; lng: number }) => void;
  setZoom: (zoom: number) => void;
}
interface GMarkerInstance {
  setMap: (map: GMapInstance | null) => void;
  setIcon: (icon: unknown) => void;
  setZIndex: (z: number) => void;
  addListener: (event: string, fn: () => void) => void;
}
interface GLatLngBounds {
  extend: (pos: { lat: number; lng: number }) => void;
}
interface GoogleMapsApi {
  InfoWindow: new (opts: Record<string, unknown>) => {
    open: (opts: { map: GMapInstance; anchor: GMarkerInstance }) => void;
    close: () => void;
    addListener: (event: string, fn: () => void) => void;
  };
  Map: new (el: HTMLElement, opts: Record<string, unknown>) => GMapInstance;
  Marker: new (opts: Record<string, unknown>) => GMarkerInstance;
  LatLngBounds: new () => GLatLngBounds;
  Size: new (w: number, h: number) => unknown;
  Point: new (x: number, y: number) => unknown;
}

declare global {
  interface Window {
    google?: { maps?: GoogleMapsApi };
    __initCaribangArubaMap?: () => void;
  }
}

const CARIBANG_MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#f6f1e6" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#2b1b14" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#fbf7ef" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#cde5e8" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#5e7d82" }] },
  { featureType: "landscape.natural", elementType: "geometry", stylers: [{ color: "#efe8d8" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ visibility: "on" }, { color: "#e2e4a5" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#e6dac6" }] },
  { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#fdfaf2" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#f3bd8c" }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#df9f67" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#1c120d" }] },
];

function makePinIcon(maps: GoogleMapsApi, active: boolean) {
  const w = active ? 46 : 38;
  const h = active ? 55 : 46;
  return {
    url: active ? caribangPinActive.url : caribangPinDefault.url,
    scaledSize: new maps.Size(w, h),
    anchor: new maps.Point(w / 2, h),
  };
}

function directionsUrl(store: ArubaStore) {
  const query = encodeURIComponent(`${store.name}, Aruba`);
  return `https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${store.placeId}`;
}

interface ArubaStoreMapProps {
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
}

export function ArubaStoreMap({ selectedId: controlledId, onSelect }: ArubaStoreMapProps = {}) {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<GMapInstance | null>(null);
  const markersRef = useRef<Map<string, GMarkerInstance>>(new Map());
  const infoRef = useRef<InstanceType<GoogleMapsApi["InfoWindow"]> | null>(null);
  const [internalId, setInternalId] = useState<string | null>(null);
  const selectedId = controlledId !== undefined ? controlledId : internalId;
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const setSelectedId = (id: string | null) => {
    setInternalId(id);
    onSelectRef.current?.(id);
  };
  const [popupHost, setPopupHost] = useState<HTMLDivElement | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const activeStore = ARUBA_STORES.find((s) => s.id === selectedId);

  useEffect(() => {
    const apiKey = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
    const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"] ?? "";
    if (!apiKey || !mapElRef.current) return;

    let cancelled = false;
    let infoWindow: InstanceType<GoogleMapsApi["InfoWindow"]> | null = null;
    let pinObserver: IntersectionObserver | null = null;

    const init = () => {
      if (cancelled || !mapElRef.current || !window.google?.maps?.Map) return;
      const maps = window.google.maps;
      const map = new maps.Map(mapElRef.current, {
        center: { lat: 12.528, lng: -70.032 },
        zoom: 12,
        styles: CARIBANG_MAP_STYLES,
        clickableIcons: false,
        disableDefaultUI: true,
        zoomControl: true,
        gestureHandling: "cooperative",
      });
      mapRef.current = map;
      const host = document.createElement("div");
      setPopupHost(host);
      infoWindow = new maps.InfoWindow({ content: host, maxWidth: 280 });
      infoRef.current = infoWindow;
      infoWindow.addListener("closeclick", () => setSelectedId(null));

      const bounds = new maps.LatLngBounds();
      markersRef.current.clear();

      for (const store of ARUBA_STORES) {
        bounds.extend({ lat: store.lat, lng: store.lng });
        const marker = new maps.Marker({
          position: { lat: store.lat, lng: store.lng },
          title: store.name,
          zIndex: 1,
          icon: makePinIcon(maps, false),
        });
        marker.addListener("click", () => {
          setSelectedId(store.id);
        });
        markersRef.current.set(store.id, marker);
      }

      map.fitBounds(bounds, 56);
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const drop = (maps as unknown as { Animation?: { DROP: number } }).Animation?.DROP;
      const showPins = () => {
        [...markersRef.current.values()].forEach((marker, i) => {
          window.setTimeout(
            () => {
              if (cancelled) return;
              if (!calm && drop !== undefined)
                (marker as unknown as { setAnimation: (a: number) => void }).setAnimation(drop);
              marker.setMap(map);
            },
            calm ? 0 : i * 220,
          );
        });
      };
      const el = mapElRef.current;
      if (calm || !window.IntersectionObserver) showPins();
      else {
        pinObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              pinObserver?.disconnect();
              showPins();
            }
          },
          { threshold: 0.4 },
        );
        pinObserver.observe(el);
      }
      setMapReady(true);
    };

    if (window.google?.maps?.Map) {
      init();
    } else {
      window.__initCaribangArubaMap = init;
      const existing = document.getElementById("caribang-google-maps-script");
      if (!existing) {
        const script = document.createElement("script");
        script.id = "caribang-google-maps-script";
        script.async = true;
        script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&loading=async&callback=__initCaribangArubaMap&channel=${encodeURIComponent(channel)}`;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      pinObserver?.disconnect();
      infoWindow?.close();
      for (const marker of markersRef.current.values()) {
        marker.setMap(null);
      }
      markersRef.current.clear();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const maps = window.google?.maps;
    if (!mapReady || !maps) return;
    for (const store of ARUBA_STORES) {
      const marker = markersRef.current.get(store.id);
      if (!marker) continue;
      const active = store.id === selectedId;
      marker.setZIndex(active ? 10 : 1);
      marker.setIcon(makePinIcon(maps, active));
    }
    const map = mapRef.current;
    const store = ARUBA_STORES.find((s) => s.id === selectedId);
    const marker = selectedId ? markersRef.current.get(selectedId) : undefined;
    if (map && store && marker) {
      map.panTo({ lat: store.lat, lng: store.lng });
      map.setZoom(14);
      infoRef.current?.open({ map, anchor: marker });
    } else {
      infoRef.current?.close();
    }
  }, [selectedId, mapReady]);

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-cream">
      <div
        ref={mapElRef}
        className="h-[380px] w-full sm:h-[440px] md:h-[480px]"
        aria-label="Map of Aruba showing Caribang locations"
      />

      {activeStore &&
        popupHost &&
        createPortal(
          <div
            className="w-[220px] max-w-full p-1 font-sans text-foreground"
            role="region"
            aria-label={`${activeStore.shortName} location details`}
          >
            <img
              src={activeStore.logo}
              alt={activeStore.shortName}
              className="mb-3 h-12 w-full object-contain object-left"
            />
            <p className="text-sm font-semibold leading-snug">{activeStore.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{activeStore.address}</p>
            <a
              href={directionsUrl(activeStore)}
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-verified hover:underline"
            >
              Directions
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>,
          popupHost,
        )}
    </div>
  );
}
