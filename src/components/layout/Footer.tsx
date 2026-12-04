import type { SiteTranslation } from '../../translations/translations';

interface Props {
  t: SiteTranslation;
}

export default function Footer({ t }: Readonly<Props>) {
  return (
    <footer className="container footer">
      <span>{t.footerLeft}</span>
      <span className="mono" style={{ color: 'var(--neon)' }}>
        {t.footerRight}
      </span>
    </footer>
  );
}
