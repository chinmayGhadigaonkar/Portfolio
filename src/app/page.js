import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import StackFlow from "@/components/StackFlow";
import ProjectVisual from "@/components/ProjectVisual";
import { HeadingReveal, MediaSettle, Reveal } from "@/components/MotionPrimitives";
import { experiences, projects, skillGroups } from "@/data/portfolio";
import { getGitHubStats } from "@/lib/github";
import { siteConfig } from "@/lib/site";

export const revalidate = 3600;

export const metadata = {
  title: `${siteConfig.name} · ${siteConfig.role}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const featured = projects.filter((p) => p.featured);
  const githubStats = await getGitHubStats();

  return (
    <>
      <HeroSection githubStats={githubStats} />

      {/* Selected Work — Alternating Ruled Editorial Spreads */}
      <section id="work" className="py-20 sm:py-28 border-b border-borderc">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-borderc">
            <HeadingReveal
              title="Selected work"
              subtitle="Personal full-stack builds first, followed by production systems built at Vighnotech."
            />
            <Link
              href="/projects"
              className="group editorial-link-accent inline-flex items-center gap-1.5 text-sm font-medium shrink-0 w-fit"
            >
              <span>All {projects.length} projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="divide-y divide-borderc">
            {featured.map((project, idx) => {
              const reversed = idx % 2 === 1;

              return (
                <article
                  key={project.slug}
                  className="group py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <MediaSettle
                    className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block"
                      aria-label={`View ${project.title}`}
                    >
                      <ProjectVisual
                        project={project}
                        priority={idx === 0}
                        aspectClass="aspect-[16/10]"
                      />
                    </Link>
                  </MediaSettle>

                  <Reveal
                    delay={0.05}
                    className={`lg:col-span-5 flex flex-col justify-between gap-6 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-4 font-mono text-[11.5px] text-fg-muted border-b border-borderc pb-2.5">
                        <span>{project.category}</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display font-optical text-2xl sm:text-[2rem] font-normal tracking-[-0.015em] text-fg leading-[1.14]">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:text-accent transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="text-[15px] text-fg-secondary leading-[1.68] max-w-[46ch]">
                        {project.summary}
                      </p>

                      <p className="font-mono text-[11.5px] text-fg-muted leading-relaxed">
                        {project.stack.slice(0, 6).join(" · ")}
                      </p>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-sm">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="editorial-link-accent inline-flex items-center gap-1.5 font-medium"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-4 text-[13px] text-fg-secondary">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link inline-flex items-center gap-0.5"
                          >
                            Code
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link inline-flex items-center gap-0.5"
                          >
                            Live
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scroll-Driven Architecture Specification Sheet */}
      <StackFlow />

      {/* Experience — Sticky Header Column + Ruled Row Ledger */}
      <section id="experience" className="py-20 sm:py-28 border-b border-borderc">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <HeadingReveal title={experiences[0].company} />
            <div className="space-y-1 text-sm">
              <p className="font-medium text-fg">{experiences[0].role}</p>
              <p className="font-mono text-xs text-fg-muted">
                {experiences[0].duration} · {experiences[0].location}
              </p>
            </div>
            <p className="text-[14.5px] text-fg-secondary leading-relaxed max-w-[34ch]">
              {experiences[0].summary}
            </p>
            <div className="pt-2">
              <Link
                href="/resume"
                className="group editorial-link-accent inline-flex items-center gap-1.5 text-sm font-medium"
              >
                <span>Full resume &amp; certifications</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-borderc border-y border-borderc">
            {experiences[0].highlights.map((item) => (
              <div
                key={item.metric}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <p className="sm:col-span-4 font-display text-lg font-medium text-accent">
                  {item.metric}
                </p>
                <p className="sm:col-span-8 text-[15px] text-fg-secondary leading-[1.68]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack & Tooling — Ruled Specification Index */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <HeadingReveal
              title="Stack & tooling"
              subtitle="Daily tools across frontend, backend, data, and deployment."
            />
          </div>

          <div className="lg:col-span-8 divide-y divide-borderc border-y border-borderc">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
              >
                <h3 className="sm:col-span-4 text-sm font-semibold text-fg">
                  {group.category}
                </h3>
                <p className="sm:col-span-8 text-[14.5px] text-fg-secondary leading-relaxed">
                  {group.items.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
