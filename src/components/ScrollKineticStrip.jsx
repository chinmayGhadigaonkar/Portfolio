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
      className="relative overflow-hidden border-y border-borderc bg-surface py-5 sm:py-6"
    >
      <motion.div
        style={{ x }}
        className="flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform px-6"
      >
        {[...words, ...words].map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-flex items-center gap-6 sm:gap-10 font-display text-lg sm:text-2xl font-bold tracking-tight text-fg/85"
          >
            <span>{word}</span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-accent shrink-0"
            />
          </span>
        ))}
      </motion.div>
    </section>
  );
}
