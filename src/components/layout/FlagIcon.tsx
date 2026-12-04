import type { LangCode } from '../../translations/translations';

interface Props {
  code: LangCode;
}

export default function FlagIcon({ code }: Readonly<Props>) {
  switch (code) {
    case 'en':
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" rx="2" fill="#B22234" />
          <path
            d="M0 2.4h24M0 5.6h24M0 8.8h24M0 12h24M0 15.2h24"
            stroke="#FFFFFF"
            strokeWidth="1.25"
          />
          <rect width="10.5" height="8.6" rx="1" fill="#3C3B6E" />
          <circle cx="2.5" cy="2.3" r="0.7" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.3" r="0.7" fill="#FFFFFF" />
          <circle cx="7.9" cy="2.3" r="0.7" fill="#FFFFFF" />
          <circle cx="3.8" cy="4.3" r="0.7" fill="#FFFFFF" />
          <circle cx="6.6" cy="4.3" r="0.7" fill="#FFFFFF" />
          <circle cx="2.5" cy="6.3" r="0.7" fill="#FFFFFF" />
          <circle cx="5.2" cy="6.3" r="0.7" fill="#FFFFFF" />
          <circle cx="7.9" cy="6.3" r="0.7" fill="#FFFFFF" />
        </svg>
      );
    case 'es':
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" rx="2" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <circle cx="7" cy="8" r="1.6" fill="#AA151B" />
        </svg>
      );
    case 'zh':
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" rx="2" fill="#DE2910" />
          <polygon points="4.5,2.4 5.2,4.6 7.5,4.6 5.6,5.9 6.3,8.1 4.5,6.8 2.7,8.1 3.4,5.9 1.5,4.6 3.8,4.6" fill="#FFDE00" />
          <circle cx="9.2" cy="2.6" r="0.7" fill="#FFDE00" />
          <circle cx="10.4" cy="4.3" r="0.7" fill="#FFDE00" />
          <circle cx="10.3" cy="6.4" r="0.7" fill="#FFDE00" />
          <circle cx="9.0" cy="7.9" r="0.7" fill="#FFDE00" />
        </svg>
      );
    case 'pt':
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" rx="2" fill="#009B3A" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#FEDF00" />
          <circle cx="12" cy="8" r="3.2" fill="#002776" />
          <path d="M9.1 7.6c1.9-.6 4-.5 5.8.4" stroke="#FFFFFF" strokeWidth="0.9" fill="none" />
        </svg>
      );
    case 'fr':
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="8" height="16" fill="#0055A4" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#EF4135" />
        </svg>
      );
  }
}
