import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import NoiseOverlay from "@/components/NoiseOverlay";
import Navigation from "@/components/Navigation";
import ImmersiveHero from "@/components/ImmersiveHero";
import ParallaxAbout from "@/components/ParallaxAbout";
import SkillsSection from "@/components/SkillsSection";
import CinematicProjects from "@/components/CinematicProjects";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  useSmoothScroll();

  return (
    <main className="relative">
      <NoiseOverlay />
      <Navigation />
      <ImmersiveHero />
      <ParallaxAbout />
      <SkillsSection />
      <CinematicProjects />
      <ExperienceSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
};

export default Index;
