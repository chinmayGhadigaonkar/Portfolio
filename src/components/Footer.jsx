"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <footer className="border-t border-borderc bg-surface">
      <div className="container-site py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 border-b border-borderc">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display font-optical text-3xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.06] text-fg">
              Open to full-stack roles{" "}
              <em className="italic text-fg-secondary">in Mumbai or remote.</em>
            </h2>
            <p className="text-[15px] text-fg-secondary leading-relaxed max-w-[50ch]">
              If you&apos;re hiring an engineer who cares about schema design,
              fast interfaces, and maintainable code, reach out directly.
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-4">
            <div className="flex flex-wrap lg:justify-end items-center gap-4">
              <Link
                href="/contact"
                className="btn-press group inline-flex items-center gap-2 px-6 py-3 bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-medium rounded-[2px]"
              >
                <span>Write a message</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                onClick={handleCopy}
                className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-fg"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
            </div>
            <p className="font-mono text-xs text-fg-muted break-all">
              {siteConfig.email}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-[13px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-fg-secondary">
            <Link href="/" className="editorial-link">Index</Link>
            <Link href="/projects" className="editorial-link">Projects</Link>
            <Link href="/resume" className="editorial-link">Resume</Link>
            <Link href="/contact" className="editorial-link">Contact</Link>
            {siteConfig.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                {s.name} ↗
              </a>
            ))}
          </div>

          <p className="font-mono text-[11.5px] text-fg-muted tabular-nums">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
