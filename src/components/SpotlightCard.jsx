"use client";

export default function SpotlightCard({
  children,
  className = "",
}) {
  return (
    <div
      className={`relative rounded-2xl border border-borderc bg-surface overflow-hidden transition-colors duration-200 hover:border-borderc-strong ${className}`}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
