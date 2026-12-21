"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy } from "lucide-react";
import { Magnetic } from "@/components/MotionPrimitives";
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
    <footer className="border-t border-borderc bg-surface relative overflow-hidden">
      <div className="container-site py-16 sm:py-20">
        <div className="rounded-2xl border border-borderc bg-surface-elevated p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 dot-grid">
          <div className="space-y-3 max-w-xl">
            <span className="font-mono text-xs text-accent">
              {"// ready_to_build"}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-fg">
              Let&apos;s ship something fast and reliable.
            </h2>
            <p className="text-[15px] text-fg-secondary leading-relaxed">
              Open to full-stack software engineering roles in Mumbai or remote.
              Press <kbd className="font-mono text-xs px-1.5 py-0.5 rounded border border-borderc bg-surface">⌘K</kbd> anytime to navigate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Magnetic>
              <Link
                href="/contact"
                className="btn-press group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent-btn hover:bg-accent-hover text-accent-btnfg text-sm font-semibold"
              >
                Start a conversation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <button
              type="button"
              onClick={handleCopy}
              className="btn-press inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-borderc-strong bg-surface text-fg hover:border-accent hover:text-accent text-sm font-medium"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy email
                </>
              )}
            </button>
          </div>
        </div>

        <div className="pt-10 mt-10 border-t border-borderc flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-fg-secondary">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <Link href="/projects" className="hover:text-accent transition-colors">Projects</Link>
            <Link href="/resume" className="hover:text-accent transition-colors">Resume</Link>
            <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
            {siteConfig.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs hover:text-accent transition-colors"
              >
                {s.name} ↗
              </a>
            ))}
          </div>

          <p className="font-mono text-xs text-fg-muted">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
