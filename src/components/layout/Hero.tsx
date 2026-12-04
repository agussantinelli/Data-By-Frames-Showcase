import type { SiteTranslation } from '../../translations/translations';

interface Props {
  t: SiteTranslation;
}

export default function Hero({ t }: Readonly<Props>) {
  return (
    <section className="hero">
      <div className="hero-pill">
        <span>●</span>
        <span>{t.heroPill}</span>
      </div>

      <h1>
        {t.heroTitleStart}
        <span className="neon-text">{t.heroTitleAccent}</span>
      </h1>

      <p>{t.heroIntro}</p>

      <div className="hero-stats">
        {t.stats.map((stat) => (
          <div key={`${stat.accent ?? ''}-${stat.text}`} className="stat-chip">
            {stat.accent && <span>{stat.accent}</span>}
            {stat.accent && stat.text ? ' ' : ''}
            {stat.text}
          </div>
        ))}
      </div>
    </section>
  );
}
