'use client';

import React, { useRef } from 'react';
import { Play, X } from 'lucide-react';
import { HeroVideoShowcase } from './HeroVideoShowcase';

/** Round play button that opens the 13.5s intro reel in a native modal dialog. */
export function IntroVideoButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => {
    dialogRef.current?.querySelector('video')?.pause();
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          dialogRef.current?.showModal();
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            dialogRef.current?.querySelector('video')?.play().catch(() => {});
          }
        }}
        className="group inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-full text-sm font-medium text-fg"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-fg text-night transition-colors duration-200 group-hover:bg-signal">
          <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
        </span>
        Watch intro <span className="font-mono text-[12px] text-fg-subtle">0:13</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Intro video"
        onClick={(e) => e.target === dialogRef.current && close()}
        onCancel={() => dialogRef.current?.querySelector('video')?.pause()}
        className="w-[min(92vw,560px,calc(100dvh-120px))] rounded-3xl bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <button
            type="button"
            onClick={close}
            aria-label="Close video"
            className="absolute right-3 top-3 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-night/80 text-fg ring-1 ring-white/15 transition-colors hover:bg-night"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <HeroVideoShowcase autoPlay={false} />
        </div>
      </dialog>
    </>
  );
}
