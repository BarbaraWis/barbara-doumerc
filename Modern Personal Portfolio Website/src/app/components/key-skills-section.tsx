import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface KeySkillsSectionProps {
  language: Language;
}

export function KeySkillsSection({ language }: KeySkillsSectionProps) {
  const t = translations[language].keySkills;

  return (
    <section id="key-skills" className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-semibold text-accent">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 text-sm bg-card border border-border rounded-md text-muted-foreground hover:text-foreground hover:border-accent transition-all"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
