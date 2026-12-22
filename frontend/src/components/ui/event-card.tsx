import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useFinePointer } from "@/components/motion-kit";
import type { MouseEvent } from "react";

export function EventCard({ title, date, location, image, href }: {
  title: string; date: string; location: string; image: string; href: string;
}) {
  const fine = useFinePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 150 });
  const springY = useSpring(y, { damping: 15, stiffness: 150 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["10.5deg", "-10.5deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-10.5deg", "10.5deg"]);
  const reset = () => { x.set(0); y.set(0); };
  const move = (event: MouseEvent<HTMLElement>) => {
    if (!fine) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const z = (d: number) => (fine ? `translateZ(${d}px)` : "none");
  return (
    <div className="mx-auto flex w-full max-w-sm min-w-0 flex-col [perspective:1000px]">
      <motion.article data-m onMouseMove={move} onMouseLeave={reset}
        style={{ rotateX: fine ? rotateX : 0, rotateY: fine ? rotateY : 0, transformStyle: "preserve-3d" }}
        className="relative h-[30rem] w-full overflow-hidden rounded-2xl border border-cream/15 bg-black">
        <div style={{ transform: z(50), transformStyle: "preserve-3d" }}
          className="absolute inset-4 grid overflow-hidden rounded-xl bg-black">
          <img src={image} alt={`${title} official event artwork`} loading="lazy" decoding="async"
            className="absolute inset-0 h-full w-full rounded-xl object-cover" />
          <div className="relative flex flex-col rounded-xl p-4 text-white">
            <div className="flex items-start justify-end">
              <div className="sr-only">
                <h3 style={{ transform: z(50) }} className="font-display text-2xl font-bold leading-tight">{title}</h3>
                <p style={{ transform: z(40) }} className="text-sm font-light text-white/80">{date}, {location}</p>
              </div>
              <motion.a href={href} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} tickets`}
                whileHover={{ scale: 1.1, rotate: 2.5 }} whileTap={{ scale: 0.9 }} style={{ transform: z(60) }}
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-black/60 ring-1 ring-inset ring-white/30 backdrop-blur-sm transition-colors hover:bg-black/75">
                <ArrowUpRight className="size-5 text-white" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </div>
      </motion.article>
      <motion.a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Get tickets for ${title}`}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3 font-semibold text-black transition-colors hover:bg-white/90">
        Get tickets
        <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
      </motion.a>
    </div>
  );
}
