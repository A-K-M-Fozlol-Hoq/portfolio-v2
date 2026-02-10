import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Material UI",
      "SASS/SCSS",
      "Redux",
      "GraphQL (Client)",
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "REST APIs",
      "GraphQL",
      "MySQL",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    skills: [
      "AWS Lambda",
      "DynamoDB",
      "AWS SNS/SQS",
      "Serverless",
      "Firebase",
      "Git & GitHub",
      "Vercel/Netlify",
      "Docker",
    ],
  },
  {
    title: "Other",
    icon: "🚀",
    skills: [
      "Python",
      "React Native",
      "System Design",
      "AI Integration",
      "Cron Jobs",
      "Agile/Scrum",
      "Problem Solving",
      "Technical Writing",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 bg-card/50">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-3">// SKILLS</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tech Stack & Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        {/* Skills grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <div className="p-6 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-300">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 text-sm bg-secondary rounded-lg text-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Stats */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Problems Solved", value: "150+" },
                { label: "Practical Development Experience", value: "3+ Years" },
                { label: "Real Projects Shipped / Products Built", value: "10+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all"
                >
                  <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Skills;
