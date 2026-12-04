import { useEffect, useState } from 'react';
import { DEMOS, type DemoItem } from '../../data/demos';
import type { SiteTranslation } from '../../translations/translations';
import CompareGrid from './CompareGrid';
import DemoInfoPanel from './DemoInfoPanel';
import DemoTabs from './DemoTabs';
import VideoStage from './VideoStage';

interface Props {
  baseUrl: string;
  t: SiteTranslation;
}

function resolveVideoSrc(baseUrl: string, file: string): string {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return `${cleanBase}/videos/${file}`;
}

export default function ShowcasePlayer({ baseUrl, t }: Readonly<Props>) {
  const [activeId, setActiveId] = useState<DemoItem['id']>('sports');
  const [viewMode, setViewMode] = useState<'focus' | 'grid'>('focus');

  const activeDemo = DEMOS.find((d) => d.id === activeId) ?? DEMOS[0];

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.target instanceof HTMLInputElement || ev.target instanceof HTMLTextAreaElement) return;
      if (ev.key === '1') setActiveId('sports');
      if (ev.key === '2') setActiveId('traffic');
      if (ev.key === '3') setActiveId('retail');
      if (ev.key === 'ArrowRight') {
        const idx = DEMOS.findIndex((d) => d.id === activeId);
        setActiveId(DEMOS[(idx + 1) % DEMOS.length].id);
      }
      if (ev.key === 'ArrowLeft') {
        const idx = DEMOS.findIndex((d) => d.id === activeId);
        setActiveId(DEMOS[(idx - 1 + DEMOS.length) % DEMOS.length].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId]);

  return (
    <section className="showcase-wrap" aria-label="Interactive demos">
      <DemoTabs
        activeId={activeId}
        viewMode={viewMode}
        t={t}
        onSelectDemo={setActiveId}
        onChangeView={setViewMode}
      />

      {viewMode === 'focus' ? (
        <div className="focus-grid">
          <VideoStage
            demo={activeDemo}
            videoSrc={resolveVideoSrc(baseUrl, activeDemo.videoFile)}
            t={t}
          />
          <DemoInfoPanel copy={t.demos[activeDemo.id]} />
        </div>
      ) : (
        <CompareGrid
          t={t}
          resolveSrc={(file) => resolveVideoSrc(baseUrl, file)}
          onOpenFocus={(id) => {
            setActiveId(id);
            setViewMode('focus');
          }}
        />
      )}
    </section>
  );
}
