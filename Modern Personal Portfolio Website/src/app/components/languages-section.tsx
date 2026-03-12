import { motion } from 'motion/react';
import { Languages as LanguagesIcon } from 'lucide-react';
import { Language, translations } from '../translations';

interface LanguagesSectionProps {
  language: Language;
}

export function LanguagesSection({ language }: LanguagesSectionProps) {
  const t = translations[language].languages;

  return (
    <section id="languages" className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.items.map((lang, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-card border border-border rounded-lg transition-all space-y-3 text-center"
              >
                <LanguagesIcon className="w-8 h-8 text-accent mx-auto" />
                <div>
                  <h3 className="text-xl font-semibold">{lang.language}</h3>
                  <p className="text-lg text-accent">{lang.level}</p>
                  {lang.description && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {lang.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
