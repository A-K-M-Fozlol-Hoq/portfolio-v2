import { profile } from "@/data/site";
import { Reveal } from "./Reveal";
import Section from "./Section";

const details = [
  { label: "Based in", value: profile.location },
  { label: "Education", value: "B.Sc. in Computer Science, Stamford University" },
  { label: "Focus", value: "AI-powered SaaS products" },
  { label: "Core stack", value: "TypeScript, React, Node.js, Express, MongoDB, Python" },
];

const About = () => {
  return (
    <Section
      id="about"
      index="02"
      label="About"
      title="An engineer first, a founder by choice."
      className="border-y border-border bg-card/40"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7 md:text-xl md:leading-relaxed">
          <p>
            Assalamualaikum. I'm <span className="text-foreground">{profile.name}</span>, a
            full-stack software engineer and founder from Bangladesh, with a B.Sc. in Computer
            Science from Stamford University.
          </p>
          <p>
            I build products that solve real problems. Before starting my own companies, I helped
            modernize real-estate workflows at <span className="text-foreground">Omnihouse UK</span>.
            Then I spent more than three years at{" "}
            <span className="text-foreground">Tweetsy, later Topslice</span>, building SaaS
            products such as FeedBoss, BizReply and MailToon, along with lead finding and social
            media automation tools.
          </p>
          <p>
            Today I lead Edusprinta, Prooflet and DMWing. I love turning ideas into reliable
            products. If you're building something or want to collaborate, let's connect.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <dl className="divide-y divide-border rounded-3xl border border-border bg-background px-6 md:px-8">
            {details.map((detail) => (
              <div key={detail.label} className="py-5">
                <dt className="eyebrow">{detail.label}</dt>
                <dd className="mt-2 text-base leading-snug">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
};

export default About;
