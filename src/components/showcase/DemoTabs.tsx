import { Grid, MonitorPlay } from 'lucide-react';
import { DEMOS, type DemoItem } from '../../data/demos';
import type { SiteTranslation } from '../../translations/translations';

interface Props {
  activeId: DemoItem['id'];
  viewMode: 'focus' | 'grid';
  t: SiteTranslation;
  onSelectDemo: (id: DemoItem['id']) => void;
  onChangeView: (mode: 'focus' | 'grid') => void;
}

export default function DemoTabs({
  activeId,
  viewMode,
  t,
  onSelectDemo,
  onChangeView,
}: Readonly<Props>) {
  return (
    <div className="showcase-toolbar">
      <div className="mode-tabs" role="tablist" aria-label="Demo modes">
        {DEMOS.map((demo) => {
          const active = demo.id === activeId && viewMode === 'focus';
          const copy = t.demos[demo.id];
          return (
            <button
              key={demo.id}
              role="tab"
              aria-selected={active}
              className={`mode-tab ${active ? 'active' : ''}`}
              onClick={() => {
                onSelectDemo(demo.id);
                onChangeView('focus');
              }}
            >
              <span className="tab-code">{demo.code}</span>
              <span>{copy.title}</span>
            </button>
          );
        })}
      </div>

      <div className="view-toggle" aria-label="View mode">
        <button
          className={`view-btn ${viewMode === 'focus' ? 'active' : ''}`}
          onClick={() => onChangeView('focus')}
        >
          <MonitorPlay size={14} />
          {t.viewFocus}
        </button>
        <button
          className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
          onClick={() => onChangeView('grid')}
        >
          <Grid size={14} />
          {t.viewGrid}
        </button>
      </div>
    </div>
  );
}
