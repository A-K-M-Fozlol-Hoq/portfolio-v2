import { ArrowUpRight } from "lucide-react";
import { ventures } from "@/data/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import Section from "./Section";
import VenturePreview from "./VenturePreview";

const Ventures = () => {
  return (
    <Section
      id="ventures"
      index="01"
      label="Ventures"
      title="Three products."
      lead="An AI study planner, testimonial software, and DM automation for Instagram and Facebook."
    >
      <div className="space-y-6 md:space-y-8">
        {ventures.map((venture, i) => (
          <Reveal key={venture.id}>
            <article
              className={cn(
                `tint-${venture.id}`,
                "group relative overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-500 hover:border-[hsl(var(--tint)/0.45)]",
              )}
            >
              {/* Soft wash of the company colour in one corner */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(65% 90% at ${i % 2 === 0 ? "100%" : "0%"} 0%, hsl(var(--tint) / 0.13), transparent 70%)`,
                }}
              />

              <div className="relative grid items-center gap-10 p-7 md:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
                {/* Text. On every second card it moves to the right on large screens. */}
                <div className={cn(i % 2 === 1 && "lg:order-2")}>
                  <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-[hsl(var(--tint))]">0{i + 1}</span>
                    <span aria-hidden className="h-px w-6 bg-border" />
                    <span>{venture.role}</span>
                    <span aria-hidden className="hidden sm:inline">·</span>
                    <span className="w-full sm:w-auto">Since {venture.since}</span>
                  </p>

                  <h3 className="mt-5 font-display text-5xl leading-none tracking-[-0.01em] md:text-6xl">
                    {venture.name}
                  </h3>

                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                    {venture.summary}
                  </p>

                  <p className="mt-6 border-l-2 border-[hsl(var(--tint))] pl-4 text-[0.95rem] leading-relaxed">
                    {venture.myRole}
                  </p>

                  <ul className="mt-7 grid gap-x-6 gap-y-2.5 text-sm text-muted-foreground sm:grid-cols-2">
                    {venture.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span
                          aria-hidden
                          className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[hsl(var(--tint))]"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link mt-9 inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                  >
                    Visit {venture.domain}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    />
                  </a>
                </div>

                {/* Product sketch */}
                <div className="transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
                  <VenturePreview id={venture.id} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Ventures;
