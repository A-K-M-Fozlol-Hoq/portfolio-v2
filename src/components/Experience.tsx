import { Briefcase, Calendar } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

const experiences = [
  {
    company: "Edusprinta",
    role: "Founder & Programmer",
    type: "Full-time",
    period: "Dec 2025 - Present",
    duration: "Current",
    location: "Bangladesh",
    description: [
      "Founded an AI-powered personalized learning platform for students",
      "Built the entire platform from scratch - frontend, backend, and AI integration",
      "Designed adaptive study plans with AI-generated content and smart quizzes",
      "Leading product development and business strategy",
    ],
    current: true,
  },
  {
    company: "TopSlice",
    role: "Software Engineer",
    type: "Full-time",
    period: "Nov 2022 - Nov 2025",
    duration: "3 years",
    location: "Dhaka, Bangladesh",
    description: [
      "Built MailToon.io from scratch - an AI-powered personalized video outreach platform",
      "Contributed to BizReply.co - AI social post finder & replier for brand promotion",
      "Developed core features for TopSlice.io Twitter growth platform",
      "Worked on multiple concurrent projects with high-quality code standards",
    ],
    current: false,
  },
  {
    company: "TopSlice",
    role: "Software Engineer Intern",
    type: "Internship",
    period: "Aug 2022 - Oct 2022",
    duration: "3 months",
    location: "Remote",
    description: [
      "Rebuilt the entire backend from scratch with reusable architecture",
      "Implemented beautiful coding patterns for better maintainability",
      "Learned advanced technologies like Crons and Project Architecture",
      "Successfully promoted to full-time role after internship",
    ],
    current: false,
  },
  {
    company: "Omnihouse UK",
    role: "Junior Full-Stack Developer (Intern)",
    type: "Internship",
    period: "Sep 2021 - Feb 2022",
    duration: "6 months",
    location: "London, UK (Remote)",
    description: [
      "Worked on a real estate platform making landlord-tenant journeys more transparent",
      "Started as front-end developer, selected to work as full-stack developer",
      "Learned AWS Lambda, DynamoDB, and Serverless framework",
      "Collaborated with international team for task observation and process evaluation",
    ],
    current: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 bg-card/50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-3">// EXPERIENCE</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Where I've Worked</h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <StaggerContainer className="max-w-4xl mx-auto relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <StaggerItem key={`${exp.company}-${exp.period}`}>
              <div className={`relative flex flex-col md:flex-row gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 z-10">
                  {exp.current && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50" />}
                </div>

                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="p-6 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{exp.role}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                      {exp.current && <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">Current</span>}
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1"><Briefcase size={14} />{exp.type}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} />{exp.period}</span>
                    </div>
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-muted-foreground text-sm flex gap-2">
                          <span className="text-primary mt-1">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Experience;
