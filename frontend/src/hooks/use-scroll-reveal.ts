import { useEffect, useRef } from "react";

/** Progressive enhancement: content stays visible without JavaScript or motion. */
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(root.querySelectorAll<HTMLElement>(
      "[data-reveal], [data-reveal-group] > *",
    ));
    const show = (target: HTMLElement) => {
      target.dataset["revealState"] = "visible";
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });

    if (!preference.matches) {
      for (const target of targets) {
        const parent = target.parentElement;
        const index = parent?.hasAttribute("data-reveal-group")
          ? Array.from(parent.children).indexOf(target) : 0;
        target.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
        target.dataset["revealState"] = "pending";
        observer.observe(target);
      }
    }
    const onPreference = () => {
      if (preference.matches) {
        observer.disconnect();
        targets.forEach(show);
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      for (const target of targets) {
        if (target.contains(event.target)) {
          show(target);
          observer.unobserve(target);
        }
      }
    };
    preference.addEventListener("change", onPreference);
    root.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", onPreference);
      root.removeEventListener("focusin", onFocus);
      for (const target of targets) {
        delete target.dataset["revealState"];
        target.style.removeProperty("--reveal-delay");
      }
    };
  }, []);

  return ref;
}