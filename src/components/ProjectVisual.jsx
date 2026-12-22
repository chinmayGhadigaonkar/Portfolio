"use client";

import { useState } from "react";
import Image from "next/image";
import { ShieldCheck, Zap } from "lucide-react";

function AviationPreview() {
  return (
    <div className="w-full h-full bg-plate text-plate-fg p-4 sm:p-5 flex flex-col justify-between gap-2 overflow-hidden">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-plate-border font-mono text-[10.5px]">
        <span className="inline-flex items-center gap-1.5 text-plate-fg truncate">
          <ShieldCheck className="w-3.5 h-3.5 text-plate-accent shrink-0" aria-hidden="true" />
          <span className="truncate">DGCA / EASA Runner</span>
        </span>
        <span className="text-plate-accent shrink-0 text-[10px]">OFFLINE</span>
      </div>

      <div className="divide-y divide-plate-border border-y border-plate-border font-mono text-[11px] sm:text-xs my-auto">
        {[
          { module: "Air Regulation", rule: "VERIFIED" },
          { module: "Meteorology Set B", rule: "LOCKED" },
          { module: "SQLite Local Sync", rule: "READY" },
        ].map((item) => (
          <div
            key={item.module}
            className="flex items-center justify-between gap-2 py-2"
          >
            <span className="text-plate-fg truncate">{item.module}</span>
            <span className="text-[10px] sm:text-[10.5px] text-plate-accent shrink-0">
              {item.rule}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-2 pt-0.5">
        <span className="font-display text-[15px] sm:text-base text-plate-fg truncate">
          ~60% faster setup
        </span>
        <span className="font-mono text-[10px] text-plate-muted shrink-0">
          Next.js · SQLite
        </span>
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
    <div className="w-full h-full bg-plate text-plate-fg p-4 sm:p-5 flex flex-col justify-between gap-2 overflow-hidden">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-plate-border font-mono text-[10.5px]">
        <span className="inline-flex items-center gap-1.5 text-plate-fg truncate">
          <Zap className="w-3.5 h-3.5 text-plate-accent shrink-0" aria-hidden="true" />
          <span className="truncate">ERP + Redis Cache</span>
        </span>
        <button
          type="button"
          onClick={handleToggle}
          className={`btn-press px-2 py-0.5 border font-mono text-[9.5px] rounded-[2px] shrink-0 ${
            cached
              ? "border-plate-accent text-plate-accent bg-plate-accent/10"
              : "border-plate-muted text-plate-fg bg-transparent"
          }`}
          aria-label="Toggle simulated Redis cache hit vs database query"
        >
          {cached ? "CACHE HIT" : "DB QUERY"}
        </button>
      </div>

      <div className="space-y-2.5 my-auto font-mono">
        {[
          { label: "Admissions API", hit: "18ms", miss: "92ms", wHit: "24%", wMiss: "88%" },
          { label: "Admin Dashboard", hit: "42ms", miss: "148ms", wHit: "34%", wMiss: "94%" },
          { label: "Auto PDF Certify", hit: "−30%", miss: "Manual", wHit: "66%", wMiss: "100%" },
        ].map((row) => (
          <div key={row.label} className="space-y-1">
            <div className="flex items-center justify-between text-[10.5px] gap-2">
              <span className="text-plate-fg truncate">{row.label}</span>
              <span className={cached ? "text-plate-accent tabular-nums shrink-0" : "text-plate-muted tabular-nums shrink-0"}>
                {cached ? row.hit : row.miss}
              </span>
            </div>
            <div className="h-[3px] bg-plate-border overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ease-out ${
                  cached ? "bg-plate-accent" : "bg-plate-muted"
                }`}
                style={{ width: cached ? row.wHit : row.wMiss }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-2 pt-0.5">
        <span className="font-display text-[15px] sm:text-base text-plate-fg truncate">
          {cached ? "−20% API latency" : "Toggle to cache"}
        </span>
        <span className="font-mono text-[10px] text-plate-muted shrink-0">
          Illustrative
        </span>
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
      className={`relative w-full ${aspectClass} overflow-hidden rounded-[2px] bg-surface-elevated border border-borderc ${
        !project.image ? "dark:border-plate-border" : ""
      }`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title}: ${project.subtitle}`}
          fill
          priority={priority}
          decoding="async"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0">
          {project.schematic === "aviation" ? (
            <AviationPreview />
          ) : (
            <ErpPreview />
          )}
        </div>
      )}
    </div>
  );
}
