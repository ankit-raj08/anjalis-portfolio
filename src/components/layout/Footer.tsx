import { Container } from "./Container";
import { portfolioData } from "@/lib/data/portfolio";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-4xl text-center sm:text-left">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-handwritten text-2xl font-bold tracking-wide text-foreground sm:text-3xl">
                {portfolioData.name}
              </span>
              <p className="mt-1 text-sm text-muted">
                {portfolioData.role}
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-4 sm:justify-end sm:gap-7">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-handwritten text-xl font-semibold text-muted transition-all duration-200 hover:-rotate-2 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-muted">
              © 2026 {portfolioData.name}. All rights reserved.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
