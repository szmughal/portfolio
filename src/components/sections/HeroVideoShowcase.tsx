'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function HeroVideoShowcase({ autoPlay = true }: { autoPlay?: boolean } = {}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(15);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlay) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        video.pause();
        setIsPlaying(false);
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);
    return () => mediaQuery.removeEventListener('change', handleMotionChange);
  }, [autoPlay]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    if (video && Number.isFinite(nextTime)) {
      video.currentTime = nextTime;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <figure className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl border border-line bg-panel lg:max-w-none">
      <div
        id="hero-video-container"
        className="relative aspect-square w-full cursor-pointer overflow-hidden bg-night"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src="/hero-showreel.webm?v=3"
          poster="/hero-showreel-poster.png?v=3"
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          aria-label="15-second personal introduction featuring Saad Zafar, enterprise infrastructure uptime, Statement Ops OCR software, 8+ live websites, and SEO/AEO/GEO growth"
          className="block h-full w-full object-cover"
        />
        {!isPlaying && (
          <div className="absolute inset-0 grid place-items-center bg-night/40">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-signal text-signal-ink">
              <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
            </span>
          </div>
        )}
      </div>

      <figcaption className="flex items-center gap-3 border-t border-line px-4 py-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause intro video' : 'Play intro video'}
          className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-signal hover:text-signal"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />}
        </button>
        <div className="relative flex h-6 flex-1 items-center">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-line">
            <div className="h-full bg-signal" style={{ width: `${progressPct}%` }} />
          </div>
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={Math.min(currentTime, duration)}
            onChange={handleSeek}
            aria-label="Seek intro video"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>
        <span className="shrink-0 font-mono text-[12px] tabular-nums text-fg-subtle">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </figcaption>
    </figure>
  );
}
