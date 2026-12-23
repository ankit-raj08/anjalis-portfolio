"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Container } from "./Container";
import { portfolioData } from "@/lib/data/portfolio";

const navItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "work" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const scrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header ref={headerRef} className="hero-nav-entrance sticky top-4 z-40 pointer-events-none">
      <Container>
        <div className="relative mx-auto max-w-3xl">
          <div className="pointer-events-auto flex h-12 items-center justify-between rounded-full border border-border/80 bg-surface/80 px-3.5 shadow-[0_8px_30px_rgb(17,19,18,0.06)] backdrop-blur-md transition-all sm:h-14 sm:px-5">
          <a
            href="#hero"
            onClick={scrollToTop}
            className="group flex shrink-0 items-center rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="font-handwritten text-xl font-bold tracking-wide text-foreground sm:text-2xl">
              {portfolioData.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-5 sm:flex md:gap-7">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="group relative inline-flex shrink-0 flex-col items-center whitespace-nowrap font-handwritten text-base font-semibold text-muted transition-all duration-200 hover:-rotate-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-xl md:text-[1.35rem]"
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

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-accent bg-accent px-3 py-1 font-handwritten text-base font-semibold text-surface transition-all duration-200 hover:-rotate-1 sm:border-foreground/15 sm:bg-background/70 sm:px-3.5 sm:text-lg sm:text-foreground sm:hover:border-accent sm:hover:bg-accent sm:hover:text-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Say hi</span>
              <span aria-hidden="true" className="text-sm">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-background/70 transition-all duration-300 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:hidden ${
                menuOpen
                  ? "border-accent/40 text-accent"
                  : "border-border/80 text-foreground hover:border-accent hover:text-accent"
              }`}
            >
              {/* Hand-drawn ink ring that sketches around the button when open */}
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                fill="none"
                className="pointer-events-none absolute -inset-0.5 h-9 w-9 text-accent"
              >
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className={`[stroke-dasharray:105] transition-[stroke-dashoffset] duration-300 ease-out ${
                    menuOpen ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:105]"
                  }`}
                />
              </svg>

              <span
                className={`relative flex h-3.5 w-4 flex-col items-center justify-center transition-transform duration-300 ease-out ${
                  menuOpen ? "rotate-90" : "rotate-0"
                }`}
                aria-hidden="true"
              >
                <span
                  className={`absolute h-[1.75px] rounded-full bg-current transition-all duration-200 ease-out ${
                    menuOpen ? "w-4 rotate-45" : "w-3 -translate-y-1.5 self-start"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-200 ease-out ${
                    menuOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] rounded-full bg-current transition-all duration-200 ease-out ${
                    menuOpen ? "w-4 -rotate-45" : "w-2.5 translate-y-1.5 self-end"
                  }`}
                />
              </span>
            </button>
          </div>
          </div>

          <nav
            id="mobile-nav-menu"
            aria-label="Mobile"
            aria-hidden={!menuOpen}
            className={`absolute left-0 right-0 top-full mt-2 flex origin-top flex-col gap-1 rounded-2xl border border-border/80 bg-surface/95 p-2 shadow-[0_12px_32px_rgb(17,19,18,0.1)] backdrop-blur-md transition-all duration-300 ease-out sm:hidden ${
              menuOpen
                ? "pointer-events-auto translate-y-0 rotate-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 -rotate-1 scale-[0.97] opacity-0"
            }`}
          >
            {navItems.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                tabIndex={menuOpen ? 0 : -1}
                onClick={(e) => scrollToSection(e, item.id)}
                style={{
                  transitionDelay: menuOpen ? `${idx * 45}ms` : "0ms",
                }}
                className={`rounded-xl px-4 py-2 font-handwritten text-xl font-semibold text-foreground transition-all duration-200 hover:bg-background/80 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  menuOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-2 opacity-0"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  );
}
