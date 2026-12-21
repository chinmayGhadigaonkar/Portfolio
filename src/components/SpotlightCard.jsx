"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export default function SpotlightCard({
  children,
  className = "",
  tilt = true,
}) {
  const ref = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRy, { stiffness: 220, damping: 24 });
  const [hovered, setHovered] = useState(false);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, var(--spotlight), transparent 70%)`;

  const handleMove = (e) => {
    if (!canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tilt) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rawRx.set(-py * 4.5);
      rawRy.set(px * 4.5);
    }
  };

  const handleLeave = () => {
    setHovered(false);
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => canHover && setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        canHover && tilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={`relative rounded-2xl border border-borderc bg-surface overflow-hidden transition-colors duration-200 hover:border-accent/50 ${className}`}
    >
      {canHover && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg, opacity: hovered ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        />
      )}
      <div className="relative z-20 h-full">{children}</div>
    </motion.div>
  );
}
