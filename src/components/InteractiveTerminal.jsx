"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal } from "lucide-react";

const tabs = [
  {
    id: "whoami",
    label: "whoami",
    command: "cat ~/chinmay/profile.json",
    lines: [
      { key: "name", val: '"Chinmay Ghadigaonkar"' },
      { key: "role", val: '"Full Stack Developer @ Vighnotech"' },
      { key: "base", val: '"Mumbai, India (IST)"' },
      { key: "education", val: '"B.E. Computer Science · CGPA 8.94"' },
      { key: "status", val: '"open_to_full_stack_roles"', accent: true },
    ],
  },
  {
    id: "stack",
    label: "stack",
    command: "ls -1 ./production-stack",
    list: [
      { tag: "FE", text: "Next.js · React · TypeScript · Tailwind · TanStack" },
      { tag: "BE", text: "Node.js · Express · FastAPI · Socket.IO · Better Auth" },
      { tag: "DB", text: "PostgreSQL · Prisma · Redis · MongoDB · SQLite" },
      { tag: "OPS", text: "BullMQ · Turborepo · Docker · GCP · GitHub Actions" },
      { tag: "AI", text: "LangChain · RAG · Agentic Workflows · MistralAI" },
    ],
  },
  {
    id: "impact",
    label: "impact",
    command: "node scripts/shipped-metrics.js",
    metrics: [
      { k: "aviation_exam_setup", v: "-60% time", note: "DGCA & EASA compliant" },
      { k: "erp_api_latency", v: "-20% avg", note: "Redis caching layer" },
      { k: "dashboard_load_time", v: "-15% avg", note: "TanStack Query + Table" },
      { k: "cert_generation", v: "-30% manual", note: "Auto PDF engine" },
      { k: "leetcode_solved", v: "100+ DSA", note: "Continuous practice" },
    ],
  },
];

export default function InteractiveTerminal() {
  const [activeId, setActiveId] = useState("whoami");
  const current = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div className="rounded-2xl border border-black/15 dark:border-white/[0.09] bg-[#0D1119] text-[#E4E8F0] glass-panel overflow-hidden font-mono text-[12.5px]">
      {/* Window Chrome */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#141925] border-b border-white/[0.07]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[#A1A1AA] pl-2 truncate">
            <Terminal className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
            chinmay@mumbai:~
          </span>
        </div>

        <div role="tablist" aria-label="Terminal views" className="flex items-center gap-1 shrink-0">
          {tabs.map((tab) => {
            const active = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(tab.id)}
                className={`relative px-2.5 py-1 rounded text-[11px] transition-colors ${
                  active ? "text-[#071014] font-semibold" : "text-[#94A0B4] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="terminal-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded bg-[#2DD4BF]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 min-h-[218px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-3"
          >
            <p className="text-[#A1A1AA]">
              <span className="text-[#2DD4BF] font-semibold">$</span>{" "}
              <span className="text-white">{current.command}</span>
            </p>

            {current.lines && (
              <div className="space-y-1.5 pl-1">
                <p className="text-[#71717A]">{"{"}</p>
                {current.lines.map((line) => (
                  <p key={line.key} className="pl-3 sm:pl-4 leading-relaxed break-words">
                    <span className="text-[#93C5FD]">&quot;{line.key}&quot;</span>
                    <span className="text-[#71717A]">: </span>
                    <span className={line.accent ? "text-[#2DD4BF]" : "text-[#FDE68A]"}>
                      {line.val}
                    </span>
                  </p>
                ))}
                <p className="text-[#71717A]">{"}"}</p>
              </div>
            )}

            {current.list && (
              <div className="space-y-2 pt-1">
                {current.list.map((item) => (
                  <div key={item.tag} className="flex items-start gap-3 leading-relaxed">
                    <span className="px-1.5 py-0.5 rounded bg-[#2DD4BF]/15 text-[#2DD4BF] text-[10px] font-semibold shrink-0 mt-0.5">
                      {item.tag}
                    </span>
                    <span className="text-[#E4E4E7]">{item.text}</span>
                  </div>
                ))}
              </div>
            )}

            {current.metrics && (
              <div className="space-y-2 pt-1">
                {current.metrics.map((m) => (
                  <div
                    key={m.k}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-1.5 last:border-b-0"
                  >
                    <span className="text-[#A1A1AA]">{m.k}</span>
                    <span className="inline-flex items-center gap-2">
                      <span className="text-[#2DD4BF] font-semibold">{m.v}</span>
                      <span className="text-[11px] text-[#71717A] hidden xs:inline">
                        {m.note}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
