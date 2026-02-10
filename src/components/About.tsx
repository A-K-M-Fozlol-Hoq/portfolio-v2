import { Code, Rocket, Users, Zap } from "lucide-react";
import { ScrollReveal, SlideInLeft, SlideInRight, StaggerContainer, StaggerItem } from "./ScrollReveal";

const highlights = [
  {
    icon: Code,
    title: "MERN Expert",
    description: "Deep expertise in MongoDB, Express, React & Node.js ecosystem",
  },
  {
    icon: Rocket,
    title: "Product Builder",
    description: "Built multiple AI-powered SaaS products from scratch",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Experienced in both solo and collaborative development",
  },
  {
    icon: Zap,
    title: "Hybrid Development Style",
    description: "Blend reliable engineering standards with fast, creative flow coding for both stability and rapid delivery",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-3">// ABOUT ME</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Crafting Digital Experiences
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <SlideInLeft>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Assalamualaikum! I'm <span className="text-foreground font-medium">A.K.M Fozlol Hoq</span> — 
                a full-stack developer from Bangladesh with a B.Sc. in Computer Science 
                from Stamford University.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I build products that solve real problems. My journey started with curiosity 
                and grew into a career creating scalable, user-focused solutions across diverse industries.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At <span className="text-primary">Omnihouse UK</span>, I contributed to modernizing real-estate workflows. 
                Later at <span className="text-primary">Tweetsy</span>, I helped build AI-powered automation 
                and marketing tools for small businesses.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Now, I'm channeling my experience into <span className="text-primary">Edusprinta</span>, 
                an AI-driven learning platform I founded to make education more personalized, 
                accessible, and future-ready.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I love turning ideas into reliable products — and I'm always exploring 
                the next challenge to build something meaningful.
              </p>
            </div>
          </SlideInLeft>

          <StaggerContainer className="grid grid-cols-2 gap-4">
            {highlights.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-glow">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default About;
