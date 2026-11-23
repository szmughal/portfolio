'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll choreography. Content is fully visible without JS and under
 * prefers-reduced-motion; motion is only layered on when allowed.
 */
export function ScrollAnimations() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Fade-up reveals
      const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      reveals.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      // 2. Metric count-up
      const counters = gsap.utils.toArray<HTMLElement>('.counter-metric');
      if (counters.length) {
        ScrollTrigger.create({
          trigger: '#metrics',
          start: 'top 90%',
          once: true,
          onEnter: () => {
            counters.forEach((el) => {
              const target = parseFloat(el.dataset.target || '0');
              const suffix = el.dataset.suffix || '';
              const decimals = target % 1 === 0 ? 0 : 1;
              const final = el.textContent;
              const state = { val: 0 };
              gsap.to(state, {
                val: target,
                duration: 1.4,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = state.val.toFixed(decimals) + suffix;
                },
                onComplete: () => {
                  el.textContent = final;
                },
              });
            });
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return null;
}
