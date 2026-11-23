'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { cn } from '@/lib/utils';

export const Header: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll-spy
  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 0.25] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the mobile menu; lock body scroll while it is open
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

  const links = navItems.filter((item) => item.href !== '#hero' && item.href !== '#contact');

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'border-b border-line bg-night/85 backdrop-blur-xl' : 'border-b border-transparent'
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#hero" className="group flex items-center gap-3 rounded-md" aria-label="Saad Zafar — back to top">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-md bg-fg font-display text-[13px] font-bold tracking-tight text-night transition-colors group-hover:bg-signal"
          >
            SZ
          </span>
          <span className="hidden font-display text-[15px] font-medium tracking-tight text-fg sm:inline">Saad Zafar</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative inline-flex min-h-[40px] items-center rounded-full px-4 text-[14px] transition-colors duration-200',
                      isActive ? 'bg-white/[0.06] text-fg' : 'text-fg-muted hover:text-fg'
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
          <span className="hidden items-center gap-2 font-mono text-[12px] text-fg-muted xl:inline-flex">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Available for roles
          </span>
          <a href="#contact" className="btn-primary hidden min-h-[40px] px-5 sm:inline-flex">
            Contact
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-fg-muted lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-night lg:hidden">
          <ul className="shell flex flex-col py-6">
            {navItems.map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[64px] items-center justify-between font-display text-2xl tracking-tight text-fg"
                >
                  {item.label}
                  <span className="font-mono text-xs text-fg-subtle">{String(i).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
