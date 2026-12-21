"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  duration = 1400,
  barPercent = null,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(target);
      setProgress(1);
      setDone(true);
      return;
    }

    const isFloat = !Number.isInteger(target);
    const start = performance.now();
    let raf = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out quart for unmistakable rolling spin
      const eased = 1 - Math.pow(1 - t, 4);
      const next = target * eased;
      setVal(isFloat ? Number(next.toFixed(2)) : Math.round(next));
      setProgress(eased);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(target);
        setProgress(1);
        setDone(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, reduce]);

  const fillWidth =
    barPercent !== null ? Math.round(barPercent * progress) : null;

  return (
    <span ref={ref} className="block space-y-3">
      <motion.span
        animate={done ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        className="inline-block tabular-nums origin-left"
      >
        {prefix}
        {val}
        {suffix}
      </motion.span>

      {fillWidth !== null && (
        <span
          aria-hidden="true"
          className="block h-1.5 w-full rounded-full bg-surface-elevated overflow-hidden"
        >
          <span
            className="block h-full rounded-full bg-accent shadow-[0_0_10px_var(--spotlight-border)]"
            style={{ width: `${fillWidth}%` }}
          />
        </span>
      )}
    </span>
  );
}
