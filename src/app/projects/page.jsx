import ProjectsArchive from "@/components/ProjectsArchive";
import { projects } from "@/data/portfolio";

export const metadata = {
  title: "Projects",
  description:
    "Full-stack applications, real-time collaboration tools, AI agents, and production systems built at Vighnotech by Chinmay Ghadigaonkar.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="py-12 sm:py-20">
      <div className="container-site">
        <div className="max-w-2xl space-y-3 mb-12">
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg">
            Projects
          </h1>
          <p className="text-base sm:text-[17px] text-fg-secondary leading-relaxed">
            Production systems built at Vighnotech alongside personal projects
            across real-time messaging, APIs, caching, and applied AI.
          </p>
        </div>

        <ProjectsArchive projects={projects} />
      </div>
    </section>
  );
}
