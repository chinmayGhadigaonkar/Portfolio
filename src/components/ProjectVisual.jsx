"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";

function AviationPreview() {
  return (
    <div className="w-full h-full bg-[#0C1116] text-[#F4F4F5] p-4 sm:p-5 flex flex-col justify-between gap-2.5 dot-grid">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#E4E4E7] truncate">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" aria-hidden="true" />
          DGCA / EASA Runner
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#34D399] shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
          </span>
          OFFLINE OK
        </span>
      </div>

      <div className="bg-[#151820]/90 rounded-lg border border-white/10 px-3 py-2.5 space-y-2 flex-1 flex flex-col justify-center font-mono">
        {[
          { module: "Air Regulation", rule: "PASS" },
          { module: "Meteorology Set B", rule: "LOCKED" },
          { module: "SQLite Local Sync", rule: "READY" },
        ].map((item) => (
          <div
            key={item.module}
            className="flex items-center justify-between gap-2 text-[11px]"
          >
            <span className="text-[#E4E4E7] truncate">{item.module}</span>
            <span className="inline-flex items-center gap-1 text-[10px] text-[#2DD4BF] shrink-0">
              <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
              {item.rule}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-2 font-mono">
        <span className="text-sm sm:text-base font-bold text-white whitespace-nowrap">
          ~60% faster setup
        </span>
        <span className="text-[10px] text-[#9A9AA6] truncate">Next.js · SQLite</span>
      </div>
    </div>
  );
}

function ErpPreview() {
  const [cached, setCached] = useState(true);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCached((prev) => !prev);
  };

  return (
    <div className="w-full h-full bg-[#0C1116] text-[#F4F4F5] p-4 sm:p-5 flex flex-col justify-between gap-2.5 dot-grid">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#E4E4E7] truncate">
          <Zap className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
          ERP + Redis Cache
        </span>
        <button
          type="button"
          onClick={handleToggle}
          className={`btn-press px-2 py-0.5 rounded font-mono text-[10px] font-semibold border transition-colors shrink-0 ${
            cached
              ? "bg-[#2DD4BF]/15 border-[#2DD4BF]/60 text-[#2DD4BF]"
              : "bg-[#FBBF24]/15 border-[#FBBF24]/60 text-[#FBBF24]"
          }`}
          aria-label="Toggle simulated Redis cache hit vs database miss"
        >
          {cached ? "CACHE HIT" : "DB QUERY"}
        </button>
      </div>

      <div className="bg-[#151820]/90 rounded-lg border border-white/10 px-3 py-2.5 space-y-2.5 flex-1 flex flex-col justify-center font-mono">
        {[
          { label: "Admissions API", hit: "18ms", miss: "92ms", wHit: "24%", wMiss: "88%" },
          { label: "Admin Dashboard", hit: "42ms", miss: "148ms", wHit: "34%", wMiss: "94%" },
          { label: "Auto PDF Certify", hit: "-30%", miss: "Manual", wHit: "70%", wMiss: "100%" },
        ].map((row) => (
          <div key={row.label} className="space-y-1">
            <div className="flex items-center justify-between text-[11px] gap-2">
              <span className="text-[#E4E4E7] truncate">{row.label}</span>
              <span className={cached ? "text-[#2DD4BF]" : "text-[#FBBF24]"}>
                {cached ? row.hit : row.miss}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  cached ? "bg-[#2DD4BF]" : "bg-[#FBBF24]"
                }`}
                style={{ width: cached ? row.wHit : row.wMiss }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-2 font-mono">
        <span className="text-sm sm:text-base font-bold text-white whitespace-nowrap">
          {cached ? "-20% API latency" : "Tap badge to cache"}
        </span>
        <span className="text-[10px] text-[#9A9AA6] truncate">Interactive demo</span>
      </div>
    </div>
  );
}

export default function ProjectVisual({
  project,
  priority = false,
  aspectClass = "aspect-[16/10]",
}) {
  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-xl bg-surface-elevated border border-borderc`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title}: ${project.subtitle}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 680px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : project.schematic === "aviation" ? (
        <AviationPreview />
      ) : (
        <ErpPreview />
      )}
    </div>
  );
}
