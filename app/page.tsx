import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Prism from '@/components/Prism';
import CategoryPills from '@/components/CategoryPills';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import PublicationsSection from '@/components/PublicationsSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen relative text-white">
      {/* Prism WebGL background — full portfolio */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Prism
          animationType="rotate"
          timeScale={0.3}
          height={3.5}
          baseWidth={5.5}
          scale={3.8}
          hueShift={0}
          colorFrequency={1}
          noise={0}
          glow={0.9}
          bloom={1}
          transparent={false}
          suspendWhenOffscreen={false}
        />
      </div>
      <Header />
      <Hero />
      <CategoryPills />
      <div className="content-area">
        <AboutSection />
        <ExperienceSection />
        <PublicationsSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
