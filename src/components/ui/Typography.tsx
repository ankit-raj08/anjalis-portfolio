import type { ReactNode } from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

interface HeadingProps {
  as?: HeadingLevel;
  children: ReactNode;
  className?: string;
}

const headingStyles: Record<HeadingLevel, string> = {
  h1: "font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-foreground",
  h2: "font-display text-2xl sm:text-3xl font-medium tracking-tight leading-[1.2] text-foreground",
  h3: "font-display text-xl sm:text-2xl font-medium tracking-tight leading-[1.3] text-foreground",
  h4: "font-display text-base sm:text-lg font-medium tracking-tight leading-[1.4] text-foreground",
};

export function Heading({
  as: Tag = "h2",
  children,
  className = "",
}: HeadingProps) {
  return <Tag className={`${headingStyles[Tag]} ${className}`}>{children}</Tag>;
}

type TextVariant = "lead" | "body" | "muted" | "eyebrow";

interface TextProps {
  as?: "p" | "span" | "div";
  variant?: TextVariant;
  children: ReactNode;
  className?: string;
}

const textStyles: Record<TextVariant, string> = {
  lead: "text-lg sm:text-xl leading-relaxed text-muted",
  body: "text-base leading-relaxed text-foreground",
  muted: "text-sm leading-relaxed text-muted",
  eyebrow:
    "font-mono text-xs uppercase tracking-[0.18em] text-muted",
};

export function Text({
  as: Tag = "p",
  variant = "body",
  children,
  className = "",
}: TextProps) {
  return <Tag className={`${textStyles[variant]} ${className}`}>{children}</Tag>;
}
