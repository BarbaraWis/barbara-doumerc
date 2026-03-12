import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface ProjectsSectionProps {
  language: Language;
}

export function ProjectsSection({ language }: ProjectsSectionProps) {
  const t = translations[language].projects;

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.items.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-card border border-border rounded-lg transition-all space-y-3"
              >
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
