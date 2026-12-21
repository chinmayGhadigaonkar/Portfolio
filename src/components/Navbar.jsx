"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import CommandPalette from "@/components/CommandPalette";
import { siteConfig } from "@/lib/site";

const navItems = [
  { label: "Home", href: "/" },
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
      <header className="sticky top-0 z-40 w-full bg-canvas/75 backdrop-blur-xl border-b border-borderc/80">
        <div className="container-site h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-fg whitespace-nowrap inline-flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <span className="font-mono text-accent text-sm">&lt;/&gt;</span>
            <span>chinmay</span>
            <span className="text-fg-muted font-normal hidden sm:inline">.dev</span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 p-1 rounded-full border border-borderc bg-surface/80"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                    active ? "text-accent-btnfg" : "text-fg-secondary hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill-active"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent-btn"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="btn-press hidden sm:inline-flex items-center gap-2 px-3 h-9 rounded-full border border-borderc bg-surface-elevated text-fg-secondary hover:border-accent/60 hover:text-fg text-xs"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="font-mono text-[10px] text-fg-muted border border-borderc px-1.5 py-0.5 rounded">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-borderc bg-surface-elevated text-fg"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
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
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 top-16 z-30 bg-canvas md:hidden flex flex-col justify-between p-6 overflow-y-auto border-t border-borderc"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {navItems.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`px-4 py-3.5 rounded-xl flex items-center justify-between font-display text-2xl font-bold ${
                        active
                          ? "bg-accent-soft text-accent border border-accent/30"
                          : "text-fg hover:bg-surface"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-fg-muted">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-borderc space-y-4">
              <a
                href={siteConfig.resumePath}
                download="Chinmay_Resume.pdf"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-accent-btn text-accent-btnfg text-sm font-semibold"
              >
                Download Resume PDF
              </a>
              <div className="flex flex-wrap gap-5 font-mono text-xs text-fg-secondary">
                {siteConfig.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent"
                  >
                    {s.name} ↗
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
