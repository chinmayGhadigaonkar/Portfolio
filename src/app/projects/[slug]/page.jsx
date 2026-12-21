import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import { projects } from "@/data/portfolio";
import { SITE_URL, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      url: `${SITE_URL}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const idx = projects.findIndex((p) => p.slug === params.slug);
  if (idx === -1) notFound();

  const project = projects[idx];
  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${SITE_URL}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <article className="py-10 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container-site">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-secondary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to projects
        </Link>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-borderc">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-sm text-fg-muted">
              {project.context}, {project.year}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg leading-[1.08]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-fg-secondary leading-relaxed max-w-2xl">
              {project.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center px-5 py-2.5 rounded-xl bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-semibold"
              >
                Open live site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-lg border border-borderc bg-surface text-fg hover:border-borderc-strong text-sm font-medium transition-colors"
              >
                View source
              </a>
            )}
            {!project.live && !project.github && (
              <span className="inline-flex items-center px-3.5 py-2 rounded-lg bg-surface-elevated text-fg-secondary text-xs font-mono">
                Private company project
              </span>
            )}
          </div>
        </header>

        <div className="my-10">
          <ProjectVisual
            project={project}
            priority
            aspectClass="aspect-[16/9] max-h-[540px]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-borderc mb-12">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-fg">
                {metric.value}
              </p>
              <p className="text-sm text-fg-secondary">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-borderc">
          <div className="lg:col-span-8 space-y-10 max-w-[68ch]">
            <section className="space-y-2.5">
              <h2 className="text-xl font-bold text-fg">Overview</h2>
              <p className="text-base text-fg-secondary leading-relaxed">
                {project.summary}
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-xl font-bold text-fg">The problem</h2>
              <p className="text-base text-fg-secondary leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-xl font-bold text-fg">How it was built</h2>
              <p className="text-base text-fg-secondary leading-relaxed">
                {project.solution}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-fg">Key details</h2>
              <ul className="space-y-3">
                {project.architecturePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[15px] text-fg"
                  >
                    <Check
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-card bg-surface border border-borderc space-y-5">
              <div>
                <p className="text-xs font-medium text-fg-muted mb-1">Role</p>
                <p className="text-sm font-medium text-fg">{project.role}</p>
              </div>
              <div className="border-t border-borderc pt-4">
                <p className="text-xs font-medium text-fg-muted mb-1">Timeline</p>
                <p className="text-sm font-medium text-fg">{project.year}</p>
              </div>
              <div className="border-t border-borderc pt-4">
                <p className="text-xs font-medium text-fg-muted mb-2.5">Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-surface-elevated border border-borderc font-mono text-[11px] text-fg-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group p-5 rounded-card bg-surface border border-borderc hover:border-borderc-strong transition-colors"
          >
            <p className="text-xs text-fg-muted">Previous project</p>
            <p className="text-lg font-bold text-fg mt-1 group-hover:text-accent transition-colors">
              {prevProject.title}
            </p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group p-5 rounded-card bg-surface border border-borderc hover:border-borderc-strong transition-colors sm:text-right"
          >
            <p className="text-xs text-fg-muted">Next project</p>
            <p className="text-lg font-bold text-fg mt-1 group-hover:text-accent transition-colors">
              {nextProject.title}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
