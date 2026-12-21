import type { ReactNode } from "react";
import { Container } from "./Container";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-14 sm:py-20 md:py-28 border-t border-border first:border-t-0 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
