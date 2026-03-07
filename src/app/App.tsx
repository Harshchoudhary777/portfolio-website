import { useState, useEffect } from "react";
import { NavigationAdvanced } from "./components/NavigationAdvanced";
import { HeroAdvanced } from "./components/HeroAdvanced";
import { About } from "./components/About";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { SkillsAdvanced } from "./components/SkillsAdvanced";
import { ProjectsAdvanced } from "./components/ProjectsAdvanced";
import { Testimonials } from "./components/Testimonials";
import { InteractiveTerminal } from "./components/InteractiveTerminal";
import { GitHubActivity } from "./components/GitHubActivity";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollProgress } from "./components/ScrollProgress";
import { ParticleBackground } from "./components/ParticleBackground";
import { CommandPalette } from "./components/CommandPalette";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = "none";
    
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 300);
  };

  return (
    <div className="min-h-screen bg-slate-950 relative">
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}

      {/* Main Content */}
      {showContent && (
        <>
          {/* Custom Cursor */}
          <CustomCursor />

          {/* Particle Background */}
          <ParticleBackground />

          {/* Scroll Progress */}
          <ScrollProgress />

          {/* Command Palette */}
          <CommandPalette />

          {/* Navigation */}
          <NavigationAdvanced />

          {/* Sections */}
          <HeroAdvanced />
          <About />
          <Education />
          <Experience />
          <SkillsAdvanced />
          <ProjectsAdvanced />
          <Testimonials />
          <GitHubActivity />
          <InteractiveTerminal />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
}