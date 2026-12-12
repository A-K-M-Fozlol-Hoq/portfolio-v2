import { experience } from "@/data/site";
import { Reveal } from "./Reveal";
import Section from "./Section";

const Experience = () => {
  return (
    <Section
      id="experience"
      index="04"
      label="Experience"
      title="From intern to CEO."
      className="border-y border-border bg-card/40"
    >
      <ol className="border-t border-border">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="border-b border-border">
            <Reveal className="grid gap-4 py-9 md:grid-cols-12 md:gap-8 md:py-11">
              {/* Left column: when and where */}
              <div className="md:col-span-4">
                <p className="eyebrow flex items-center gap-2.5">
                  {job.current && (
                    <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                  )}
                  {job.period}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {job.type} · {job.location}
                </p>
              </div>

              {/* Right column: what I did */}
              <div className="md:col-span-8">
                <h3 className="font-display text-3xl leading-tight md:text-4xl">{job.role}</h3>
                <p className="mt-1 text-base font-medium text-primary">{job.company}</p>

                {job.summary && (
                  <p className="mt-4 leading-relaxed text-muted-foreground">{job.summary}</p>
                )}

                <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-muted-foreground/60" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
