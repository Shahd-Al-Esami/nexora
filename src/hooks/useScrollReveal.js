import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";


export default function useScrollReveal(root, { y = 50, stagger = 0.12 } = {}) {
  useLayoutEffect(() => {
    const scope = root.current;
    if (!scope) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray("[data-reveal]", scope);
      if (!items.length) return;

      gsap.set(items, { opacity: 0, y });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger,
            ease: "power3.out",
            overwrite: true,
          }),
      });
    });

    return () => mm.revert();
  }, [root, y, stagger]);
}