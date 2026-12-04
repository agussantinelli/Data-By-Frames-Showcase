import { useEffect, useState } from 'react';
import { DEMOS, type DemoItem } from '../../data/demos';
import CompareGrid from './CompareGrid';
import DemoInfoPanel from './DemoInfoPanel';
import DemoTabs from './DemoTabs';
import VideoStage from './VideoStage';

interface Props {
  baseUrl: string;
}

function resolveVideoSrc(baseUrl: string, file: string): string {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return `${cleanBase}/videos/${file}`;
}

export default function ShowcasePlayer({ baseUrl }: Props) {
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
    <section className="showcase-wrap" aria-label="Demostraciones interactivas">
      <DemoTabs
        activeId={activeId}
        viewMode={viewMode}
        onSelectDemo={setActiveId}
        onChangeView={setViewMode}
      />

      {viewMode === 'focus' ? (
        <div className="focus-grid">
          <VideoStage
            demo={activeDemo}
            videoSrc={resolveVideoSrc(baseUrl, activeDemo.videoFile)}
          />
          <DemoInfoPanel demo={activeDemo} />
        </div>
      ) : (
        <CompareGrid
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
