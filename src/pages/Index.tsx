import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import WorkExperience from "@/components/WorkExperience";
import Achievements from "@/components/Achievements";
import ResearchPapers from "@/components/ResearchPapers";
import Contact from "@/components/Contact";
import ExtraCurriculars from "@/components/ExtraCurriculars";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Skills />
      <Projects />
      <WorkExperience />
      <Achievements />
      <ExtraCurriculars />
      <ResearchPapers />
      <Contact />
    </div>
  );
};

export default Index;
