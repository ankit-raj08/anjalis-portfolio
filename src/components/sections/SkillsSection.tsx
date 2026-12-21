"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Section } from "@/components/layout/Section";

interface SkillNode {
  title: string;
  detail: string;
  desktopPos: string;
  tilt: string;
  delayMs: number;
  icon: ReactNode;
}

const skillNodes: SkillNode[] = [
  {
    title: "Content Writing",
    detail: "Blogs · Editorial · Long-form",
    desktopPos: "md:left-[3%] md:top-[6%]",
    tilt: "-rotate-2",
    delayMs: 120,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0">
        <path
          d="M6 26L10 25L24 11C25 10 25 8.5 24 7.5C23 6.5 21.5 6.5 20.5 7.5L6.5 21.5L6 26Z"
          fill="#5A615B"
          fillOpacity="0.16"
          stroke="#111312"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M18 10L22 14" stroke="#111312" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "SEO Strategy",
    detail: "Keywords · On-page · Audits",
    desktopPos: "md:right-[3%] md:top-[7%]",
    tilt: "rotate-2",
    delayMs: 200,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0">
        <path
          d="M5 24L12 17L17 20L26 9M26 9H20.5M26 9V14.5"
          stroke="#111312"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="17" r="2" fill="#5A615B" />
        <circle cx="17" cy="20" r="2" fill="#5A615B" />
      </svg>
    ),
  },
  {
    title: "Brand Copy",
    detail: "Headlines · Tone · Messaging",
    desktopPos: "md:left-[1%] md:top-[42%]",
    tilt: "rotate-1",
    delayMs: 280,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0">
        <path
          d="M6 14V18C6 19 7 20 8 20H11L21 24V8L11 12H8C7 12 6 13 6 14Z"
          fill="#5A615B"
          fillOpacity="0.16"
          stroke="#111312"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M24 12L27 10M25 16H28.5M24 20L27 22"
          stroke="#5A615B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Social Media",
    detail: "Hooks · Campaigns · Calendars",
    desktopPos: "md:right-[1%] md:top-[43%]",
    tilt: "-rotate-1",
    delayMs: 360,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0">
        <rect
          x="9"
          y="5"
          width="14"
          height="22"
          rx="3"
          stroke="#111312"
          strokeWidth="1.6"
        />
        <path
          d="M14 13L19.5 16L14 19V13Z"
          fill="#5A615B"
          fillOpacity="0.28"
          stroke="#111312"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Research",
    detail: "Audience · Trends · Insights",
    desktopPos: "md:left-[5%] md:bottom-[6%]",
    tilt: "-rotate-2",
    delayMs: 440,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0">
        <circle
          cx="14"
          cy="14"
          r="7"
          fill="#5A615B"
          fillOpacity="0.12"
          stroke="#111312"
          strokeWidth="1.6"
        />
        <path
          d="M19.5 19.5L26 26"
          stroke="#111312"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "CMS & Publishing",
    detail: "Formatting · Workflows · QA",
    desktopPos: "md:right-[4%] md:bottom-[6%]",
    tilt: "rotate-2",
    delayMs: 520,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0">
        <path
          d="M16 6L26 11L16 16L6 11L16 6Z"
          fill="#5A615B"
          fillOpacity="0.25"
          stroke="#111312"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M6 16L16 21L26 16M6 21L16 26L26 21"
          stroke="#111312"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="skills" className="overflow-hidden">
      <div
        ref={sectionRef}
        className="relative mx-auto max-w-6xl rounded-3xl border border-border/60 bg-background/60 px-6 py-14 md:h-[640px] lg:h-[680px] md:px-12 md:py-0"
        style={{
          backgroundImage: "radial-gradient(#D6D9D2 1.3px, transparent 1.3px)",
          backgroundSize: "22px 22px",
        }}
      >
        {/* Expressive hand-drawn curved arrows (desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1100 660"
          fill="none"
          className={`pointer-events-none absolute inset-0 hidden h-full w-full text-muted/70 transition-opacity duration-700 md:block ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          preserveAspectRatio="none"
        >
          {/* Center to Top-Left */}
          <path
            d="M 460 275 C 420 185, 365 135, 315 115 M 315 115 L 330 109 M 315 115 L 324 128"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center to Top-Right */}
          <path
            d="M 640 275 C 680 185, 735 140, 785 120 M 785 120 L 770 114 M 785 120 L 776 133"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center to Mid-Left */}
          <path
            d="M 425 330 C 375 318, 340 336, 295 328 M 295 328 L 308 320 M 295 328 L 307 337"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center to Mid-Right */}
          <path
            d="M 675 330 C 725 318, 760 336, 805 328 M 805 328 L 792 320 M 805 328 L 793 337"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center to Bottom-Left */}
          <path
            d="M 460 385 C 420 475, 380 520, 335 540 M 335 540 L 346 527 M 335 540 L 350 545"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center to Bottom-Right */}
          <path
            d="M 640 385 C 680 475, 720 520, 765 540 M 765 540 L 754 527 M 765 540 L 750 545"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Center Hub: Hand-drawn Studio Stamp */}
        <div
          className={`relative z-10 mb-10 flex justify-center transition-all duration-700 ease-out md:absolute md:left-1/2 md:top-1/2 md:mb-0 md:-translate-x-1/2 md:-translate-y-1/2 ${
            isVisible ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          <div className="relative px-8 py-6 text-center sm:px-12 sm:py-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 260 130"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <path
                d="M130 8 C202 8, 248 30, 248 65 C248 100, 202 122, 130 122 C58 122, 12 100, 12 65 C12 30, 58 8, 130 8 Z"
                fill="#FFFFFF"
                stroke="#111312"
                strokeWidth="2.2"
              />
              <path
                d="M132 13 C198 13, 242 33, 242 65 C242 97, 198 117, 132 117"
                stroke="#5A615B"
                strokeWidth="1.2"
                strokeDasharray="14 8"
              />
            </svg>
            <h2 className="relative font-handwritten text-4xl font-bold tracking-wide text-foreground sm:text-5xl">
              My Skills
            </h2>
          </div>
        </div>

        {/* Staggered Sketchbook Skill Notes */}
        <div className="grid gap-5 sm:grid-cols-2 md:block">
          {skillNodes.map((skill) => (
            <div
              key={skill.title}
              style={{ transitionDelay: `${skill.delayMs}ms` }}
              className={`group relative z-10 rounded-xl border border-foreground/20 bg-surface px-5 py-4 shadow-[4px_4px_0px_#D6D9D2] transition-all duration-500 ease-out hover:rotate-0 hover:scale-[1.03] hover:border-foreground/50 hover:shadow-[6px_6px_0px_#5A615B] md:absolute md:w-[270px] ${
                skill.desktopPos
              } ${skill.tilt} ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              {/* Tiny masking tape */}
              <div
                aria-hidden="true"
                className="absolute -top-2 left-1/2 h-3.5 w-11 -translate-x-1/2 -rotate-1 bg-muted/25"
              />
              <div className="flex items-center gap-3.5">
                {skill.icon}
                <div>
                  <h3 className="font-handwritten text-2xl font-bold leading-none text-foreground sm:text-[1.7rem]">
                    {skill.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs tracking-wide text-muted">
                    {skill.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
