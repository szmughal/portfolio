'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll choreography. Everything renders in its final state without JS and
 * under prefers-reduced-motion; motion is layered on only when allowed.
 */
export function ScrollAnimations() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Hero entrance + parallax
      gsap.from('[data-hero-name]', { yPercent: 18, opacity: 0, duration: 1.2, ease: 'power3.out' });
      gsap.from('[data-hero-portrait]', { y: 60, opacity: 0, duration: 1.2, delay: 0.15, ease: 'power3.out' });
      gsap.to('[data-hero-name]', {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      // Fade-up reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      // Timeline rail fills as you scroll
      const fill = document.getElementById('timeline-fill');
      if (fill) {
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: fill.parentElement, start: 'top 70%', end: 'bottom 70%', scrub: 0.4 },
          }
        );
      }
    });

    // Horizontal "proud moments" strip — pinned on desktop only
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
      const section = document.querySelector<HTMLElement>('[data-hscroll]');
      const track = section?.querySelector<HTMLElement>('[data-hscroll-track]');
      const bar = section?.querySelector<HTMLElement>('[data-hscroll-progress]');
      if (!section || !track) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar) bar.style.width = `${self.progress * 100}%`;
          },
        },
      });
    });

    // Re-measure trigger positions once fonts/images settle the layout.
    let lastHeight = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - lastHeight) > 2) {
          lastHeight = h;
          ScrollTrigger.refresh();
        }
      }, 150);
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);

  return null;
}
