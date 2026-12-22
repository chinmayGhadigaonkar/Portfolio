"use client";

import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

const EASE_OUT = [0.16, 1, 0.3, 1];

export function MotionProvider({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EASE_OUT }}>
      {children}
    </MotionConfig>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-accent pointer-events-none"
    />
  );
}

/* Keep below-the-fold copy always visible at default state (no opacity: 0 traps). */
export function Reveal({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

export function HeadingReveal({ title, subtitle, className = "" }) {
  return (
    <div className={className}>
      <h2 className="font-display font-optical text-3xl sm:text-[2.6rem] font-normal tracking-[-0.02em] leading-[1.08] text-fg">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[15px] text-fg-secondary mt-2 max-w-[60ch]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function MediaSettle({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}
