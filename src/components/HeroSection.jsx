"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import { FALLBACK_GITHUB_STATS } from "@/lib/github";
import { siteConfig } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1];

export default function HeroSection({ githubStats = FALLBACK_GITHUB_STATS }) {
  const ledgerStats = [
    {
      target: githubStats.contributions,
      prefix: "",
      suffix: "",
      label: "GitHub contributions",
      detail: "Last 12 months",
    },
    {
      target: githubStats.publicRepos,
      prefix: "",
      suffix: "",
      label: "Public repositories",
      detail: `On GitHub since ${githubStats.sinceYear}`,
    },
    {
      target: githubStats.activeDays,
      prefix: "",
      suffix: "",
      label: "Active coding days",
      detail: "Days contributed / yr",
    },
    {
      target: 100,
      prefix: "",
      suffix: "+",
      label: "LeetCode solved",
      detail: "Algorithms & DSA",
    },
  ];

  return (
    <section className="border-b border-borderc">
      <div className="container-site pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-stretch">
          {/* Primary Monograph Column */}
          <div className="lg:col-span-8 lg:pr-12 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease }}
                className="font-display font-optical text-[clamp(2.9rem,6.6vw,5.4rem)] font-normal tracking-[-0.025em] leading-[1.02] text-fg"
              >
                Chinmay
                <br />
                Ghadigaonkar
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease }}
                className="font-display font-optical text-xl sm:text-2xl lg:text-[26px] leading-[1.38] text-fg-secondary max-w-[38ch]"
              >
                Full-stack engineer building{" "}
                <em className="italic text-fg">offline compliance software</em>,
                Redis-backed ERPs, and real-time systems that hold up in
                production.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease }}
              className="flex flex-wrap items-center gap-6 pt-2"
            >
              <Link
                href="/projects"
                className="btn-press group inline-flex items-center gap-2.5 px-6 py-3 bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-medium rounded-[2px]"
              >
                <span>Explore projects</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={siteConfig.resumePath}
                download="Chinmay_Resume.pdf"
                className="editorial-link inline-flex items-center gap-2 text-sm font-medium text-fg"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download resume PDF</span>
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Metadata Rail */}
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease }}
            className="lg:col-span-4 lg:border-l lg:border-borderc lg:pl-10 pt-8 lg:pt-0 border-t lg:border-t-0 border-borderc flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden ring-1 ring-borderc-strong bg-surface-elevated shrink-0">
                  <Image
                    src="/image/chinmay-portrait.webp"
                    alt="Chinmay Ghadigaonkar"
                    fill
                    priority
                    loading="eager"
                    sizes="64px"
                    className="object-cover object-top scale-[1.03] dark:brightness-[0.92] dark:contrast-[1.04]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-fg">
                    Vighnotech
                  </p>
                  <p className="text-[13px] text-fg-secondary">
                    Full Stack Developer
                  </p>
                  <p className="font-mono text-[11px] text-fg-muted mt-0.5">
                    Nov 2024 – Present
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-borderc border-y border-borderc text-[13px]">
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-fg-muted">Base</dt>
                  <dd className="text-fg font-medium text-right">Mumbai, India</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-fg-muted">Education</dt>
                  <dd className="text-fg font-medium text-right tabular-nums">B.E. CS · 8.94</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-fg-muted">Focus</dt>
                  <dd className="text-fg font-medium text-right">Full-Stack Systems</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-fg-secondary">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  {s.name} ↗
                </a>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Hairline-Ruled Impact Ledger */}
      <div className="border-t border-borderc bg-surface">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {ledgerStats.map((s, idx) => (
              <div
                key={s.label}
                className={`py-7 sm:py-8 space-y-1.5 border-borderc ${
                  idx < 2 ? "border-b lg:border-b-0" : ""
                } ${
                  idx % 2 === 0 ? "pr-5 sm:pr-6 border-r" : "pl-5 sm:pl-6"
                } ${
                  idx === 0
                    ? "lg:pl-0 lg:pr-8 lg:border-r"
                    : idx === 3
                    ? "lg:pl-8 lg:pr-0 lg:border-r-0"
                    : "lg:px-8 lg:border-r"
                }`}
              >
                <div className="font-display text-3xl sm:text-[2.6rem] font-normal tracking-[-0.02em] leading-none text-fg">
                  <AnimatedCounter
                    target={s.target}
                    prefix={s.prefix}
                    suffix={s.suffix}
                  />
                </div>
                <p className="text-[13.5px] font-medium text-fg pt-1">
                  {s.label}
                </p>
                <p className="text-xs text-fg-muted">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
