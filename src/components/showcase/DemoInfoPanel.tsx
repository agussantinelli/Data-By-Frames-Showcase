import { CheckCircle2 } from 'lucide-react';
import type { DemoItem } from '../../data/demos';

interface Props {
  demo: DemoItem;
}

export default function DemoInfoPanel({ demo }: Props) {
  return (
    <aside className="info-panel">
      <div>
        <span className="badge-neon">{demo.badge}</span>
        <h2>{demo.title}</h2>
        <p className="info-subtitle">{demo.subtitle}</p>
      </div>

      <p className="info-summary">{demo.summary}</p>

      <div className="kpi-grid">
        {demo.metrics.map((m) => (
          <div key={m.label} className="kpi-box">
            <div className="kpi-label">{m.label}</div>
            <div className="kpi-value">{m.value}</div>
          </div>
        ))}
      </div>

      <ul className="highlights-list">
        {demo.highlights.map((item) => (
          <li key={item}>
            <CheckCircle2 size={15} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
