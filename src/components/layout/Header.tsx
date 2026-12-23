"use client";

import type { MouseEvent } from "react";
import { Container } from "./Container";
import { portfolioData } from "@/lib/data/portfolio";

const navItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact" },
];

export function Header() {
  const scrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="hero-nav-entrance sticky top-4 z-40 pointer-events-none">
      <Container>
        <div className="pointer-events-auto mx-auto flex h-12 max-w-3xl items-center justify-between rounded-full border border-border/80 bg-surface/80 px-3.5 shadow-[0_8px_30px_rgb(17,19,18,0.06)] backdrop-blur-md transition-all sm:h-14 sm:px-5">
          <a
            href="#hero"
            onClick={scrollToTop}
            className="group flex shrink-0 items-center rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="font-handwritten text-xl font-bold tracking-wide text-foreground sm:text-2xl">
              {portfolioData.name}
            </span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-7">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="group relative inline-flex flex-col items-center font-handwritten text-base font-semibold text-muted transition-all duration-200 hover:-rotate-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-[1.35rem]"
              >
                <span>{item.label}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 10"
                  fill="none"
                  className="pointer-events-none -mt-1 h-2 w-full text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <path
                    d="M2 6.5C14 2.5 28 8.5 42 4C50 1.5 57 4.5 62 3.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="[stroke-dasharray:80] [stroke-dashoffset:80] transition-[stroke-dashoffset] duration-300 ease-out group-hover:[stroke-dashoffset:0]"
                  />
                </svg>
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-foreground/15 bg-background/70 px-3.5 py-1 font-handwritten text-lg font-semibold text-foreground transition-all duration-200 hover:-rotate-1 hover:border-accent hover:bg-accent hover:text-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Say hi</span>
            <span aria-hidden="true" className="text-sm">↗</span>
          </a>
        </div>
      </Container>
    </header>
  );
}
