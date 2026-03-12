import { motion } from 'motion/react';
import { Mail, Phone, Linkedin } from 'lucide-react';
import { Language, translations } from '../translations';

interface ContactSectionProps {
  language: Language;
}

export function ContactSection({ language }: ContactSectionProps) {
  const t = translations[language].contact;

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {t.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="mailto:barbara.doumerc@outlook.fr"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
            >
              <Mail className="w-5 h-5" />
              {t.sendEmail}
            </motion.a>
            <motion.a
              href="tel:+33628151592"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-secondary transition-colors"
            >
              <Phone className="w-5 h-5" />
              {t.scheduleCall}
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
              {t.linkedinProfile}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
