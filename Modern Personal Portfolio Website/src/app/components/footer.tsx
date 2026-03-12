import { Language, translations } from '../translations';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const t = translations[language].footer;

  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-semibold">{t.name}</p>
          <p className="text-sm text-muted-foreground">{t.title}</p>
        </div>
        <div className="text-center md:text-right">
          <p className="text-sm text-muted-foreground">{t.location}</p>
          <p className="text-sm text-muted-foreground">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
