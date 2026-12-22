import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-site max-w-xl space-y-5">
        <h1 className="font-display font-optical text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-fg">
          Page not found
        </h1>
        <p className="text-base text-fg-secondary leading-relaxed">
          That page does not exist or has moved. Return home to browse projects
          and resume details.
        </p>
        <Link
          href="/"
          className="btn-press inline-flex items-center px-5 py-2.5 rounded-[2px] bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-medium"
        >
          Back to index
        </Link>
      </div>
    </section>
  );
}
