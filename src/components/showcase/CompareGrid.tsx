import { DEMOS, type DemoItem } from '../../data/demos';

interface Props {
  resolveSrc: (file: string) => string;
  onOpenFocus: (id: DemoItem['id']) => void;
}

export default function CompareGrid({ resolveSrc, onOpenFocus }: Props) {
  return (
    <div className="compare-grid">
      {DEMOS.map((demo) => (
        <article key={demo.id} className="compare-card">
          <video src={resolveSrc(demo.videoFile)} controls autoPlay loop muted playsInline />
          <div className="compare-body">
            <span className="badge-neon">{demo.badge}</span>
            <h3>
              {demo.code} // {demo.title}
            </h3>
            <p>{demo.summary}</p>
            <button
              className="ctrl-btn"
              style={{ width: 'fit-content', marginTop: '0.35rem' }}
              onClick={() => onOpenFocus(demo.id)}
            >
              Abrir en Focus
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
