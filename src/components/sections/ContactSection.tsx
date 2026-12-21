"use client";

import { useState } from "react";
import { Section } from "@/components/layout/Section";
import { portfolioData } from "@/lib/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: no-op if clipboard is unavailable
    }
  };

  return (
    <Section id="contact" className="overflow-hidden">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-handwritten text-4xl font-bold tracking-wide text-foreground sm:text-5xl lg:text-6xl">
            CONNECT WITH ME:
          </h2>
          <span className="font-handwritten text-lg text-muted sm:text-2xl">
            let&apos;s start a conversation ↗
          </span>
        </div>

        {/* Tactile Editorial Postcard */}
        <div className="relative mx-auto max-w-3xl pt-4">
          {/* Grid paper backing */}
          <div
            aria-hidden="true"
            className="absolute inset-x-3 top-1 bottom-0 -rotate-1 rounded-sm border border-border/70 bg-[#ebeae2]/80"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(17,19,18,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,18,0.045) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <div className="relative z-10 rotate-[0.5deg] rounded-sm border border-border/80 bg-[#FFFDF5] p-5 shadow-[0_18px_42px_rgba(17,19,18,0.09)] transition-transform duration-300 hover:rotate-0 sm:p-10">
            {/* Masking Tape */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 rotate-2 bg-[#e8e4d8]/90 shadow-xs backdrop-blur-[1px]"
            />

            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  Open for collaborations
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Let&apos;s turn ideas into stories people remember.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Available for content strategy, brand copywriting, and creative
                  marketing collaborations.
                </p>
              </div>

              <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-foreground bg-foreground px-6 py-3 font-handwritten text-xl font-bold text-surface transition-all duration-200 hover:-rotate-1 hover:border-accent hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:w-auto"
                >
                  <span>Say hello</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex w-full max-w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted transition-all duration-200 hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-5 md:w-auto"
                >
                  <span className="truncate">{copied ? "Copied to clipboard!" : portfolioData.email}</span>
                </button>
              </div>
            </div>

            {/* Social Chips */}
            {portfolioData.socials.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border/70 pt-6">
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  Find me on:
                </span>
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface px-4 py-1.5 font-handwritten text-lg font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:-rotate-1 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true" className="text-xs">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
