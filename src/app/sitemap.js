import { SITE_URL } from "@/lib/site";
import { projects } from "@/data/portfolio";

export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = [
    { url: `${SITE_URL}`, lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/projects`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/resume`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];

  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: project.featured ? 0.8 : 0.65,
  }));

  return [...staticRoutes, ...projectRoutes];
}
