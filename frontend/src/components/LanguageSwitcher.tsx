import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'it' ? 'en' : 'it';
    i18n.changeLanguage(nextLang);
  };

  return (
    <button 
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-container-high/50 text-on-surface-variant hover:text-primary transition-all duration-200 border border-outline-variant/20 hover:border-primary/30 group"
      title={i18n.language === 'it' ? 'Switch to English' : 'Passa all\'Italiano'}
    >
      <Languages className="w-4 h-4 group-hover:rotate-12 transition-transform" />
      <span className="text-xs font-bold uppercase tracking-widest">
        {i18n.language === 'it' ? 'IT' : 'EN'}
      </span>
    </button>
  );
};

export default LanguageSwitcher;
