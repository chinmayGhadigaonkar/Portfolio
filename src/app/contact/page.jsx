import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: `Reach ${siteConfig.name}, Full Stack Developer in Mumbai, for software engineering roles or collaborations.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-site">
        <div className="max-w-2xl space-y-3 mb-12">
          <h1 className="font-display font-optical text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-fg">
            Contact
          </h1>
          <p className="text-base sm:text-[17px] text-fg-secondary leading-relaxed">
            If you are hiring a full-stack developer or want to discuss a build,
            send a message below or email me directly.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
