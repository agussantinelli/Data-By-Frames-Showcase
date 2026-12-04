import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { LANGUAGES, type LangCode } from '../../translations/translations';
import FlagIcon from './FlagIcon';

interface Props {
  lang: LangCode;
  ariaLabel: string;
  onChange: (lang: LangCode) => void;
}

export default function LanguageSelector({ lang, ariaLabel, onChange }: Readonly<Props>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const current = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    const onPointerDown = (ev: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(ev.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className="lang-combo">
      <button
        type="button"
        className={`lang-trigger ${open ? 'open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
      >
        <FlagIcon code={current.code} />
        <span className="lang-short">{current.short}</span>
        <span className="lang-label">{current.label}</span>
        <ChevronDown size={14} className={`lang-chevron ${open ? 'rotated' : ''}`} />
      </button>

      {open && (
        <ul className="lang-menu" role="listbox" aria-label={ariaLabel}>
          {LANGUAGES.map((option) => {
            const selected = option.code === lang;
            return (
              <li key={option.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`lang-option ${selected ? 'selected' : ''}`}
                  onClick={() => {
                    onChange(option.code);
                    setOpen(false);
                  }}
                >
                  <FlagIcon code={option.code} />
                  <span className="lang-option-code">{option.short}</span>
                  <span className="lang-option-name">{option.label}</span>
                  {selected && <Check size={14} className="lang-check" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
