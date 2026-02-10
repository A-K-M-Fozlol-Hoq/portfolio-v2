import { ArrowUpRight, BookOpen } from "lucide-react";
import { Button } from "./ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    title: "10 Things of React That Every React Developer Should Know",
    description: "Essential React concepts and best practices that will level up your development skills.",
    link: "https://akmfozlolhoq.medium.com/10-things-of-react-that-every-react-developer-should-know-e0431d1697a4",
    category: "React",
  },
  {
    title: "10 Interview Questions About JavaScript",
    description: "Common JavaScript interview questions every JS developer should be prepared for.",
    link: "https://akmfozlolhoq.medium.com/10-interview-questions-about-javascript-that-every-js-developer-should-know-fd3fe46fd92d",
    category: "JavaScript",
  },
  {
    title: "10 Basic Methods of JavaScript Array",
    description: "Fundamental array methods that every JavaScript developer should master.",
    link: "https://akmfozlolhoq.medium.com/10-basic-methods-of-the-javascript-array-that-every-js-developer-should-know-90dc394461c1",
    category: "JavaScript",
  },
  {
    title: "Data Types in JavaScript",
    description: "A comprehensive guide to understanding data types in JavaScript.",
    link: "https://akmfozlolhoq.medium.com/data-types-in-javascript-7b10ecbf1307",
    category: "JavaScript",
  },
];

const MAX_POSTS_ON_HOMEPAGE = 4;

const Blog = () => {
  const displayedPosts = blogPosts.slice(0, MAX_POSTS_ON_HOMEPAGE);
  const hasMorePosts = blogPosts.length > MAX_POSTS_ON_HOMEPAGE;

  return (
    <section id="blog" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-3">// BLOG</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Articles & Insights</h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {displayedPosts.map((post) => (
            <StaggerItem key={post.title}>
              <a 
                href={post.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group block p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                    {post.category}
                  </span>
                  <ArrowUpRight 
                    size={18} 
                    className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" 
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {post.description}
                </p>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            {hasMorePosts && (
              <Button variant="default" size="lg" asChild>
                <Link to="/blog">
                  View All Articles ({blogPosts.length})
                </Link>
              </Button>
            )}
            <Button variant="outline" size="lg" asChild>
              <a href="https://akmfozlolhoq.medium.com/" target="_blank" rel="noopener noreferrer">
                <BookOpen size={18} />
                Read More on Medium
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Blog;
