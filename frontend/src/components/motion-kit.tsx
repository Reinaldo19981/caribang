import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, type ComponentProps, type MouseEvent } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;
export const once = { once: true, amount: 0.35 } as const;

/** True only for a mouse or trackpad with motion allowed; false during SSR and on touch. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

export function WordReveal({ text, stagger = 0.09 }: { text: string; stagger?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          data-m
          className="inline-block"
          initial={{ opacity: 0, y: "0.45em" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={once}
          transition={{ duration: 0.5, ease, delay: i * stagger }}
        >
          {word}
          {i < words.length - 1 ? "\u00a0" : ""}
        </motion.span>
      ))}
    </>
  );
}

export function MagneticLink({ children, ...props }: ComponentProps<typeof motion.a>) {
  const fine = useFinePointer();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.18);
    y.set((e.clientY - r.top - r.height / 2) * 0.25);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.a data-m {...props} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.a>
  );
}
