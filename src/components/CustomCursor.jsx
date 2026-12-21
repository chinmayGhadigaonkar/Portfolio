"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring-lagged outer circle ring
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  // Soft wide ambient halo trailing slightly slower
  const glowX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.7 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.7 });

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const interactiveSelector =
      "a, button, [role='tab'], [role='button'], input, textarea, select, label";

    const handleMove = (e) => {
      // Enable only on actual mouse/trackpad movement (never touch taps)
      if (e.pointerType && e.pointerType !== "mouse") return;
      setEnabled(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target;
      setHovering(Boolean(target && target.closest?.(interactiveSelector)));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      setPressed(true);
    };
    const handleUp = () => setPressed(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Soft ambient cursor spotlight */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
        className="fixed top-0 left-0 w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle,var(--spotlight)_0%,transparent_68%)] transition-opacity duration-300"
      />

      {/* Spring-lagged outer cursor circle */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovering ? 50 : pressed ? 26 : 34,
          height: hovering ? 50 : pressed ? 26 : 34,
          opacity: visible ? (hovering ? 0.95 : 0.65) : 0,
          backgroundColor: hovering ? "var(--accent-soft)" : "transparent",
        }}
        transition={{
          width: { type: "spring", stiffness: 360, damping: 26 },
          height: { type: "spring", stiffness: 360, damping: 26 },
          opacity: { duration: 0.18 },
          backgroundColor: { duration: 0.18 },
        }}
        className="fixed top-0 left-0 rounded-full border-[1.5px] border-accent will-change-transform"
      />

      {/* Crisp inner center dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovering ? 0.55 : pressed ? 1.35 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent will-change-transform"
      />
    </div>
  );
}
