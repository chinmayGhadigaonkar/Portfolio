"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";

const filterCategories = ["All", "Full-Stack", "Real-Time", "AI / Agents", "Frontend"];

export default function ProjectsArchive({ projects }) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(active));

  return (
    <div className="space-y-12">
      <div
        role="tablist"
        aria-label="Filter projects"
        className="flex flex-wrap gap-x-7 gap-y-2 border-b border-borderc"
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
              className={`relative pb-3 text-sm transition-colors ${
                isSelected
                  ? "text-fg font-medium"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              <span className="inline-flex items-baseline gap-1.5">
                <span>{cat}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-75">
                  {count}
                </span>
              </span>
              {isSelected && (
                <motion.span
                  layoutId="archive-filter-underline"
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col gap-4"
            >
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`Read case study for ${project.title}`}
              >
                <ProjectVisual project={project} />
              </Link>

              <div className="space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px] text-fg-muted pb-2 border-b border-borderc">
                    <span>{project.category}</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h2 className="font-display font-optical text-2xl font-normal tracking-[-0.015em] text-fg leading-snug pt-0.5">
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

                <div className="pt-3 flex items-center justify-between gap-3 text-[13px]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="editorial-link-accent inline-flex items-center gap-1 font-medium"
                  >
                    <span>Case study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3.5 text-fg-secondary">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link inline-flex items-center gap-0.5"
                      >
                        Code <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link inline-flex items-center gap-0.5"
                      >
                        Live <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
