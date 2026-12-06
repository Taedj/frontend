'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { EcosystemLocale, LocalizedText } from '@/types/ecosystem';

interface EcosystemLocaleContextValue {
  lang: EcosystemLocale;
  setLang: (lang: EcosystemLocale) => void;
  isRtl: boolean;
  t: (text: LocalizedText | string | undefined, fallback?: string) => string;
}

const STORAGE_KEY = 'taedj_ecosystem_lang';

const EcosystemLocaleContext = createContext<EcosystemLocaleContextValue>({
  lang: 'en',
  setLang: () => {},
  isRtl: false,
  t: (text, fallback = '') => {
    if (!text) return fallback;
    if (typeof text === 'string') return text;
    return text.en || fallback;
  },
});

export function EcosystemLocaleProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<EcosystemLocale>('en');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang') as EcosystemLocale | null;
      if (urlLang === 'en' || urlLang === 'fr' || urlLang === 'ar') {
        setLangState(urlLang);
        window.localStorage.setItem(STORAGE_KEY, urlLang);
        return;
      }
      const saved = window.localStorage.getItem(STORAGE_KEY) as EcosystemLocale | null;
      if (saved === 'en' || saved === 'fr' || saved === 'ar') {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLang = (next: EcosystemLocale) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore storage/history errors
    }
  };

  const isRtl = lang === 'ar';

  const t = (text: LocalizedText | string | undefined, fallback = ''): string => {
    if (!text) return fallback;
    if (typeof text === 'string') return text;
    return text[lang] || text.en || fallback;
  };

  return (
    <EcosystemLocaleContext.Provider value={{ lang, setLang, isRtl, t }}>
      {children}
    </EcosystemLocaleContext.Provider>
  );
}

export function useEcosystemLocale() {
  return useContext(EcosystemLocaleContext);
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useEcosystemLocale();

  return (
    <div
      dir="ltr"
      className="flex items-center gap-1.5 bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-md"
      role="group"
      aria-label="Language switcher"
    >
      {(['en', 'fr', 'ar'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className={`${compact ? 'px-3 py-1.5 text-xs' : 'w-10 h-10 text-xs'} rounded-full font-black transition-all uppercase cursor-pointer ${
            lang === l
              ? 'bg-emerald-500 text-[#080A0E] shadow-lg shadow-emerald-500/25 scale-105'
              : 'text-neutral-400 hover:text-white hover:bg-white/5'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
