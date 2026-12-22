"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { architectureLayers } from "@/data/portfolio";

function PanelBody({ layer }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-2.5">
          <h3 className="font-display font-optical text-2xl sm:text-[2rem] font-normal tracking-[-0.015em] text-fg leading-[1.15]">
            {layer.title}
          </h3>
          <p className="text-[15px] text-fg-secondary leading-[1.68] max-w-[60ch]">
            {layer.summary}
          </p>
        </div>

        <ul className="space-y-2.5 border-t border-borderc pt-5">
          {layer.proof.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-[14.5px] text-fg leading-relaxed"
            >
              <span className="text-accent select-none shrink-0 mt-[1px]" aria-hidden="true">
                —
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[11.5px] text-fg-muted leading-relaxed pt-1">
          {layer.technologies.join(" · ")}
        </p>
      </div>

      <div className="lg:col-span-5 rounded-[2px] bg-plate text-plate-fg border border-plate-border overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-plate-surface border-b border-plate-border font-mono text-[11px] text-plate-muted">
          <span>{layer.id}.pattern.ts</span>
          <span className="text-plate-accent">production</span>
        </div>
        <pre className="p-5 overflow-x-auto font-mono text-[11.5px] leading-[1.7] text-plate-fg">
          <code>{layer.snippet}</code>
        </pre>
      </div>
    </div>
  );
}

/**
 * Authored scroll-synced specification sheet:
 * Scroll drives the Prussian Cobalt progress rule across the top edge and
 * cleanly transitions between the 4 discrete engineering layers with zero edge clipping.
 */
export default function StackFlow() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const scrollDriven = isDesktop && !reduce;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.0005,
  });

  const lineScaleX = useTransform(smoothProgress, [0, 1], [0.25, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!scrollDriven) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const nextIdx =
      clamped < 0.25 ? 0 : clamped < 0.5 ? 1 : clamped < 0.75 ? 2 : 3;
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    if (!scrollDriven || !sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const targets = [0.1, 0.37, 0.62, 0.9];
    window.scrollTo({
      top: top + scrollable * (targets[idx] ?? 0),
      behavior: "smooth",
    });
  };

  const current = architectureLayers[activeIndex] || architectureLayers[0];

  return (
    <section
      id="stack"
      ref={sectionRef}
      className={`border-b border-borderc bg-surface ${
        scrollDriven ? "relative lg:h-[200vh]" : "py-16 sm:py-24"
      }`}
    >
      <div
        className={
          scrollDriven
            ? "lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center lg:py-10"
            : ""
        }
      >
        <div className="container-site w-full space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display font-optical text-3xl sm:text-[2.6rem] font-normal tracking-[-0.02em] leading-[1.08] text-fg">
                From client UI to async queues
              </h2>
              <p className="text-[15px] text-fg-secondary leading-relaxed">
                {scrollDriven
                  ? "Scroll through each layer or select a tab to inspect patterns and shipped outcomes."
                  : "Select any layer to inspect patterns and shipped outcomes."}
              </p>
            </div>

            <p className="font-mono text-xs text-fg-muted tabular-nums shrink-0">
              Layer {current.index} of 0{architectureLayers.length}
            </p>
          </div>

          {/* Hairline-Ruled Horizontal Tabs */}
          <div className="relative border-y border-borderc">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 -top-[1px] h-[2px] bg-transparent pointer-events-none"
            >
              {scrollDriven ? (
                <motion.div
                  style={{ scaleX: lineScaleX }}
                  className="h-full w-full origin-left bg-accent will-change-transform"
                />
              ) : (
                <motion.div
                  animate={{
                    scaleX: (activeIndex + 1) / architectureLayers.length,
                  }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full origin-left bg-accent"
                />
              )}
            </div>

            <div
              role="tablist"
              aria-label="Full-stack pipeline layers"
              className="grid grid-cols-2 lg:grid-cols-4"
            >
              {architectureLayers.map((layer, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`flow-panel-${layer.id}`}
                    onClick={() => handleSelect(idx)}
                    className={`py-4 px-3 sm:px-5 text-left transition-colors border-borderc ${
                      idx < 2 ? "border-b lg:border-b-0" : ""
                    } ${
                      idx % 2 === 0 ? "border-r" : ""
                    } ${
                      idx < 3 ? "lg:border-r" : "lg:border-r-0"
                    } ${
                      active
                        ? "bg-canvas dark:bg-surface-elevated text-fg"
                        : "bg-transparent text-fg-muted hover:text-fg hover:bg-surface-elevated/40"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] tabular-nums mb-1 ${
                        active ? "text-accent" : "text-fg-muted"
                      }`}
                    >
                      {layer.index}
                    </span>
                    <span className="font-display text-base sm:text-lg font-medium">
                      {layer.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Specification Plate — clean discrete switch, zero horizontal slicing */}
          <div className="pt-2 min-h-[290px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                role="tabpanel"
                id={`flow-panel-${current.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <PanelBody layer={current} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
