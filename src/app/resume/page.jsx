import { certifications, education, experiences, skillGroups } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Resume",
  description:
    "Resume of Chinmay Ghadigaonkar, Full Stack Developer at Vighnotech in Mumbai. Experience with Next.js, TypeScript, PostgreSQL, Prisma, Redis, Socket.IO, BullMQ, and Docker.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-site max-w-4xl space-y-16">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-borderc">
          <div className="space-y-2.5 max-w-xl">
            <h1 className="font-display font-optical text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-fg">
              {siteConfig.name}
            </h1>
            <p className="text-base text-fg-secondary leading-relaxed">
              Full-stack developer based in Mumbai building Next.js, TypeScript,
              PostgreSQL, Redis, and real-time software.
            </p>
          </div>

          <a
            href={siteConfig.resumePath}
            download="Chinmay_Resume.pdf"
            className="btn-press inline-flex items-center justify-center px-5 py-2.5 bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-medium rounded-[2px] shrink-0"
          >
            Download PDF
          </a>
        </header>

        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-fg">
            Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.company} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-4 border-b border-borderc">
                <div>
                  <h3 className="text-lg font-semibold text-fg">
                    {exp.role}, {exp.company}
                  </h3>
                  <p className="text-sm text-fg-muted">{exp.location}</p>
                </div>
                <p className="font-mono text-xs text-fg-secondary tabular-nums">
                  {exp.duration}
                </p>
              </div>

              <div className="divide-y divide-borderc">
                {exp.highlights.map((item) => (
                  <div
                    key={item.metric}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
                  >
                    <p className="sm:col-span-4 font-display text-base font-medium text-accent">
                      {item.metric}
                    </p>
                    <p className="sm:col-span-8 text-[15px] text-fg-secondary leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-5 pt-10 border-t border-borderc">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-fg">
            Skills
          </h2>
          <div className="divide-y divide-borderc border-y border-borderc">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
              >
                <h3 className="sm:col-span-4 text-sm font-semibold text-fg">
                  {group.category}
                </h3>
                <p className="sm:col-span-8 text-sm text-fg-secondary leading-relaxed">
                  {group.items.join(", ")}
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm text-fg-secondary pt-2">
            <strong className="font-semibold text-fg">Problem solving:</strong>{" "}
            100+ coding problems solved on LeetCode (Data Structures &amp;
            Algorithms).
          </p>
        </section>

        <section className="space-y-5 pt-10 border-t border-borderc">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-fg">
            Education
          </h2>
          <div className="divide-y divide-borderc border-y border-borderc">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
              >
                <div>
                  <h3 className="text-base font-semibold text-fg">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-fg-secondary">
                    {edu.degree}, {edu.score}
                  </p>
                </div>
                <p className="font-mono text-xs text-fg-muted tabular-nums">
                  {edu.duration}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-5 pt-10 border-t border-borderc">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-fg">
            Certifications
          </h2>
          <ul className="divide-y divide-borderc border-y border-borderc">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
              >
                <span className="font-medium text-fg">{cert.title}</span>
                <span className="text-fg-muted">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
