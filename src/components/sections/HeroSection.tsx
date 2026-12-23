"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Text } from "@/components/ui/Typography";
import { portfolioData } from "@/lib/data/portfolio";

export function HeroSection() {
  const [arcRy, setArcRy] = useState(1);
  const [movedUp, setMovedUp] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      const id = requestAnimationFrame(() => {
        setReducedMotion(true);
        setArcRy(175);
        setMovedUp(true);
      });
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    const startDelay = 2000; // Stage 2 starts after center writing + brief pause
    const duration = 1400;

    const timer = window.setTimeout(() => {
      setMovedUp(true);
      const startTime = performance.now();

      const animateBend = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        // Cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        setArcRy(1 + eased * 174);
        if (t < 1) {
          rafId = requestAnimationFrame(animateBend);
        }
      };

      rafId = requestAnimationFrame(animateBend);
    }, startDelay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center gap-6 overflow-hidden pb-24 pt-10 sm:min-h-[92vh] sm:justify-between sm:gap-0 sm:pb-16 sm:pt-8">
      {/* The "Palimpsest" — layered rough-draft chalk & graphite background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          animation: reducedMotion ? "none" : "heroFadeIn 0.25s ease-out 1.7s both",
          maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          {/* Chalk / graphite grain filter for tactile rough-draft strokes */}
          <filter id="palimpsest-chalk" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.4"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Soft radial mask: keeps center portrait & headline clean, edges expressive */}
          <radialGradient id="palimpsest-fade-grad" cx="50%" cy="48%" r="58%">
            <stop offset="0%" stopColor="white" stopOpacity="0.18" />
            <stop offset="42%" stopColor="white" stopOpacity="0.38" />
            <stop offset="78%" stopColor="white" stopOpacity="0.88" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>
          <mask id="palimpsest-center-fade">
            <rect width="1440" height="900" fill="url(#palimpsest-fade-grad)" />
          </mask>
        </defs>

        <g mask="url(#palimpsest-center-fade)" filter="url(#palimpsest-chalk)">
          {/* Layer 1: Sweeping palimpsest under-strokes & diagonal rhythm */}
          <path
            pathLength={1}
            style={{ "--scribble-delay": "1.8s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M-40 680 C 260 540, 520 760, 860 440 C 1120 195, 1310 260, 1490 120"
            stroke="#B6BBB0"
            strokeOpacity="0.55"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            pathLength={1}
            style={{ "--scribble-delay": "1.9s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M-30 220 C 280 340, 540 110, 880 320 C 1140 480, 1290 420, 1480 560"
            stroke="#C5C9BF"
            strokeOpacity="0.5"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            pathLength={1}
            style={{ "--scribble-delay": "1.95s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M60 860 Q 420 620 780 790 T 1410 640"
            stroke="#B6BBB0"
            strokeOpacity="0.4"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Layer 2: Loose chalk cross-hatching & margin bracket (left) */}
          <path
            pathLength={1}
            style={{ "--scribble-delay": "2.0s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M45 160 L155 120 M55 182 L170 138 M42 204 L145 164"
            stroke="#A5ABA0"
            strokeOpacity="0.45"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* Writer's margin bracket (left) */}
          <path
            pathLength={1}
            style={{ "--scribble-delay": "2.15s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M115 535 C 95 535, 95 565, 82 580 C 95 595, 95 625, 115 625"
            stroke="#5A615B"
            strokeOpacity="0.4"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Layer 3: Loose chalk cross-hatching & sweeping loop (right) */}
          <path
            pathLength={1}
            style={{ "--scribble-delay": "2.02s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M1195 125 L1325 90 M1210 147 L1345 109"
            stroke="#A5ABA0"
            strokeOpacity="0.45"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            pathLength={1}
            style={{ "--scribble-delay": "2.12s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M1140 410 C 1205 370, 1280 430, 1240 470 C 1205 500, 1160 455, 1200 425 C 1235 398, 1300 412, 1345 442"
            stroke="#9CA29A"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Layer 4: Minimal red-chalk editorial accents (#FF3B0A) */}
          <path
            pathLength={1}
            style={{ "--scribble-delay": "2.25s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M1085 210 L1105 188 L1125 210"
            stroke="#FF3B0A"
            strokeOpacity="0.3"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            pathLength={1}
            style={{ "--scribble-delay": "2.3s" } as React.CSSProperties}
            className="hero-scribble-path"
            d="M1070 740 L1086 758 L1118 718"
            stroke="#5A615B"
            strokeOpacity="0.38"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Layer 5: Minimal handwritten margin notes */}
          <text
            x="120"
            y="102"
            fill="#5A615B"
            fillOpacity="0.3"
            fontSize="23"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(-5 120 102)"
          >
            draft 02
          </text>
          <text
            x="126"
            y="590"
            fill="#5A615B"
            fillOpacity="0.3"
            fontSize="22"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(3 126 590)"
          >
            keep this
          </text>
          <text
            x="1165"
            y="375"
            fill="#5A615B"
            fillOpacity="0.3"
            fontSize="22"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(-5 1165 375)"
          >
            rough idea
          </text>
        </g>
      </svg>

      {/* Middle (moved up): Bigger centered avatar with "Hey, it's Anjali." curved around it */}
      <div className="relative z-10 mx-auto w-full max-w-md px-4 mix-blend-multiply sm:max-w-lg lg:max-w-xl">
        {/* Large, stretched hand-drawn text: writes in center, then rises & bends onto the avatar's upper contour */}
        <svg
          aria-label="Hey, it's Anjali."
          viewBox="0 0 500 250"
          style={{
            transform: movedUp ? "translateY(0)" : "translateY(120px)",
            transition: reducedMotion
              ? "none"
              : "transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
            animation: reducedMotion
              ? "none"
              : "heroWriteIn 1.2s ease-out 0.4s both",
          }}
          className="pointer-events-none absolute left-0 right-0 top-6 z-20 w-full overflow-visible sm:top-8"
        >
          <defs>
            <path
              id="avatar-arc"
              d={`M 20,210 A 230,${arcRy.toFixed(1)} 0 0,1 480,210`}
              fill="none"
            />
          </defs>
          <text
            className="fill-foreground font-[family-name:var(--font-caveat)] text-[56px] font-bold tracking-[0.04em] sm:text-[64px]"
            textAnchor="middle"
          >
            <textPath href="#avatar-arc" startOffset="50%">
              Hey, it&apos;s <tspan className="fill-accent">Anjali.</tspan>
            </textPath>
          </text>
        </svg>

        <div
          style={{
            animation: reducedMotion
              ? "none"
              : "heroAvatarDraw 1.5s cubic-bezier(0.22, 1, 0.36, 1) 2.35s both",
          }}
          className="relative mt-10 aspect-[4/5] w-full mix-blend-multiply sm:mt-12"
        >
          <Image
            src="/images/hero-anjali-illustration.jpg"
            alt={`${portfolioData.name} — ${portfolioData.role}`}
            fill
            priority
            sizes="(max-width: 768px) 90vw, 576px"
            className="object-contain"
          />
        </div>
      </div>

      {/* Bottom: Larger, bolder minimal tagline + 3 roles */}
      <Container className="relative z-10 mt-2 text-center">
        <div
          style={{
            animation: reducedMotion
              ? "none"
              : "heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 3.6s both",
          }}
          className="mx-auto max-w-3xl space-y-3"
        >
          <p className="font-[family-name:var(--font-jakarta)] text-xl font-extrabold tracking-tight leading-tight text-foreground sm:text-3xl md:text-4xl">
            Crafting SEO-driven web copy, brand stories, and social campaigns.
          </p>
          <Text
            variant="eyebrow"
            className="text-xs font-medium tracking-[0.16em] sm:text-sm"
          >
            {portfolioData.role}
          </Text>
        </div>
      </Container>
    </section>
  );
}
