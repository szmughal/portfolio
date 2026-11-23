'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Case study', href: '#case-study' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.href.slice(1))).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActiveId(hit.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2] }
    );
    els.forEach((e) => io.observe(e));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      if (window.scrollY < 200) setActiveId('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-[2px] bg-signal transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />
      <div className="shell flex h-20 items-center justify-between gap-4">
        <a href="#hero" aria-label="Saad Zafar — back to top" className="group flex items-center gap-3 rounded-full">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-full bg-fg font-display text-[13px] font-extrabold tracking-tight text-night transition-colors group-hover:bg-signal"
          >
            SZ
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight text-fg sm:inline">
            Saad Zafar<span className="text-signal">.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0f1013]/80 p-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            {NAV.map((item) => {
              const active = activeId === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'inline-flex min-h-[40px] items-center rounded-full px-4 text-[14px] font-medium transition-colors duration-200',
                      active ? 'bg-signal text-signal-ink' : 'text-fg-muted hover:text-fg'
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-[#0f1013]/80 px-4 py-2.5 font-mono text-[12px] text-fg-muted backdrop-blur-xl xl:inline-flex">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Available
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/[0.1] bg-[#0f1013]/80 text-fg backdrop-blur-xl transition-colors hover:border-fg-muted lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-5rem)] overflow-y-auto bg-night lg:hidden">
          <ul className="shell flex flex-col pb-10 pt-4">
            {NAV.map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[72px] items-center justify-between font-display text-3xl font-bold tracking-tight text-fg"
                >
                  {item.label}
                  <span className="font-mono text-xs font-normal text-fg-subtle">{String(i + 1).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
