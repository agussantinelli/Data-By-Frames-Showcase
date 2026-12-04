import { Grid, MonitorPlay } from 'lucide-react';
import { DEMOS, type DemoItem } from '../../data/demos';

interface Props {
  activeId: DemoItem['id'];
  viewMode: 'focus' | 'grid';
  onSelectDemo: (id: DemoItem['id']) => void;
  onChangeView: (mode: 'focus' | 'grid') => void;
}

export default function DemoTabs({
  activeId,
  viewMode,
  onSelectDemo,
  onChangeView,
}: Props) {
  return (
    <div className="showcase-toolbar">
      <div className="mode-tabs" role="tablist" aria-label="Modos de análisis">
        {DEMOS.map((demo) => {
          const active = demo.id === activeId && viewMode === 'focus';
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
              <span>{demo.title}</span>
            </button>
          );
        })}
      </div>

      <div className="view-toggle" aria-label="Modo de vista">
        <button
          className={`view-btn ${viewMode === 'focus' ? 'active' : ''}`}
          onClick={() => onChangeView('focus')}
        >
          <MonitorPlay size={14} />
          Focus
        </button>
        <button
          className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
          onClick={() => onChangeView('grid')}
        >
          <Grid size={14} />
          3 Videos
        </button>
      </div>
    </div>
  );
}
