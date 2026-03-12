import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface AnnouncementBarProps {
  language: Language;
}

export function AnnouncementBar({ language }: AnnouncementBarProps) {
  const text = translations[language].announcement;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-accent/10 border-b border-accent/20 backdrop-blur-sm"
    >
      <div className="max-w-6xl mx-auto px-6 py-2 text-center">
        <p className="text-sm text-accent">{text}</p>
      </div>
    </motion.div>
  );
}
