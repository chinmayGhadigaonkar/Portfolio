"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export default function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  duration = 520,
}) {
  const numRef = useRef(null);
  const inView = useInView(numRef, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !numRef.current) return;

    if (reduce) {
      numRef.current.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const isFloat = !Number.isInteger(target);
    const start = performance.now();
    let raf = 0;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      const formatted = isFloat ? current.toFixed(2) : Math.round(current);

      if (numRef.current) {
        numRef.current.textContent = `${prefix}${formatted}${suffix}`;
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else if (numRef.current) {
        numRef.current.textContent = `${prefix}${target}${suffix}`;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, prefix, suffix, duration, reduce]);

  return (
    <span ref={numRef} className="inline-block tabular-nums">
      {prefix}{target}{suffix}
    </span>
  );
}
