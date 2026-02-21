import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>A.K.M Fozlol Hoq | Full-Stack Developer & Founder</title>
        <meta
          name="description"
          content="Full-Stack Developer specializing in MERN stack with 3+ years of experience. Founder of Edusprinta. Building scalable web applications and AI-powered products."
        />
        <meta
          name="keywords"
          content="A.K.M Fozlol Hoq, Full-Stack Developer, MERN Stack, React, Node.js, MongoDB, Software Engineer, Edusprinta, TopSlice"
        />
        <meta property="og:title" content="A.K.M Fozlol Hoq | Full-Stack Developer" />
        <meta
          property="og:description"
          content="Full-Stack Developer specializing in MERN stack. Building scalable web applications and AI-powered products."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://akmfozlolhoq.dev" />
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Blog />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;
