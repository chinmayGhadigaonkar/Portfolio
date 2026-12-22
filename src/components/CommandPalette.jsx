"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Copy,
  Download,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { projects } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

export default function CommandPalette({ open, onClose }) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const actions = useMemo(() => {
    const base = [
      {
        id: "home",
        group: "Pages",
        label: "Index",
        icon: Home,
        run: () => router.push("/"),
      },
      {
        id: "projects",
        group: "Pages",
        label: "Projects archive",
        icon: FolderGit2,
        run: () => router.push("/projects"),
      },
      {
        id: "resume",
        group: "Pages",
        label: "Resume & skills",
        icon: FileText,
        run: () => router.push("/resume"),
      },
      {
        id: "contact",
        group: "Pages",
        label: "Contact",
        icon: Mail,
        run: () => router.push("/contact"),
      },
      {
        id: "theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to paper mode" : "Switch to dark mode",
        icon: theme === "dark" ? Sun : Moon,
        run: () => toggleTheme(),
      },
      {
        id: "copy-email",
        group: "Actions",
        label: copied ? "Copied email!" : `Copy email (${siteConfig.email})`,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(siteConfig.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            window.location.href = `mailto:${siteConfig.email}`;
          }
        },
      },
      {
        id: "download-cv",
        group: "Actions",
        label: "Download Resume PDF",
        icon: Download,
        run: () => {
          const a = document.createElement("a");
          a.href = siteConfig.resumePath;
          a.download = "Chinmay_Resume.pdf";
          a.click();
        },
      },
    ];

    const projectItems = projects.map((p) => ({
      id: `p-${p.slug}`,
      group: "Projects",
      label: p.title,
      meta: p.category,
      icon: ArrowRight,
      run: () => router.push(`/projects/${p.slug}`),
    }));

    return [...base, ...projectItems];
  }, [router, theme, toggleTheme, copied]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          (item.meta && item.meta.toLowerCase().includes(q)) ||
          item.group.toLowerCase().includes(q)
      )
    : actions;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-[2px] flex items-start justify-center pt-[12vh] px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-[2px] border border-borderc-strong bg-surface text-fg shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-borderc">
          <Search className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, or action..."
            className="w-full bg-transparent text-sm text-fg placeholder:text-fg-muted focus:outline-none"
          />
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 border border-borderc font-mono text-[10px] text-fg-muted rounded-[2px]">
            ESC
          </kbd>
        </div>

        <ul className="max-h-[340px] overflow-y-auto divide-y divide-borderc/60">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-fg-muted">
              No matches for &ldquo;{query}&rdquo;
            </li>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      item.run();
                      if (item.id !== "copy-email") onClose();
                    }}
                    className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-sm text-fg hover:bg-surface-elevated hover:text-accent transition-colors text-left"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 text-fg-muted shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-fg-muted shrink-0">
                      {item.meta || item.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
