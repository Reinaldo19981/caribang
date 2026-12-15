import { useEffect, useRef } from "react";
import video from "@/assets/caribang-colors.mp4.asset.json";
import poster from "@/assets/caribang-colors-poster.jpg.asset.json";
import mobileVideo from "@/assets/caribang-mobile.mp4.asset.json";
import mobilePoster from "@/assets/caribang-mobile-poster.jpg.asset.json";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");
    let visible = true;
    element.muted = true;
    element.defaultMuted = true;
    const sync = () => {
      if (reduced.matches || !visible || document.hidden) {
        element.pause();
      } else {
        void element.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      sync();
    });
    const selectSource = () => {
      element.poster = mobile.matches ? mobilePoster.url : poster.url;
      element.src = mobile.matches ? mobileVideo.url : video.url;
      element.load();
      sync();
    };
    observer.observe(element);
    element.addEventListener("loadeddata", sync);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    mobile.addEventListener("change", selectSource);
    selectSource();
    return () => {
      element.pause();
      observer.disconnect();
      element.removeEventListener("loadeddata", sync);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      mobile.removeEventListener("change", selectSource);
    };
  }, []);

  return (
    <>
      <picture>
        <source media="(max-width: 767px)" srcSet={mobilePoster.url} />
        <img src={poster.url} alt="" aria-hidden="true" width={1920} height={1080} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <video ref={ref} data-testid="caribang-hero-video" muted loop playsInline preload="auto" aria-hidden="true" className="absolute inset-0 h-full w-full bg-ink object-contain md:object-cover motion-reduce:hidden" />
    </>
  );
}