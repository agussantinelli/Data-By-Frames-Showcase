import type { LangCode } from '../../translations/translations';
import LanguageSelector from './LanguageSelector';

interface Props {
  lang: LangCode;
  languageAria: string;
  onChangeLang: (lang: LangCode) => void;
}

export default function Header({ lang, languageAria, onChangeLang }: Readonly<Props>) {
  return (
    <header className="container topbar">
      <div className="brand">
        <span className="brand-dot" aria-hidden="true" />
        <span>
          DATA BY FRAMES <span className="neon-text">{'// SHOWCASE'}</span>
        </span>
      </div>

      <nav className="topbar-links" aria-label="Links and language">
        <LanguageSelector lang={lang} ariaLabel={languageAria} onChange={onChangeLang} />
        <a
          className="btn-neon"
          href="https://github.com/agussantinelli"
          target="_blank"
          rel="noreferrer"
        >
          @agussantinelli
        </a>
      </nav>
    </header>
  );
}
