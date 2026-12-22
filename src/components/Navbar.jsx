"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import dynamic from "next/dynamic";
import ThemeToggle from "@/components/ThemeToggle";
import { siteConfig } from "@/lib/site";

const CommandPalette = dynamic(() => import("@/components/CommandPalette"), {
  ssr: false,
});

const navItems = [
  { label: "Index", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-canvas/90 backdrop-blur-md border-b border-borderc">
        <div className="container-site h-14 sm:h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-[19px] sm:text-xl font-medium tracking-[-0.015em] text-fg whitespace-nowrap hover:text-accent transition-colors"
          >
            Chinmay Ghadigaonkar
          </Link>

          <div className="flex items-center gap-6 lg:gap-8">
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-6 lg:gap-7"
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-[13.5px] whitespace-nowrap transition-colors ${
                      active
                        ? "text-fg font-medium"
                        : "text-fg-secondary hover:text-fg"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 right-0 -bottom-[3px] h-[1.5px] bg-accent"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="btn-press hidden sm:inline-flex items-center gap-1.5 px-2.5 h-8 border border-borderc bg-surface hover:border-borderc-strong text-fg-secondary hover:text-fg font-mono text-[11px] rounded-[2px]"
              >
                <span>Jump</span>
                <kbd className="text-fg-muted">⌘K</kbd>
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-controls="mobile-nav-drawer"
                aria-label={open ? "Close menu" : "Open menu"}
                className="md:hidden inline-flex items-center justify-center w-8 h-8 border border-borderc bg-surface text-fg rounded-[2px]"
              >
                {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-14 z-30 bg-canvas md:hidden flex flex-col justify-between p-6 overflow-y-auto border-t border-borderc"
          >
            <nav aria-label="Mobile" className="divide-y divide-borderc border-y border-borderc">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`py-4 flex items-center justify-between font-display text-3xl tracking-[-0.015em] ${
                      active ? "text-accent italic" : "text-fg hover:text-accent"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-fg-muted">→</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-6 space-y-5">
              <a
                href={siteConfig.resumePath}
                download="Chinmay_Resume.pdf"
                className="w-full inline-flex items-center justify-center px-5 py-3 bg-accent-btn text-accent-btnfg hover:bg-accent-hover text-sm font-medium rounded-[2px] transition-colors"
              >
                Download Resume PDF
              </a>
              <div className="flex flex-wrap gap-6 text-sm text-fg-secondary">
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {paletteOpen && (
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      )}
    </>
  );
}
