"use client";

import { useEffect, useRef, useState } from "react";
import { Section } from "@/components/layout/Section";
import { portfolioData } from "@/lib/data/portfolio";

const categories = portfolioData.workCategories;

export function ProjectsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [openMobileIdx, setOpenMobileIdx] = useState<number | null>(0);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-category-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const el of categoryRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToCategory = (idx: number) => {
    setActiveIdx(idx);
    categoryRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <Section id="work" className="overflow-x-clip bg-background">
      <div className="w-full">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sticky Heading + Category Index */}
          <div className="lg:col-span-3 lg:sticky lg:top-24 lg:self-start">
            <div className="mb-4 lg:mb-8">
              <h2 className="whitespace-nowrap font-handwritten text-4xl font-bold tracking-wide text-foreground sm:text-5xl">
                MY WORKS:
              </h2>
            </div>

            <nav
              aria-label="Work Categories"
              className="hidden lg:flex lg:flex-col lg:space-y-2"
            >
              {categories.map((cat, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => scrollToCategory(idx)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex shrink-0 cursor-pointer items-baseline justify-between rounded-full border px-3.5 py-1.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:w-full lg:rounded-none lg:border-0 lg:px-0 lg:py-1.5 ${
                      isActive
                        ? "border-accent/40 bg-accent/10 lg:bg-transparent"
                        : "border-border/70 bg-surface/60 lg:bg-transparent"
                    }`}
                  >
                    <span
                      className={`font-handwritten text-xl font-bold tracking-tight transition-colors sm:text-2xl lg:text-3xl ${
                        isActive
                          ? "text-accent"
                          : "text-muted/80 group-hover:text-foreground lg:text-muted/60"
                      }`}
                    >
                      {cat.title}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Sequential Category Chapters */}
          <div className="space-y-4 lg:col-span-9 lg:-mr-12 lg:space-y-24 xl:-mr-24">
            {categories.map((cat, catIdx) => {
              const isMobileOpen = openMobileIdx === catIdx;
              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    categoryRefs.current[catIdx] = el;
                  }}
                  data-category-idx={catIdx}
                  className="scroll-mt-24"
                >
                  {/* Mobile Accordion Toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      if (isMobileOpen) {
                        setOpenMobileIdx(null);
                      } else {
                        setOpenMobileIdx(catIdx);
                        requestAnimationFrame(() => {
                          categoryRefs.current[catIdx]?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        });
                      }
                    }}
                    aria-expanded={isMobileOpen}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-border/80 bg-surface/80 px-4 py-3 text-left transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
                  >
                    <span
                      className={`font-handwritten text-2xl font-bold tracking-tight ${
                        isMobileOpen ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {cat.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-lg text-muted"
                    >
                      {isMobileOpen ? "−" : "+"}
                    </span>
                  </button>

                  {/* Category Cards */}
                  <div
                    className={`${
                      isMobileOpen ? "mt-4 grid" : "hidden"
                    } gap-5 sm:grid-cols-2 lg:mt-0 lg:grid`}
                  >
                  {cat.items.map((item, idx) => {
                    const isFeatured = idx === 0 && cat.items.length % 2 !== 0;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`group relative flex flex-col overflow-hidden rounded-sm border border-border/80 bg-[#FFFDF5] p-4 shadow-[0_12px_30px_-12px_rgba(17,19,18,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-[0_20px_40px_-12px_rgba(17,19,18,0.18)] ${
                          isFeatured ? "sm:col-span-2" : ""
                        }`}
                      >
                        <div
                          className={`relative overflow-hidden rounded-[2px] border border-border/60 bg-[#F5F2EA] p-1.5 ${
                            isFeatured ? "aspect-[16/9]" : "aspect-[4/3]"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={`${item.label} — ${cat.title}`}
                            onError={(e) => {
                              e.currentTarget.src = `/images/work-${
                                cat.id === "website-content" ? "website" : cat.id
                              }.jpg`;
                            }}
                            className="h-full w-full rounded-[1px] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="mt-4 border-t border-border/40 pt-3">
                          <div className="min-w-0">
                            <h3 className="font-sans text-lg font-semibold tracking-normal text-foreground transition-colors group-hover:text-accent sm:text-xl">
                              {item.label}
                            </h3>
                            {item.subtitle && (
                              <p className="mt-1 text-sm leading-relaxed text-muted">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
