"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import SpotlightCard from "@/components/SpotlightCard";

const filterCategories = ["All", "Full-Stack", "Real-Time", "AI / Agents", "Frontend"];

export default function ProjectsArchive({ projects }) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(active));

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label="Filter projects"
        className="flex flex-wrap gap-2 pb-6 border-b border-borderc"
      >
        {filterCategories.map((cat) => {
          const isSelected = active === cat;
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.categories.includes(cat)).length;

          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(cat)}
              className={`btn-press relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                isSelected
                  ? "text-accent-btnfg"
                  : "text-fg-secondary bg-surface border border-borderc hover:text-fg hover:border-borderc-strong"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="archive-filter-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-accent-btn"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <span>{cat}</span>
                <span className="font-mono text-[11px] opacity-80">{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            >
              <SpotlightCard className="group h-full p-4 flex flex-col gap-4">
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Read case study for ${project.title}`}
                >
                  <ProjectVisual project={project} />
                </Link>

                <div className="space-y-3 flex-1 flex flex-col justify-between px-1 pb-1">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-accent">{project.category}</span>
                      <span className="text-fg-muted">{project.year}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold tracking-tight text-fg leading-snug">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-accent transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-fg-secondary leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-borderc flex items-center justify-between gap-3 text-xs font-medium">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-fg hover:text-accent transition-colors"
                    >
                      Case study
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-fg-muted hover:text-fg transition-colors"
                        >
                          Code <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-accent hover:text-accent-hover transition-colors"
                        >
                          Live <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
