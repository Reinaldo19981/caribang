import * as React from "react";
import { cn } from "@/lib/utils";

export interface SocialItem {
  href: string;
  ariaLabel: string;
  tooltip: string;
  color: string;
  icon: React.ReactNode;
}

export interface SocialTooltipProps extends React.HTMLAttributes<HTMLUListElement> {
  items: SocialItem[];
}

const SocialTooltip = React.forwardRef<HTMLUListElement, SocialTooltipProps>(
  ({ className, items, ...props }, ref) => {
    return (
      <ul
        ref={ref}
        className={cn("flex items-center justify-center gap-4", className)}
        {...props}
      >
        {items.map((item) => (
          <li key={item.href} className="group relative">
            <a
              href={item.href}
              aria-label={item.ariaLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-cream/25 bg-cream/5 transition-all duration-300 ease-in-out hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cream/60"
            >
              <span
                aria-hidden="true"
                className="social-icon-fill absolute bottom-0 left-0 h-0 w-full transition-all duration-300 ease-in-out group-hover:h-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="relative z-10 flex h-6 w-6 items-center justify-center text-cream transition-colors duration-300 group-hover:text-white">
                {item.icon}
              </span>
            </a>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 invisible transition-all duration-300 ease-in-out group-hover:visible group-hover:opacity-100 group-hover:bottom-[calc(100%+14px)]"
              style={{ backgroundColor: item.color }}
            >
              {item.tooltip}
            </span>
          </li>
        ))}
      </ul>
    );
  },
);

SocialTooltip.displayName = "SocialTooltip";

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={cn("h-6 w-6", className)}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 512"
      fill="currentColor"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
    </svg>
  );
}

export function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("h-5 w-5", className)} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export { SocialTooltip };

export default SocialTooltip;
