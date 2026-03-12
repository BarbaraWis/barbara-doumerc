import { useState } from 'react';
import { AnnouncementBar } from './components/announcement-bar';
import { Navigation } from './components/navigation';
import { HeroSection } from './components/hero-section';
import { AboutSection } from './components/about-section';
import { ExpertiseSection } from './components/expertise-section';
import { ProjectsSection } from './components/projects-section';
import { ExperienceSection } from './components/experience-section';
import { KeySkillsSection } from './components/key-skills-section';
import { ToolsSection } from './components/tools-section';
import { LanguagesSection } from './components/languages-section';
import { CertificationsSection } from './components/certifications-section';
import { ContactSection } from './components/contact-section';
import { Footer } from './components/footer';
import { Language } from './translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnnouncementBar language={language} />
      <Navigation language={language} onLanguageChange={setLanguage} />
      <HeroSection language={language} />
      <AboutSection language={language} />
      <ExpertiseSection language={language} />
      <ProjectsSection language={language} />
      <ExperienceSection language={language} />
      <KeySkillsSection language={language} />
      <ToolsSection language={language} />
      <LanguagesSection language={language} />
      <CertificationsSection language={language} />
      <ContactSection language={language} />
      <Footer language={language} />
    </div>
  );
}
