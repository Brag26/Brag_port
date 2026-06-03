import AnimatedBackground from "./components/AnimatedBackground";
import HeroSection from "./components/HeroSection";
import AboutMinimal from "./components/AboutMinimal";
import SkillsGlass from "./components/SkillsGlass";
import ProjectsGlass from "./components/ProjectsGlass";
import LiveDemos from "./components/LiveDemos";
import ContactMinimal from "./components/ContactMinimal";
import ChatBot from "./components/ChatBot";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0d1a] overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        <HeroSection />
        <LiveDemos />
        <AboutMinimal />
        <SkillsGlass />
        <ProjectsGlass />
        <ContactMinimal />
      </div>
      <ChatBot />
    </div>
  );
}