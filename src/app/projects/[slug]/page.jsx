import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": project.github ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}/projects/${project.slug}`,
    author: { "@type": "Person", name: siteConfig.name },
    ...(project.github ? { codeRepository: project.github } : {}),
    ...(project.stack?.length ? { keywords: project.stack.join(", ") } : {}),
  };

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      <div className="container-site">
        <Link
          href="/projects"
          className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-fg-secondary mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to projects
        </Link>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-borderc">
          <div className="lg:col-span-8 space-y-3">
            <h1 className="font-display font-optical text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-fg leading-[1.06]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-fg-secondary leading-relaxed max-w-2xl">
              {project.subtitle}
            </p>
            <p className="font-mono text-xs text-fg-muted pt-1">
              {project.context} · {project.year}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4 items-center">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center px-5 py-2.5 bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-medium rounded-[2px]"
              >
                Open live site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm font-medium text-fg"
              >
                View source ↗
              </a>
            )}
            {!project.live && !project.github && (
              <span className="font-mono text-xs text-fg-muted border border-borderc px-3 py-1.5 rounded-[2px]">
                Private company project
              </span>
            )}
          </div>
        </header>

        <div className="my-10">
          <ProjectVisual
            project={project}
            priority
            aspectClass={
              project.image
                ? "aspect-[16/9]"
                : "h-[280px] sm:h-[340px]"
            }
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-borderc mb-14">
          {project.metrics.map((metric, mIdx) => (
            <div
              key={metric.label}
              className={`py-7 space-y-1 border-borderc ${
                mIdx < 2 ? "border-b sm:border-b-0 sm:border-r" : ""
              } ${
                mIdx === 0 ? "sm:pr-6" : mIdx === 1 ? "sm:px-6" : "sm:pl-6"
              }`}
            >
              <p className="font-display text-3xl sm:text-[2.2rem] font-normal tracking-[-0.02em] text-fg tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm text-fg-secondary">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-borderc">
          <div className="lg:col-span-8 space-y-10 max-w-[66ch]">
            <section className="space-y-2.5">
              <h2 className="font-display text-2xl font-normal text-fg">Overview</h2>
              <p className="text-[15.5px] text-fg-secondary leading-[1.72]">
                {project.summary}
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-2xl font-normal text-fg">The problem</h2>
              <p className="text-[15.5px] text-fg-secondary leading-[1.72]">
                {project.problem}
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-2xl font-normal text-fg">How it was built</h2>
              <p className="text-[15.5px] text-fg-secondary leading-[1.72]">
                {project.solution}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-normal text-fg">Key details</h2>
              <ul className="space-y-3 border-t border-borderc pt-4">
                {project.architecturePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] text-fg leading-relaxed"
                  >
                    <span className="text-accent select-none shrink-0 mt-[1px]" aria-hidden="true">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:border-l lg:border-borderc lg:pl-10">
            <dl className="divide-y divide-borderc border-y border-borderc text-sm">
              <div className="py-4 space-y-1">
                <dt className="font-mono text-[11px] text-fg-muted">Role</dt>
                <dd className="font-medium text-fg">{project.role}</dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="font-mono text-[11px] text-fg-muted">Timeline</dt>
                <dd className="font-medium text-fg tabular-nums">{project.year}</dd>
              </div>
              <div className="py-4 space-y-2">
                <dt className="font-mono text-[11px] text-fg-muted">Stack</dt>
                <dd className="text-fg-secondary leading-relaxed">
                  {project.stack.join(", ")}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 sm:grid-cols-2 border-b border-borderc"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group py-8 sm:pr-8 border-b sm:border-b-0 sm:border-r border-borderc"
          >
            <p className="font-mono text-[11px] text-fg-muted">Previous project</p>
            <p className="font-display text-2xl font-normal text-fg mt-1.5 group-hover:text-accent transition-colors">
              {prevProject.title}
            </p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group py-8 sm:pl-8 sm:text-right"
          >
            <p className="font-mono text-[11px] text-fg-muted">Next project</p>
            <p className="font-display text-2xl font-normal text-fg mt-1.5 group-hover:text-accent transition-colors">
              {nextProject.title}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
