"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle({ className = "" }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`btn-press relative inline-flex items-center justify-center w-9 h-9 rounded-full border border-borderc bg-surface-elevated text-fg hover:border-accent/60 hover:text-accent ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted && !isDark ? (
          <motion.span
            key="moon"
            initial={{ rotate: 50, opacity: 0, scale: 0.75 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -50, opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex"
          >
            <Moon className="w-4 h-4" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: -50, opacity: 0, scale: 0.75 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 50, opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex"
          >
            <Sun className="w-4 h-4" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
