import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import AIChat from "@/components/features/AIChat";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
      <AIChat />
    </main>
  );
}
