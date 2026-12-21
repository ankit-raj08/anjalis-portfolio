"use client";

import { useState } from "react";
import { Section } from "@/components/layout/Section";
import { portfolioData } from "@/lib/data/portfolio";

const noteTints = [
  "bg-[#FFFDF5]",
  "bg-[#FDF8E2]",
  "bg-[#F7F9F2]",
];

const noteTilts = ["-rotate-1", "rotate-1", "-rotate-2"];

export function ExperienceSection() {
  const { experiences } = portfolioData;
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<"up" | "down">("up");

  const handleSelect = (nextIdx: number) => {
    if (nextIdx === activeIdx) return;
    setDirection(nextIdx > activeIdx ? "up" : "down");
    setActiveIdx(nextIdx);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      handleSelect((activeIdx + 1) % experiences.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      handleSelect((activeIdx - 1 + experiences.length) % experiences.length);
    }
  };

  const active = experiences[activeIdx];
  const cardBg = noteTints[activeIdx % noteTints.length];
  const cardTilt = noteTilts[activeIdx % noteTilts.length];
  const animName = direction === "up" ? "castSlideUp" : "castSlideDown";

  return (
    <Section id="experience" className="overflow-hidden">
      <div
        onKeyDown={handleKeyDown}
        className="mx-auto max-w-5xl"
      >
        {/* Header */}
        <div className="mb-8 flex flex-col gap-2 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-handwritten text-4xl font-bold tracking-wide text-foreground sm:text-5xl lg:text-6xl">
            THE JOURNEY:
          </h2>
          <p className="font-handwritten text-lg text-muted sm:text-2xl">
            hover or click a chapter ↗
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Chapter Selector */}
          <div
            role="tablist"
            aria-label="Work Experience Chapters"
            className="flex flex-col space-y-3 lg:col-span-5"
          >
            {experiences.map((exp, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => handleSelect(idx)}
                  onClick={() => handleSelect(idx)}
                  className={`group relative flex cursor-pointer items-baseline justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-5 sm:py-4 ${
                    isActive
                      ? "border-foreground/20 bg-surface shadow-[0_12px_30px_rgba(17,19,18,0.08)] sm:translate-x-2"
                      : "border-transparent bg-transparent hover:border-border/70 hover:bg-surface/50 sm:hover:translate-x-1"
                  }`}
                >
                  <div>
                    <span
                      className={`block font-mono text-[11px] uppercase tracking-widest transition-colors ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                    >
                      {exp.period}
                    </span>
                    <span
                      className={`mt-1 block font-handwritten text-3xl font-bold tracking-wide transition-colors sm:text-4xl ${
                        isActive
                          ? "text-foreground"
                          : "text-muted/60 group-hover:text-foreground"
                      }`}
                    >
                      {exp.company}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`font-mono text-xs transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 text-accent opacity-100"
                        : "-translate-x-2 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Tactile Field-Note Stage */}
          <div className="relative flex min-h-[280px] items-center justify-center sm:min-h-[340px] lg:col-span-7">
            {/* Subtle grid paper backing */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rotate-2 rounded-sm border border-border/70 bg-[#ebeae2]/75 sm:inset-4"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(17,19,18,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,18,0.045) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            {/* Animated Note Card */}
            <div
              key={active.id}
              role="tabpanel"
              style={{
                animation: `${animName} 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards`,
              }}
              className={`relative z-10 w-full rounded-sm border border-border/80 ${cardBg} ${cardTilt} p-7 shadow-[0_18px_42px_rgba(17,19,18,0.1)] transition-transform duration-300 hover:rotate-0 sm:p-9`}
            >
              {/* Masking Tape */}
              <div
                aria-hidden="true"
                className="absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-2 bg-[#e8e4d8]/90 shadow-xs backdrop-blur-[1px]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  {String(activeIdx + 1).padStart(2, "0")} / {active.type ?? "Experience"}
                </span>
                {active.location && (
                  <span className="font-mono text-xs text-muted">
                    {active.location}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {active.role}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-muted">
                {active.summary}
              </p>

              {/* Creative Deliverable Pills */}
              {active.highlights.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-5">
                  {active.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border/80 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-foreground/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
