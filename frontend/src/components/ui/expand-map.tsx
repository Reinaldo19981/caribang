export interface LocationMapProps {
  name: string;
  area: string;
  address: string;
  logo: string;
  coordinates: { lat: number; lng: number };
  isActive?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function LocationMap({ name, area, logo, isActive = false, onSelect, className = "" }: LocationMapProps) {
  return (
    <button
      type="button"
      aria-label={`${name}, ${area}`}
      aria-pressed={isActive}
      onClick={onSelect}
      className={`flex h-full flex-col rounded-[1.75rem] border border-store-outline bg-catalog-surface p-4 text-left text-ink transition-colors outline-hidden focus-visible:ring-2 focus-visible:ring-ink/40 md:rounded-[2rem] md:p-5 ${isActive ? "ring-2 ring-store-outline" : ""} ${className}`}
    >
      <div className="flex h-32 w-full items-center justify-center rounded-[1.15rem] bg-catalog-surface p-5 md:h-36 md:rounded-[1.25rem]">
        <img src={logo} alt="" loading="eager" decoding="async" width={160} height={80} className="h-20 w-full shrink-0 object-contain" />
      </div>
      <div className="px-1 pt-4 md:pt-5">
        <h3 className="font-display text-xl leading-tight md:text-2xl">{name}</h3>
      </div>
    </button>
  );
}
