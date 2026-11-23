import { Header } from '@/components/sections/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { CaseStudySection } from '@/components/sections/CaseStudySection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { ScrollAnimations } from '@/components/motion/ScrollAnimations';

export default function HomePage() {
  return (
    <SmoothScroll>
      <ScrollAnimations />
      <Header />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <CaseStudySection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
