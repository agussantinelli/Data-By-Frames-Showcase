import { DEMOS, type DemoItem } from '../../data/demos';
import type { SiteTranslation } from '../../translations/translations';

interface Props {
  t: SiteTranslation;
  resolveSrc: (file: string) => string;
  onOpenFocus: (id: DemoItem['id']) => void;
}

export default function CompareGrid({ t, resolveSrc, onOpenFocus }: Props) {
  return (
    <div className="compare-grid">
      {DEMOS.map((demo) => {
        const copy = t.demos[demo.id];
        return (
          <article key={demo.id} className="compare-card">
            <video src={resolveSrc(demo.videoFile)} controls autoPlay loop muted playsInline />
            <div className="compare-body">
              <span className="badge-neon">{copy.badge}</span>
              <h3>
                {demo.code} // {copy.title}
              </h3>
              <p>{copy.summary}</p>
              <button
                className="ctrl-btn"
                style={{ width: 'fit-content', marginTop: '0.35rem' }}
                onClick={() => onOpenFocus(demo.id)}
              >
                {t.openFocus}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
