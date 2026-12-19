import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import en from './en.json';
import sw from './sw.json';

export type Language = 'en' | 'sw';
export type TranslationDict = typeof en;

const STORAGE_KEY = 'tas_language';

const DICTIONARIES: Record<Language, TranslationDict> = { en, sw };

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase();
  if (urlLang === 'sw' || urlLang === 'en') {
    try {
      window.localStorage.setItem(STORAGE_KEY, urlLang);
    } catch {
      // Ignore storage access errors in private browsing
    }
    return urlLang;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'sw' || stored === 'en') return stored;
  } catch {
    // Ignore storage access errors
  }

  const browserLang = navigator.language?.toLowerCase() || '';
  return browserLang.startsWith('sw') ? 'sw' : 'en';
}

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLang = () => {
    setLang(lang === 'en' ? 'sw' : 'en');
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: DICTIONARIES[lang],
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
