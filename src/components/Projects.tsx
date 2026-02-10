import { ExternalLink, Github, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-3">// PROJECTS</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Things I've Built
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        {/* Projects grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <div className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-500">
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        {project.isOwn && (
                          <Sparkles className="text-primary" size={18} />
                        )}
                        {"isDiscontinued" in project && project.isDiscontinued && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-muted text-muted-foreground rounded-full">
                            Discontinued
                          </span>
                        )}
                      </div>
                      <p className="text-primary text-sm font-medium">
                        {project.subtitle}
                      </p>
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {project.features.slice(0, 4).map((feature) => (
                      <span
                        key={feature}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono bg-secondary rounded-full text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Details Link */}
                  <Link
                    to={`/project/${project.id}`}
                    className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* More projects link */}
        <ScrollReveal delay={0.2}>
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <a
                href="https://github.com/A-K-M-Fozlol-Hoq"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={18} />
                See More on GitHub
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Projects;
