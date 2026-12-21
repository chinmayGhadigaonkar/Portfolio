export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://chinmayghadigaonkar.vercel.app";

export const siteConfig = {
  name: "Chinmay Ghadigaonkar",
  shortName: "CG.",
  role: "Full Stack Developer",
  location: "Mumbai, Maharashtra, India",
  email: "ghadigaonkarchinmay@gmail.com",
  phone: "+91-8591244736",
  phoneHref: "tel:+918591244736",
  resumePath: "/Chinmay_Resume.pdf",
  availability: "Open to Full-Stack Roles",
  description:
    "Full Stack Developer based in Mumbai building production Next.js, TypeScript, PostgreSQL, Redis, and real-time systems. Currently engineering ERP and compliance platforms at Vighnotech.",
  tagline: "I build software that holds up in production.",
  keywords: [
    "Chinmay Ghadigaonkar",
    "Full Stack Developer",
    "Full Stack Developer Mumbai",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "PostgreSQL Prisma Redis",
    "Socket.IO BullMQ",
    "Software Engineer Portfolio",
    "Vighnotech",
  ],
  socials: [
    {
      name: "GitHub",
      handle: "@chinmayGhadigaonkar",
      url: "https://github.com/chinmayGhadigaonkar",
    },
    {
      name: "LinkedIn",
      handle: "Chinmay Ghadigaonkar",
      url: "https://www.linkedin.com/in/chinmay-ghadigaonkar-0b1b3b1b1/",
    },
    {
      name: "X / Twitter",
      handle: "@ChinmayGhadiga1",
      url: "https://x.com/ChinmayGhadiga1",
    },
  ],
};

export function absoluteUrl(path = "") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
