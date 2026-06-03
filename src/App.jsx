import React from "react";
import Navigation from "./components/Navigation";
import { useIntersectionObserver } from "./hooks/useIntersectionObserver";
import { useScrollToTop } from "./hooks/useScrollToTop";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import AskAI from "./components/AskAI";
import ProjectTimeline from "./components/ProjectTimeline";
import Skills from "./components/Skills";
import LabNotes from "./components/LabNotes";
import Community from "./components/Community";
import Feedback from "./components/Feedback";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { Bot } from "lucide-react";

const App = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero hasAnimated={hasAnimated} />
      <About hasAnimated={hasAnimated} />
      <Projects hasAnimated={hasAnimated} />\n      <ProjectTimeline hasAnimated={hasAnimated} />\n      <AskAI hasAnimated={hasAnimated} />
      <Skills hasAnimated={hasAnimated} />
      <LabNotes hasAnimated={hasAnimated} />
      <Community hasAnimated={hasAnimated} />
      <Contact hasAnimated={hasAnimated} />
      <Feedback hasAnimated={hasAnimated} />
      <Footer />
      <ScrollToTop showScrollTop={showScrollTop} />
    </div>
  );
};

export default App;