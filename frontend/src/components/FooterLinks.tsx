import { Link } from "@tanstack/react-router";
import type { PageLang } from "@/lib/seo";

const places = [
  { to: "/amsterdam", label: "Amsterdam" },
  { to: "/rotterdam", label: "Rotterdam" },
  { to: "/den-haag", label: "Den Haag" },
  { to: "/aruba", label: "Aruba" },
  { to: "/curacao", label: "Curaçao" },
] as const;

/** Quiet text links to the local pages, shown in every footer. */
export function FooterLinks({ lang = "en" }: { lang?: PageLang }) {
  return (
    <nav
      aria-label={lang === "nl" ? "Caribang per stad" : "Caribang by city"}
      className="mx-auto mt-10 max-w-xl"
    >
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-cream/60">
        {places.map((place) => (
          <li key={place.to}>
            <Link
              to={place.to}
              className="rounded-sm transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              {place.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to="/events"
            className="rounded-sm transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            Events
          </Link>
        </li>
        <li>
          <Link
            to="/privacy"
            className="rounded-sm transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            Privacy Policy
          </Link>
        </li>
      </ul>
    </nav>
  );
}
