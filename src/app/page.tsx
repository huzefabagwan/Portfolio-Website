import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import ProblemSolving from "@/components/ProblemSolving";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full relative z-10">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <ProblemSolving />
      <Education />
      <Certifications />
      <Contact />
    </div>
  );
}
