import { createContext, useContext, useState } from 'react';
import type { Language } from '../types/menu';

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: 'zh',
  setLanguage: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useLanguageState() {
  const [language, setLanguage] = useState<Language>('zh');
  return { language, setLanguage };
}
