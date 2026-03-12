import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface NavigationProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Navigation({ language, onLanguageChange }: NavigationProps) {
  const t = translations[language].nav;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-10 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button
            onClick={() => scrollToSection('hero')}
            className="font-semibold hover:text-accent transition-colors"
          >
            BD
          </button>
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.about}
            </button>
            <button
              onClick={() => scrollToSection('expertise')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.expertise}
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.experience}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.contact}
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onLanguageChange('en')}
            className={`text-sm px-3 py-1 rounded-md transition-all ${
              language === 'en'
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => onLanguageChange('fr')}
            className={`text-sm px-3 py-1 rounded-md transition-all ${
              language === 'fr'
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            FR
          </button>
        </div>
      </div>
    </motion.nav>
  );
}