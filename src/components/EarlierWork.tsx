import { ArrowUpRight } from "lucide-react";
import { earlierWork } from "@/data/site";
import { Stagger, StaggerItem } from "./Reveal";
import Section from "./Section";

const EarlierWork = () => {
  return (
    <Section
      id="work"
      index="03"
      label="Earlier work"
      title="Products I helped build before founding my own."
      lead="As a software engineer at Tweetsy, later Topslice, from 2022 to 2025."
    >
      <Stagger className="border-t border-border">
        {earlierWork.map((product) => (
          <StaggerItem key={product.name}>
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-3 border-b border-border py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9"
            >
              <h3 className="font-display text-3xl leading-none transition-colors duration-300 group-hover:text-primary md:col-span-3 md:text-4xl">
                {product.name}
              </h3>
              <p className="leading-relaxed text-muted-foreground md:col-span-6">
                {product.description}
              </p>
              <p className="flex items-center gap-3 text-sm md:col-span-3 md:justify-end">
                {product.discontinued && (
                  <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                    Discontinued
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors group-hover:text-foreground">
                  {product.domain}
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </p>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
};

export default EarlierWork;
