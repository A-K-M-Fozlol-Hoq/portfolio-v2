import About from "@/components/About";
import Contact from "@/components/Contact";
import EarlierWork from "@/components/EarlierWork";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Stack from "@/components/Stack";
import Ventures from "@/components/Ventures";

// The page title and description live in index.html, so search engines and
// link previews can read them without running any JavaScript.
const Index = () => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <Hero />
        <Ventures />
        <About />
        <EarlierWork />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
