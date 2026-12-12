import { stack } from "@/data/site";
import { Stagger, StaggerItem } from "./Reveal";
import Section from "./Section";

const Stack = () => {
  return (
    <Section
      id="stack"
      index="05"
      label="Stack"
      title="The tools I build with."
      lead="From the first line of code to a running server."
    >
      <Stagger className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((group) => (
          <StaggerItem key={group.title}>
            <h3 className="eyebrow border-b border-border pb-4 text-foreground">{group.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="text-[1.05rem] text-muted-foreground transition-colors hover:text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
};

export default Stack;
