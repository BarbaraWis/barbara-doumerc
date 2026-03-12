import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface ExperienceSectionProps {
  language: Language;
}

export function ExperienceSection({ language }: ExperienceSectionProps) {
  const t = translations[language].experience;

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          <div className="space-y-16">
            {t.jobs.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-8 border-l-2 border-accent"
              >
                <div className="absolute w-4 h-4 bg-accent rounded-full -left-[9px] top-1" />
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold">{job.title}</h3>
                    <p className="text-lg text-accent">{job.company}</p>
                    <p className="text-sm text-muted-foreground">{job.period}</p>
                  </div>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {job.description}
                  </p>
                  {job.responsibilities && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-foreground">
                        {language === 'en' ? 'Key responsibilities:' : 'Responsabilités principales :'}
                      </p>
                      <ul className="space-y-1.5">
                        {job.responsibilities.map((responsibility, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-muted-foreground leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-accent"
                          >
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                    </div>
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
