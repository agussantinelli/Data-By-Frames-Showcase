import { useEffect, useState } from 'react';
import { DEFAULT_LANG, LANGUAGES, TRANSLATIONS, type LangCode } from './translations';

const STORAGE_KEY = 'dbf-showcase-lang';

function isValidLang(value: string | null): value is LangCode {
  return LANGUAGES.some((item) => item.code === value);
}

export function useLanguage() {
  const [lang, setLangState] = useState<LangCode>(DEFAULT_LANG);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLang(saved)) {
      setLangState(saved);
      document.documentElement.lang = TRANSLATIONS[saved].htmlLang;
    } else {
      document.documentElement.lang = TRANSLATIONS[DEFAULT_LANG].htmlLang;
    }
  }, []);

  const setLang = (next: LangCode) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = TRANSLATIONS[next].htmlLang;
  };

  return {
    lang,
    setLang,
    t: TRANSLATIONS[lang],
  };
}
