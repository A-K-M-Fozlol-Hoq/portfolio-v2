import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionProps {
  /** Used by the navbar links, for example "ventures" for href="#ventures". */
  id: string;
  /** Section number shown beside the label, for example "01". */
  index: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Shared wrapper so every section has the same spacing and heading style. */
const Section = ({ id, index, label, title, lead, children, className }: SectionProps) => (
  <section id={id} className={cn("scroll-mt-20 py-20 md:py-28", className)}>
    <div className="container-page">
      <Reveal>
        <header className="mb-12 max-w-3xl md:mb-16">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-primary">{index}</span>
            <span aria-hidden className="h-px w-8 bg-border" />
            {label}
          </p>
          <h2 className="mt-5 text-balance font-display text-4xl leading-[1.05] tracking-[-0.01em] md:text-6xl">
            {title}
          </h2>
          {lead && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
          )}
        </header>
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
