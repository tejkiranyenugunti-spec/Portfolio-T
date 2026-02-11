import Header from '@/components/Header';
import Hero from '@/components/Hero';
import LinesAndStarsBackground from '@/components/LinesAndStarsBackground';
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
      <LinesAndStarsBackground />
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
