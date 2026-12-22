"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const words = [
  "Next.js App Router",
  "TypeScript",
  "PostgreSQL & Prisma",
  "Redis Caching",
  "Socket.IO Realtime",
  "BullMQ Queues",
  "Turborepo",
  "Docker & GCP",
  "LangChain & RAG",
];

export default function ScrollKineticStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-18%"]);

  return (
    <section
      ref={ref}
      aria-label="Engineering focus areas"
      className="relative overflow-hidden border-y border-borderc bg-surface py-3.5 sm:py-4"
    >
      <motion.div
        style={{ x }}
        className="flex items-center gap-6 sm:gap-8 whitespace-nowrap will-change-transform px-6"
      >
        {[...words, ...words].map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-flex items-center gap-6 sm:gap-8 font-mono text-xs sm:text-[13px] font-medium tracking-wide text-fg-secondary"
          >
            <span>{word}</span>
            <span
              aria-hidden="true"
              className="text-accent/70 select-none"
            >
              /
            </span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
