import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';
import { Language, translations } from '../translations';

interface CertificationsSectionProps {
  language: Language;
}

export function CertificationsSection({ language }: CertificationsSectionProps) {
  const t = translations[language].certifications;

  return (
    <section id="certifications" className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-accent" />
                <h3 className="text-2xl font-semibold">{t.certs.title}</h3>
              </div>
              <ul className="space-y-3">
                {t.certs.list.map((cert, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="text-base text-muted-foreground leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-accent"
                  >
                    {cert}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-accent" />
                <h3 className="text-2xl font-semibold">{t.education.title}</h3>
              </div>
              <ul className="space-y-3">
                {t.education.list.map((edu, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="text-base text-muted-foreground leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-accent"
                  >
                    {edu}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
