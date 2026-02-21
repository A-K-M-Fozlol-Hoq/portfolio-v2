import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { Helmet } from "react-helmet-async";
import { ScrollReveal, FadeIn } from "@/components/ScrollReveal";

/** Parses **bold** markdown in text and returns React nodes */
const parseInlineBold = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="text-foreground font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
};

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button asChild>
            <Link to="/">Go Back Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{project.title} - A.K.M Fozlol Hoq</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
          <div className="container mx-auto px-6 h-16 flex items-center">
            <Button variant="ghost" asChild>
              <Link to="/#projects" className="flex items-center gap-2">
                <ArrowLeft size={18} />
                Back to Projects
              </Link>
            </Button>
          </div>
        </nav>

        {/* Hero Image */}
        <div className="pt-16">
          <FadeIn>
            <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40`} />
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </div>
          </FadeIn>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 -mt-32 relative z-10">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl md:text-5xl font-bold">{project.title}</h1>
                  {project.isOwn && <Sparkles className="text-primary" size={28} />}
                </div>
                <p className="text-primary text-lg font-medium mb-4">{project.subtitle}</p>
                <Button variant="hero" asChild>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={18} />
                    Visit Live Site
                  </a>
                </Button>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 text-sm font-mono bg-secondary rounded-full text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="prose prose-invert max-w-none mb-12">
                <div className="bg-card border border-border rounded-2xl p-8">
                  <h2 className="text-2xl font-bold mb-6 text-foreground">About This Project</h2>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {project.fullDescription.split('\n').map((paragraph, index) => {
                      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                        return (
                          <h3 key={index} className="text-lg font-bold text-foreground mt-6 mb-3">
                            {paragraph.replace(/\*\*/g, '')}
                          </h3>
                        );
                      }
                      if (paragraph.startsWith('**')) {
                        return (
                          <p key={index} className="mb-2">
                            <strong className="text-foreground">{paragraph.replace(/\*\*/g, '').replace(':', '')}</strong>
                          </p>
                        );
                      }
                      if (paragraph.startsWith('- ')) {
                        return (
                          <li key={index} className="ml-4 mb-1">
                            {parseInlineBold(paragraph.substring(2))}
                          </li>
                        );
                      }
                      if (paragraph.trim()) {
                        return (
                          <p key={index} className="mb-4">
                            {parseInlineBold(paragraph)}
                          </p>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">Key Features</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
                    >
                      <span className="flex items-center gap-2 text-foreground">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Back Button */}
              <div className="pb-16">
                <Button variant="outline" size="lg" asChild>
                  <Link to="/#projects">
                    <ArrowLeft size={18} />
                    Back to All Projects
                  </Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default ProjectDetail;
