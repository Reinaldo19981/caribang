import { Globe, GlobePin, GlobeSvg } from "@/components/ui/globe";

export interface GlobeMarker {
  id: string;
  /** Position on the stylised map, in the svg's own 1259 by 477 coordinate space. */
  x: number;
  y: number;
  label: string;
  emoji: string;
  /** Push the floating label under the pin instead of above it. */
  below?: boolean;
}

const MAP_WIDTH = 1259;
const MAP_HEIGHT = 477;

const appleEmoji = (code: string) =>
  `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/${code}.png`;

export function EventGlobe({
  markers,
  className = "",
}: {
  markers: GlobeMarker[];
  className?: string;
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <Globe aria-hidden="true">
        <GlobeSvg>
          {markers.map((m) => (
            <GlobePin key={m.id} x={m.x} y={m.y} />
          ))}
        </GlobeSvg>
      </Globe>

      <style>{`@keyframes globe-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@media (prefers-reduced-motion: reduce){.globe-float{animation:none!important}}`}</style>

      {markers.map((m) => (
        <span
          key={m.id}
          aria-hidden="true"
          className={`pointer-events-none absolute flex items-center gap-0.5 ${m.below ? "flex-col-reverse" : "flex-col"}`}
          style={{
            left: `${(m.x / MAP_WIDTH) * 100}%`,
            top: `${(m.y / MAP_HEIGHT) * 100}%`,
            translate: m.below ? "-50% 10px" : "-50% calc(-100% - 10px)",
          }}
        >
          <img
            src={appleEmoji(m.emoji)}
            alt=""
            width={28}
            height={28}
            data-m
            className="globe-float h-7 w-7 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
            style={{ animation: "globe-float 3s ease-in-out infinite" }}
          />
          <span className="whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-black shadow-lg">
            {m.label}
          </span>
        </span>
      ))}
    </div>
  );
}
