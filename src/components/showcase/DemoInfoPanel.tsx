import { CheckCircle2 } from 'lucide-react';
import type { DemoTranslation } from '../../translations/translations';

interface Props {
  copy: DemoTranslation;
}

export default function DemoInfoPanel({ copy }: Readonly<Props>) {
  return (
    <aside className="info-panel">
      <div>
        <span className="badge-neon">{copy.badge}</span>
        <h2>{copy.title}</h2>
        <p className="info-subtitle">{copy.subtitle}</p>
      </div>

      <p className="info-summary">{copy.summary}</p>

      <div className="kpi-grid">
        {copy.metrics.map((m) => (
          <div key={m.label} className="kpi-box">
            <div className="kpi-label">{m.label}</div>
            <div className="kpi-value">{m.value}</div>
          </div>
        ))}
      </div>

      <ul className="highlights-list">
        {copy.highlights.map((item) => (
          <li key={item}>
            <CheckCircle2 size={15} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
