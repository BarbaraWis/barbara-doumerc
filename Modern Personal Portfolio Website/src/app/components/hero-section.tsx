import { motion } from 'motion/react';
import { Mail, Phone, Linkedin } from 'lucide-react';
import { Language, translations } from '../translations';

interface HeroSectionProps {
  language: Language;
}

export function HeroSection({ language }: HeroSectionProps) {
  const t = translations[language].hero;

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-32">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              {t.name}
            </h1>
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl text-muted-foreground">
                {t.title}
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground">
                {t.subtitle}
              </p>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed">
            {t.tagline}
          </p>

          <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {t.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <motion.a
              href="mailto:barbara.doumerc@outlook.fr"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
            >
              <Mail className="w-5 h-5" />
              {t.email}
            </motion.a>
            <motion.a
              href="tel:+33628151592"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-secondary transition-colors"
            >
              <Phone className="w-5 h-5" />
              {t.call}
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/barbara-doumerc-digitalproject/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-secondary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              {t.linkedin}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}