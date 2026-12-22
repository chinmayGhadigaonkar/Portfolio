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
    <section className="py-14 sm:py-20">
      <div className="container-site">
        <div className="max-w-2xl space-y-3 mb-12">
          <h1 className="font-display font-optical text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-fg">
            Projects
          </h1>
          <p className="text-base sm:text-[17px] text-fg-secondary leading-relaxed">
            Personal full-stack builds across real-time messaging, APIs,
            caching, and applied AI, followed by production systems built at
            Vighnotech.
          </p>
        </div>

        <ProjectsArchive projects={projects} />
      </div>
    </section>
  );
}
