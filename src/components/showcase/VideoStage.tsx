import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { DemoItem } from '../../data/demos';
import type { SiteTranslation } from '../../translations/translations';

interface Props {
  demo: DemoItem;
  videoSrc: string;
  t: SiteTranslation;
}

export default function VideoStage({ demo, videoSrc, t }: Readonly<Props>) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.playbackRate = speed;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => setIsPlaying(false));
    } else {
      vid.pause();
    }
  }, [demo.id, speed, isMuted, isPlaying]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = () => {
    videoRef.current?.requestFullscreen?.().catch(() => {});
  };

  return (
    <div className="video-shell">
      <div className="video-hud-bar">
        <span className="hud-live">
          <span className="brand-dot" style={{ width: 8, height: 8 }} />
          {`${t.liveDemo} // ${demo.id.toUpperCase()}`}
        </span>
        <span className="mono" style={{ color: '#94a3b8' }}>
          {t.keysHint}
        </span>
      </div>

      <div className="video-frame">
        <video
          ref={videoRef}
          key={demo.videoFile}
          src={videoSrc}
          controls
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>

      <div className="video-controls-bar">
        <div className="ctrl-group">
          <button className="ctrl-btn" onClick={togglePlay}>
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            {isPlaying ? t.pause : t.play}
          </button>
          <button className="ctrl-btn" onClick={() => setIsMuted((m) => !m)}>
            {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            {isMuted ? t.muted : t.audio}
          </button>
        </div>

        <div className="ctrl-group">
          {[0.5, 1, 1.5].map((rate) => (
            <button
              key={rate}
              className={`ctrl-btn ${speed === rate ? 'active' : ''}`}
              onClick={() => setSpeed(rate)}
            >
              {rate}x
            </button>
          ))}
          <button className="ctrl-btn" onClick={handleFullscreen} title={t.fullscreenTitle}>
            <Maximize2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
