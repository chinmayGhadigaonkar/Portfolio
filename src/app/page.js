import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import ScrollKineticStrip from "@/components/ScrollKineticStrip";
import AnimatedCounter from "@/components/AnimatedCounter";
import SpotlightCard from "@/components/SpotlightCard";
import StackFlow from "@/components/StackFlow";
import ProjectVisual from "@/components/ProjectVisual";
import { Reveal } from "@/components/MotionPrimitives";
import { experiences, projects, skillGroups } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: `${siteConfig.name} · ${siteConfig.role}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const stats = [
  { target: 60, prefix: "~", suffix: "%", barPercent: 60, label: "Faster exam setup", sub: "DGCA & EASA platform" },
  { target: 20, prefix: "-", suffix: "%", barPercent: 20, label: "API latency cut", sub: "Redis hot-path cache" },
  { target: 30, prefix: "-", suffix: "%", barPercent: 30, label: "Less manual work", sub: "Auto PDF certificates" },
  { target: 100, prefix: "", suffix: "+", barPercent: 100, label: "LeetCode solved", sub: "DSA & problem solving" },
];

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <HeroSection />
      <ScrollKineticStrip />

      {/* Animated Count-Up Metrics */}
      <section className="py-12 sm:py-16 border-b border-borderc">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {stats.map((s, idx) => (
              <Reveal key={s.label} delay={idx * 0.05}>
                <SpotlightCard className="p-5 sm:p-6 h-full">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-accent">
                    <AnimatedCounter
                      target={s.target}
                      prefix={s.prefix}
                      suffix={s.suffix}
                      barPercent={s.barPercent}
                    />
                  </div>
                  <p className="text-sm font-semibold text-fg mt-3">{s.label}</p>
                  <p className="font-mono text-[11px] text-fg-muted mt-0.5">{s.sub}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Featured Projects */}
      <section id="work" className="py-16 sm:py-24 border-b border-borderc">
        <div className="container-site">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-xl">
              <span className="font-mono text-xs text-accent">{"// selected_work"}</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-fg">
                Production systems &amp; builds
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors w-fit"
            >
              All {projects.length} projects
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {featured.map((project, idx) => {
              const span =
                idx === 0
                  ? "md:col-span-12"
                  : idx === 1 || idx === 2
                  ? "md:col-span-6"
                  : "md:col-span-6";

              return (
                <Reveal key={project.slug} delay={idx * 0.05} className={span}>
                  <SpotlightCard className="group h-full p-5 sm:p-6">
                    <div
                      className={
                        idx === 0
                          ? "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center h-full"
                          : "flex flex-col gap-5 h-full"
                      }
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className={idx === 0 ? "lg:col-span-7 block" : "block"}
                        aria-label={`View ${project.title}`}
                      >
                        <ProjectVisual
                          project={project}
                          priority={idx === 0}
                          aspectClass="aspect-[16/10]"
                        />
                      </Link>

                      <div
                        className={`flex flex-col justify-between gap-5 ${
                          idx === 0 ? "lg:col-span-5" : "flex-1"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="text-accent">{project.category}</span>
                            <span className="text-fg-muted">{project.year}</span>
                          </div>

                          <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-fg leading-snug">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="hover:text-accent transition-colors"
                            >
                              {project.title}
                            </Link>
                          </h3>

                          <p className="text-sm text-fg-secondary leading-relaxed">
                            {project.summary}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.stack.slice(0, idx === 0 ? 7 : 5).map((item) => (
                              <span
                                key={item}
                                className="px-2 py-0.5 rounded bg-surface-elevated border border-borderc font-mono text-[10.5px] text-fg-secondary"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-borderc flex flex-wrap items-center justify-between gap-3 text-xs font-medium">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-fg hover:text-accent transition-colors"
                          >
                            Case study
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>

                          <div className="flex items-center gap-4 font-mono text-[11px]">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 text-fg-muted hover:text-fg transition-colors"
                              >
                                Code
                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 text-accent hover:text-accent-hover transition-colors"
                              >
                                Live
                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scroll-Driven Architecture Pipeline */}
      <StackFlow />

      {/* Experience */}
      <section id="experience" className="py-16 sm:py-24 border-b border-borderc">
        <div className="container-site">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="font-mono text-xs text-accent">{"// experience"}</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-fg">
                {experiences[0].company} — {experiences[0].role}
              </h2>
              <p className="font-mono text-xs text-fg-muted">
                {experiences[0].duration} · {experiences[0].location}
              </p>
            </div>
            <Link
              href="/resume"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors w-fit"
            >
              Full resume &amp; certifications
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {experiences[0].highlights.map((item, idx) => (
              <Reveal key={item.metric} delay={idx * 0.04}>
                <SpotlightCard className="p-5 sm:p-6 h-full" tilt={false}>
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <span className="inline-block font-mono text-[11px] font-semibold text-accent">
                        {item.metric}
                      </span>
                      <p className="text-sm text-fg-secondary leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Matrix */}
      <section className="py-16 sm:py-24">
        <div className="container-site space-y-10">
          <Reveal className="space-y-2">
            <span className="font-mono text-xs text-accent">{"// toolbox"}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-fg">
              Tech stack &amp; tooling
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {skillGroups.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 0.04}>
                <SpotlightCard className="p-5 sm:p-6 h-full" tilt={false}>
                  <h3 className="font-display text-base font-bold text-fg mb-3">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-surface-elevated border border-borderc font-mono text-[11px] text-fg-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
