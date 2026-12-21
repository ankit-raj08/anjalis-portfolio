import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Text } from "@/components/ui/Typography";
import { portfolioData } from "@/lib/data/portfolio";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[82vh] flex-col items-center justify-between overflow-hidden border-b border-border bg-background pb-10 pt-6 sm:min-h-[92vh] sm:pb-16 sm:pt-8">
      {/* Full-canvas messy pencil-scribble background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        {/* Messy pencil loops & squiggles (top-left) */}
        <path
          d="M45 90 C80 40, 120 130, 165 75 C200 35, 235 120, 280 80 C310 55, 340 105, 375 75"
          stroke="#B8BCB2"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M55 110 C95 85, 130 145, 180 100 C215 70, 250 135, 295 95"
          stroke="#C8CCC2"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Pencil cross-hatching (left edge) */}
        <path
          d="M35 280 L110 245 M45 298 L125 260 M50 318 L115 285 M40 260 L95 315 M65 248 L120 305"
          stroke="#C5C9BF"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Hand-drawn pen nib + messy underline (upper-left) */}
        <path
          d="M170 195 L200 250 L170 295 L140 250 Z"
          stroke="#9CA29A"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line
          x1="170"
          y1="195"
          x2="170"
          y2="245"
          stroke="#9CA29A"
          strokeWidth="1.6"
        />
        <path
          d="M120 315 Q170 305 225 318 Q165 325 130 322"
          stroke="#B8BCB2"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Messy spiral & arrow (mid-left) */}
        <path
          d="M130 470 C165 445, 200 485, 175 515 C145 540, 105 510, 120 475 C135 440, 195 435, 215 475"
          stroke="#B2B7AD"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M235 465 Q300 430 355 460"
          stroke="#B8BCB2"
          strokeWidth="1.4"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />

        {/* Big editorial quote + speech bubble (bottom-left) */}
        <text
          x="70"
          y="720"
          fill="#C8CCC2"
          fontSize="110"
          fontWeight="700"
          fontFamily="serif"
        >
          “
        </text>
        <path
          d="M165 650 H275 A14 14 0 0 1 289 664 V725 A14 14 0 0 1 275 739 H215 L188 770 V739 H165 A14 14 0 0 1 151 725 V664 A14 14 0 0 1 165 650 Z"
          stroke="#B2B7AD"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M175 685 H260 M175 705 H235"
          stroke="#C5C9BF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Messy zig-zag pencil scribble (bottom-left) */}
        <path
          d="M45 820 L75 795 L95 830 L125 795 L145 830 L175 800 L195 825"
          stroke="#B8BCB2"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top-right wireframe editorial card + messy scribbles */}
        <rect
          x="1080"
          y="85"
          width="250"
          height="145"
          rx="14"
          stroke="#B8BCB2"
          strokeWidth="1.5"
        />
        <circle cx="1108" cy="112" r="4" fill="#B8BCB2" />
        <circle cx="1124" cy="112" r="4" fill="#B8BCB2" />
        <circle cx="1140" cy="112" r="4" fill="#B8BCB2" />
        <path
          d="M1105 148 H1295 M1105 172 H1250 M1105 196 H1210"
          stroke="#C5C9BF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Sparkle */}
        <path
          d="M1235 45 L1242 62 L1260 68 L1242 74 L1235 92 L1228 74 L1210 68 L1228 62 Z"
          stroke="#9CA29A"
          strokeWidth="1.4"
        />

        {/* Right-side scribbled #, @, and paper plane */}
        <text
          x="1120"
          y="355"
          fill="#C2C6BC"
          fontSize="54"
          fontWeight="600"
          fontFamily="monospace"
        >
          #
        </text>
        <text
          x="1275"
          y="420"
          fill="#C2C6BC"
          fontSize="44"
          fontWeight="600"
          fontFamily="monospace"
        >
          @
        </text>
        <path
          d="M1085 470 L1185 435 L1135 535 L1120 495 Z"
          stroke="#9CA29A"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M995 515 Q1040 495 1075 480"
          stroke="#B8BCB2"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />

        {/* Right-bottom engagement sparkline & messy loops */}
        <path
          d="M1110 685 L1165 645 L1215 670 L1275 605 L1340 630"
          stroke="#9CA29A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="1275" cy="605" r="5" fill="#FF3B0A" fillOpacity="0.75" />
        <path
          d="M1090 780 C1130 745, 1170 810, 1215 770 C1255 735, 1295 805, 1345 770"
          stroke="#B8BCB2"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M1150 825 L1310 815 M1165 838 L1290 830"
          stroke="#C5C9BF"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>

      {/* Middle (moved up): Bigger centered avatar with "Hey, it's Anjali." curved around it */}
      <div className="relative z-10 mx-auto w-full max-w-md px-4 sm:max-w-lg lg:max-w-xl">
        {/* Large, stretched hand-drawn text hugging the avatar's upper contour */}
        <svg
          aria-label="Hey, it's Anjali."
          viewBox="0 0 500 220"
          className="pointer-events-none absolute left-0 right-0 top-8 z-20 w-full overflow-visible sm:top-10"
        >
          <defs>
            <path
              id="avatar-arc"
              d="M 20,210 A 230,175 0 0,1 480,210"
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

        <div className="relative aspect-[4/5] w-full">
          <Image
            src="/images/hero-anjali-illustration.jpg"
            alt={`${portfolioData.name} — ${portfolioData.role}`}
            fill
            priority
            sizes="(max-width: 768px) 90vw, 576px"
            className="object-contain mix-blend-multiply"
          />
        </div>
      </div>

      {/* Bottom: Larger, bolder minimal tagline + 3 roles */}
      <Container className="relative z-10 mt-2 text-center">
        <div className="mx-auto max-w-3xl space-y-3">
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
