import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface ExpertiseSectionProps {
  language: Language;
}

export function ExpertiseSection({ language }: ExpertiseSectionProps) {
  const t = translations[language].expertise;

  return (
    <section id="expertise" className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.02, backgroundColor: 'rgba(99, 102, 241, 0.1)' }}
                className="p-6 bg-card border border-border rounded-lg transition-all"
              >
                <p className="text-base font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
