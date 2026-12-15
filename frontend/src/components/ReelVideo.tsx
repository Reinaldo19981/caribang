import { useEffect, useRef } from "react";

/** Only visible reels decode and play; posters remain when autoplay is unavailable. */
export function ReelVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      video.muted = true;
      video.defaultMuted = true;
      if (visible && !document.hidden && !reduced.matches) {
        if (video.getAttribute("src") !== src) video.src = src;
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    }, { threshold: 0.05 });
    observer.observe(video);
    video.addEventListener("loadeddata", sync);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      video.pause();
      video.removeEventListener("loadeddata", sync);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      poster={poster}
      loop
      muted
      playsInline
      preload="none"
      className="zoom-on-hover absolute inset-0 z-0 h-full w-full object-cover"
    />
  );
}
