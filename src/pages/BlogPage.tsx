import { useState } from "react";
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

// This would ideally come from a database or CMS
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

const POSTS_PER_PAGE = 6;

const BlogPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = blogPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  
  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <div className="mb-8">
              <Link to="/#blog" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6">
                <ChevronLeft size={18} />
                Back to Home
              </Link>
            </div>
            
            <div className="text-center mb-16">
              <p className="text-primary font-mono text-sm mb-3">// ALL ARTICLES</p>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Articles & Insights</h1>
              <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
              <p className="text-muted-foreground mt-4">
                {blogPosts.length} articles published
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {currentPosts.map((post) => (
              <StaggerItem key={post.title}>
                <a 
                  href={post.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group block p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 h-full"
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

          {/* Pagination - only show if more than one page */}
          {totalPages > 1 && (
            <ScrollReveal delay={0.2}>
              <div className="flex items-center justify-center gap-2 mt-12">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft size={18} />
                </Button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="icon"
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </Button>
                ))}
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight size={18} />
                </Button>
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <a href="https://akmfozlolhoq.medium.com/" target="_blank" rel="noopener noreferrer">
                  <BookOpen size={18} />
                  Follow on Medium
                </a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPage;
