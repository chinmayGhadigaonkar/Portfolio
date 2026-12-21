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
import { CheckCircle2, Cloud, Database, Monitor, Server } from "lucide-react";
import { architectureLayers } from "@/data/portfolio";

const layerIcons = {
  client: Monitor,
  api: Server,
  data: Database,
  infra: Cloud,
};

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
    restDelta: 0.001,
  });

  const lineScaleX = useTransform(smoothProgress, [0.05, 0.92], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!scrollDriven) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * architectureLayers.length);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    if (!scrollDriven || !sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const targetRatio = (idx + 0.15) / architectureLayers.length;
    window.scrollTo({
      top: top + Math.min(scrollable, Math.max(0, scrollable * targetRatio)),
      behavior: "smooth",
    });
  };

  const current = architectureLayers[activeIndex] || architectureLayers[0];

  return (
    <section
      id="stack"
      ref={sectionRef}
      className={`border-b border-borderc ${
        scrollDriven ? "relative lg:h-[260vh]" : "py-16 sm:py-24"
      }`}
    >
      <div
        className={
          scrollDriven
            ? "lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center lg:py-10"
            : ""
        }
      >
        <div className="container-site w-full space-y-6 lg:space-y-8">
          {/* Header with live step indicator */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs text-accent">
                {"// system_architecture"}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-fg">
                From client UI to async queues
              </h2>
              <p className="text-[15px] text-fg-secondary leading-relaxed">
                {scrollDriven
                  ? "Keep scrolling to move through each layer — or click any node to jump directly."
                  : "Tap any layer along the pipeline to inspect real patterns and shipped outcomes."}
              </p>
            </div>

            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-full border border-borderc bg-surface font-mono text-xs shrink-0 w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-fg font-semibold tabular-nums">
                {current.index} / 0{architectureLayers.length}
              </span>
              <span className="text-fg-muted hidden sm:inline">
                {scrollDriven ? "Scroll-synced" : "Interactive"}
              </span>
            </div>
          </div>

          {/* Pipeline Track */}
          <div className="relative rounded-2xl border border-borderc bg-surface p-4 sm:p-5">
            {/* Background & Scroll-Filling Connector Track (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-14 right-14 top-1/2 -translate-y-1/2 h-[2px] bg-borderc rounded-full overflow-hidden pointer-events-none"
            >
              {scrollDriven ? (
                <motion.div
                  style={{ scaleX: lineScaleX }}
                  className="h-full w-full origin-left bg-accent shadow-[0_0_12px_var(--accent)]"
                />
              ) : (
                <motion.div
                  animate={{
                    scaleX: (activeIndex + 1) / architectureLayers.length,
                  }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  className="h-full w-full origin-left bg-accent"
                />
              )}
            </div>

            <div
              role="tablist"
              aria-label="Full-stack pipeline layers"
              className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              {architectureLayers.map((layer, idx) => {
                const active = idx === activeIndex;
                const passed = idx < activeIndex;
                const Icon = layerIcons[layer.id] || Server;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`flow-panel-${layer.id}`}
                    onClick={() => handleSelect(idx)}
                    className={`btn-press relative rounded-xl p-4 text-left border transition-colors ${
                      active
                        ? "bg-surface-elevated border-accent text-fg shadow-[0_0_24px_-8px_var(--spotlight-border)]"
                        : passed
                        ? "bg-canvas border-accent/40 text-fg hover:border-accent"
                        : "bg-canvas border-borderc text-fg-secondary hover:border-borderc-strong hover:text-fg"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="flow-node-glow"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl ring-1 ring-accent/60 pointer-events-none"
                      />
                    )}
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${
                          active
                            ? "bg-accent-btn text-accent-btnfg"
                            : passed
                            ? "bg-accent-soft text-accent"
                            : "bg-surface-elevated text-accent"
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          active || passed ? "text-accent" : "text-fg-muted"
                        }`}
                      >
                        {layer.index}
                      </span>
                    </div>
                    <p className="font-display font-bold text-sm sm:text-base">
                      {layer.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Panel */}
          <div className="rounded-2xl border border-borderc bg-surface p-6 sm:p-8 lg:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                id={`flow-panel-${current.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div className="space-y-2">
                    <span className="inline-block font-mono text-xs text-accent">
                      layer.{current.id}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-fg leading-tight">
                      {current.title}
                    </h3>
                    <p className="text-[15px] text-fg-secondary leading-relaxed max-w-[60ch]">
                      {current.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {current.proof.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-fg"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {current.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-surface-elevated border border-borderc font-mono text-[11px] text-fg-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl bg-[#0D1119] text-[#E4E8F0] border border-white/[0.09] glass-panel overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#141925] border-b border-white/[0.07] font-mono text-[11px] text-[#94A0B4]">
                    <span>{current.id}.pattern.ts</span>
                    <span className="text-[#2DD4BF]">production</span>
                  </div>
                  <pre className="p-4 sm:p-5 overflow-x-auto font-mono text-[11.5px] leading-relaxed">
                    <code>{current.snippet}</code>
                  </pre>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
