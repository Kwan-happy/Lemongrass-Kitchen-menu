import { useLanguage } from '../hooks/useLanguage';
import { LANG_LABELS } from '../data/site-info';
import type { Language } from '../types/menu';

const LANGUAGES: Language[] = ['zh', 'en', 'ja', 'ko'];

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex bg-white border-b border-gray-200 px-2 gap-1">
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
            language === lang
              ? 'text-gold-600 border-b-2 border-gold-500'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {LANG_LABELS[lang]}
        </button>
      ))}
    </div>
  );
}
