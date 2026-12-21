"use client";

import { useState } from "react";
import { portfolioData } from "@/lib/data/portfolio";

const categories = portfolioData.workCategories;

export function ProjectsSection() {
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
      handleSelect((activeIdx + 1) % categories.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      handleSelect((activeIdx - 1 + categories.length) % categories.length);
    }
  };

  const activeCategory = categories[activeIdx];
  // Fill 4 asymmetric slots (2 left, 2 right) cycling through the category's items
  const slots = [0, 1, 2, 3].map(
    (i) => activeCategory.items[i % activeCategory.items.length]
  );

  const slotLayouts = [
    // 0: Website Content
    [
      "lg:left-[14%] lg:top-[10%] lg:w-64 lg:aspect-[4/5] lg:-rotate-2",
      "lg:left-[10%] lg:bottom-[10%] lg:w-44 lg:aspect-[4/5] lg:rotate-1",
      "lg:right-[14%] lg:top-[12%] lg:w-48 lg:aspect-[3/4] lg:rotate-2",
      "lg:right-[10%] lg:bottom-[10%] lg:w-64 lg:aspect-[4/5] lg:-rotate-1",
    ],
    // 1: Instagram
    [
      "lg:left-[8%] lg:top-[16%] lg:w-52 lg:aspect-[4/5] lg:rotate-2",
      "lg:left-[16%] lg:bottom-[8%] lg:w-64 lg:aspect-[4/5] lg:-rotate-2",
      "lg:right-[10%] lg:top-[8%] lg:w-64 lg:aspect-[4/5] lg:-rotate-1",
      "lg:right-[16%] lg:bottom-[14%] lg:w-48 lg:aspect-[3/4] lg:rotate-2",
    ],
    // 2: LinkedIn
    [
      "lg:left-[12%] lg:top-[8%] lg:w-60 lg:aspect-[4/5] lg:-rotate-1",
      "lg:left-[7%] lg:bottom-[16%] lg:w-48 lg:aspect-[3/4] lg:rotate-2",
      "lg:right-[15%] lg:top-[16%] lg:w-44 lg:aspect-[4/5] lg:-rotate-2",
      "lg:right-[8%] lg:bottom-[8%] lg:w-64 lg:aspect-[4/5] lg:rotate-1",
    ],
    // 3: YouTube
    [
      "lg:left-[16%] lg:top-[14%] lg:w-48 lg:aspect-[3/4] lg:rotate-1",
      "lg:left-[9%] lg:bottom-[10%] lg:w-64 lg:aspect-[4/5] lg:-rotate-2",
      "lg:right-[12%] lg:top-[10%] lg:w-64 lg:aspect-[4/5] lg:rotate-2",
      "lg:right-[15%] lg:bottom-[12%] lg:w-44 lg:aspect-[4/5] lg:-rotate-1",
    ],
  ];

  const noteColors = [
    "bg-[#FFFDF5]",
    "bg-[#FDF8E2]",
    "bg-[#F7F9F2]",
    "bg-[#FFF6EC]",
  ];

  const slotPositions = slotLayouts[activeIdx % slotLayouts.length];

  return (
    <section
      id="work"
      onKeyDown={handleKeyDown}
      className="relative flex flex-col items-center justify-center overflow-hidden border-t border-border bg-background py-14 sm:py-20 lg:min-h-screen lg:py-0"
    >
      {/* Centered vertical category list */}
      <div className="pointer-events-auto relative z-50 flex flex-col items-center space-y-2 text-center">
        <span className="mb-2 font-[family-name:var(--font-caveat)] text-2xl font-bold tracking-wide text-foreground sm:text-3xl">
          My Works
        </span>

        <div role="tablist" aria-label="Work Categories" className="space-y-1">
          {categories.map((cat, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={() => handleSelect(idx)}
                onClick={() => handleSelect(idx)}
                className={`block w-full cursor-pointer font-[family-name:var(--font-caveat)] text-3xl font-bold tracking-tight transition-colors duration-200 sm:text-5xl lg:text-6xl ${
                  isActive
                    ? "text-accent"
                    : "text-muted/50 hover:text-foreground"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Four asymmetric portrait cards around the centered list */}
      <div className="pointer-events-none relative z-10 mt-10 grid w-full max-w-6xl grid-cols-1 gap-4 px-4 sm:mt-12 sm:grid-cols-2 sm:px-6 lg:absolute lg:inset-0 lg:mt-0 lg:block lg:max-w-none lg:px-0">
        {slots.map((item, slotIdx) => (
          <a
            key={`${activeCategory.id}-${slotIdx}`}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            style={{
              animation: `${
                direction === "up" ? "castSlideUp" : "castSlideDown"
              } 0.45s cubic-bezier(0.22, 1, 0.36, 1) both`,
            }}
            className={`group pointer-events-auto relative flex flex-col overflow-visible rounded-[2px] border border-black/10 p-3 pb-4 shadow-[0_14px_28px_-10px_rgba(17,19,18,0.24),0_2px_6px_rgba(17,19,18,0.08)] transition-all duration-300 hover:z-40 hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_22px_38px_-10px_rgba(17,19,18,0.3)] lg:absolute ${noteColors[slotIdx]} ${slotPositions[slotIdx]}`}
          >
            {/* Realistic translucent masking tape at top */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-16 -translate-x-1/2 -rotate-2 border border-black/5 bg-[#EAE5D3]/85 shadow-sm"
            />

            <div className="flex flex-1 items-center justify-center overflow-hidden bg-white/80 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`${item.label} — ${activeCategory.title}`}
                onError={(e) => {
                  e.currentTarget.src = `/images/work-${activeCategory.id === "website-content" ? "website" : activeCategory.id}.jpg`;
                }}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 px-1">
              <span className="truncate font-[family-name:var(--font-caveat)] text-xl font-bold text-foreground transition-colors group-hover:text-accent">
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-xs text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              >
                ↗
              </span>
            </div>
          </a>
        ))}
      </div>

    </section>
  );
}
