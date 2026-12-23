"use client";

import { useEffect, useRef, useState } from "react";
import { Section } from "@/components/layout/Section";
import { portfolioData } from "@/lib/data/portfolio";

const noteTints = ["bg-[#FFFDF5]", "bg-[#FDF8E2]", "bg-[#F7F9F2]"];

export function ExperienceSection() {
  const { experiences } = portfolioData;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scales, setScales] = useState<number[]>(() =>
    experiences.map(() => 1)
  );

  useEffect(() => {
    let rafId = 0;

    const updateScales = () => {
      const nextScales = experiences.map((_, idx) => {
        const nextCard = cardRefs.current[idx + 1];
        const currentCard = cardRefs.current[idx];
        if (!nextCard || !currentCard) return 1;

        const currentRect = currentCard.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const overlapDistance = Math.max(0, currentRect.bottom - nextRect.top);
        const progress = Math.min(
          1,
          overlapDistance / Math.max(1, currentRect.height)
        );
        return Number((1 - progress * 0.05).toFixed(4));
      });

      setScales(nextScales);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScales);
    };

    updateScales();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [experiences]);

  return (
    <Section id="experience" className="overflow-x-clip">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 sm:mb-14">
          <h2 className="font-handwritten text-4xl font-bold tracking-wide text-foreground sm:text-5xl lg:text-6xl">
            THE JOURNEY:
          </h2>
        </div>

        {/* Two-Column Pinned Stacking Cards */}
        <div className="relative space-y-8 pb-0 sm:space-y-12 sm:pb-12">
          {experiences.map((exp, idx) => {
            const cardBg = noteTints[idx % noteTints.length];
            const scale = scales[idx] ?? 1;

            return (
              <div
                key={exp.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={
                  {
                    "--stack-offset": `${idx * 1.25}rem`,
                    transform: `scale(${scale})`,
                    transformOrigin: "center top",
                  } as React.CSSProperties
                }
                className={`sticky top-[calc(8.5rem+var(--stack-offset))] z-10 rounded-sm border border-border/80 sm:top-[calc(5.5rem+var(--stack-offset))] ${cardBg} p-6 shadow-[0_18px_42px_rgba(17,19,18,0.1)] transition-transform duration-150 ease-out sm:p-9`}
              >
                {/* Masking Tape */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-2 bg-[#e8e4d8]/90 shadow-xs backdrop-blur-[1px]"
                />

                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  {/* Left Column: Chapter Meta */}
                  <div className="flex flex-col justify-between border-b border-border/60 pb-4 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-accent">
                        {String(idx + 1).padStart(2, "0")} /{" "}
                        {exp.type ?? "Experience"}
                      </span>
                      <p className="mt-3 font-handwritten text-3xl font-bold text-foreground sm:text-4xl">
                        {exp.company}
                      </p>
                    </div>

                    <div className="mt-4 font-mono text-xs text-muted">
                      <span className="block uppercase tracking-widest text-foreground/80">
                        {exp.period}
                      </span>
                      {exp.location && (
                        <span className="mt-1 block">{exp.location}</span>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Role, Narrative & Deliverables */}
                  <div className="lg:col-span-8">
                    <h3 className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
                      {exp.role}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                      {exp.summary}
                    </p>

                    {exp.highlights.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border/70 pt-5">
                        {exp.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-border/80 bg-surface/90 px-4 py-2 text-sm font-medium text-foreground/90 sm:text-[15px]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
