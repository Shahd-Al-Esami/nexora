import { useEffect, useRef, useState } from "react";

/**
 * CountUp — animates a number from zero to the target value when it enters the viewport.
 *
 * Props:
 *   end:      target value
 *   decimals: decimal places (default 0)
 *   suffix:   text appended after the number, e.g. "+" or "/5"
 *   duration: count duration in milliseconds (default 1600)
 *
 * Respects prefers-reduced-motion: shows the final value immediately.
 */
export default function CountUp({ end, decimals = 0, suffix = "", duration = 1600 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          setValue(end * (1 - Math.pow(1 - progress, 3))); // easeOutCubic
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return (
    <span ref={ref} dir="ltr" className="inline-block tabular-nums">
      {value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}