"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import HeroCanvas from "@/components/HeroCanvas";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import { Magnetic } from "@/components/MotionPrimitives";
import { siteConfig } from "@/lib/site";

const roles = [
  "Full-Stack Engineer",
  "Next.js & TypeScript",
  "Real-Time Socket.IO",
  "PostgreSQL & Redis",
];

const ease = [0.23, 1, 0.32, 1];

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-borderc hero-mesh">
      <HeroCanvas />

      <div className="container-site relative z-10 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Avatar + Status Chip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-accent/40 bg-surface-elevated shrink-0">
                <Image
                  src="/image/chinmay-portrait.webp"
                  alt="Chinmay Ghadigaonkar"
                  fill
                  priority
                  loading="eager"
                  sizes="56px"
                  className="object-cover object-top scale-[1.05]"
                />
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-borderc bg-surface/80 backdrop-blur-sm text-xs text-fg-secondary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                Available for Full-Stack roles
              </span>

              <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-fg-muted">
                <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                Mumbai, IN
              </span>
            </motion.div>

            {/* Name + Animated Role */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease }}
              className="space-y-3"
            >
              <div className="h-7 flex items-center overflow-hidden font-mono text-sm sm:text-[15px] text-accent">
                <span className="text-fg-muted mr-2">&gt;</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIdx]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease }}
                  >
                    {roles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold tracking-[-0.035em] leading-[1.02] text-fg">
                Chinmay
                <br />
                Ghadigaonkar
              </h1>
            </motion.div>

            {/* Genuine human subheading */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease }}
              className="text-base sm:text-[17px] text-fg-secondary leading-[1.7] max-w-[54ch]"
            >
              I build web and desktop software that actually gets used — from
              offline exam tools for aviation institutes to faster ERPs and
              real-time team chat. Right now I write Next.js, TypeScript, and
              PostgreSQL at <strong className="text-fg font-semibold">Vighnotech</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Magnetic>
                <Link
                  href="/projects"
                  className="btn-press group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-semibold"
                >
                  Explore projects
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>

              <a
                href={siteConfig.resumePath}
                download="Chinmay_Resume.pdf"
                className="btn-press inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-borderc-strong bg-surface/80 backdrop-blur-sm text-fg hover:border-accent hover:text-accent text-sm font-medium"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Resume PDF
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-fg-muted"
            >
              {siteConfig.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  {s.name} ↗
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Live Interactive Terminal + Large Portrait Peek */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.14, ease }}
            className="lg:col-span-5 space-y-4"
          >
            <InteractiveTerminal />

            <div className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border border-borderc bg-surface/85 backdrop-blur-md">
              <div className="min-w-0 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-fg truncate">
                    Currently at Vighnotech
                  </p>
                  <p className="font-mono text-[11px] text-fg-muted truncate">
                    Full Stack Developer · Nov 2024 – Present
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-accent-soft text-accent border border-accent/25 font-semibold shrink-0">
                B.E. 8.94
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
