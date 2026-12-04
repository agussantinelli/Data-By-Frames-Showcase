import en from './locales/en.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import pt from './locales/pt.json';
import zh from './locales/zh.json';

export type LangCode = 'en' | 'es' | 'zh' | 'pt' | 'fr';

export interface LanguageOption {
  code: LangCode;
  short: string;
  label: string;
}

export const DEFAULT_LANG: LangCode = 'en';

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'zh', short: 'ZH', label: '中文' },
  { code: 'pt', short: 'PT', label: 'Português' },
  { code: 'fr', short: 'FR', label: 'Français' },
];

export interface DemoTranslation {
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export interface LocaleData {
  htmlLang: string;
  heroPill: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroIntro: string;
  stats: { accent?: string; text: string }[];
  viewFocus: string;
  viewGrid: string;
  liveDemo: string;
  keysHint: string;
  play: string;
  pause: string;
  muted: string;
  audio: string;
  fullscreenTitle: string;
  openFocus: string;
  languageAria: string;
  demos: Record<'sports' | 'traffic' | 'retail', DemoTranslation>;
}

export interface SiteTranslation extends LocaleData {
  footerLeft: string;
  footerRight: string;
}

const COMMON_FOOTER = {
  footerLeft: 'Data By Frames Showcase · Agustín Santinelli',
  footerRight: 'Astro + React · pnpm · GitHub Pages',
};

function withFooter(locale: LocaleData): SiteTranslation {
  return { ...locale, ...COMMON_FOOTER };
}

export const TRANSLATIONS: Record<LangCode, SiteTranslation> = {
  en: withFooter(en),
  es: withFooter(es),
  zh: withFooter(zh),
  pt: withFooter(pt),
  fr: withFooter(fr),
};
