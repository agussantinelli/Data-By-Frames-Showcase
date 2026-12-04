import { useEffect, useState } from 'react';
import { DEFAULT_LANG, LANGUAGES, TRANSLATIONS, type LangCode } from './translations';

const STORAGE_KEY = 'dbf-showcase-lang';

function isValidLang(value: string | null): value is LangCode {
  return LANGUAGES.some((item) => item.code === value);
}

export function useLanguage() {
  const [lang, setLang] = useState<LangCode>(DEFAULT_LANG);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLang(saved)) {
      setLang(saved);
      document.documentElement.lang = TRANSLATIONS[saved].htmlLang;
    } else {
      document.documentElement.lang = TRANSLATIONS[DEFAULT_LANG].htmlLang;
    }
  }, []);

  const changeLang = (next: LangCode) => {
    setLang(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = TRANSLATIONS[next].htmlLang;
  };

  return {
    lang,
    setLang: changeLang,
    t: TRANSLATIONS[lang],
  };
}
