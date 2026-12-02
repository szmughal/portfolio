import React from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowDown, FileDown } from 'lucide-react';
import { personalData } from '@/data/personal';
import { IntroVideoButton } from './IntroVideoButton';

const TICKER = [
  'Cisco Networks',
  'Odoo ERP',
  'Python OCR',
  'Active Directory',
  'Google Workspace',
  'Symantec SEPM',
  'PostgreSQL',
  'Metabase BI',
  'QuickBooks Automation',
  'Technical SEO',
  'AEO / GEO',
  'Hybrid Backups',
];

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Concentric rings + glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[46%] h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
        <div className="absolute left-1/2 top-[46%] h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]" />
        <div className="absolute left-1/2 top-[46%] h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
        <div className="absolute left-1/2 top-[40%] h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/[0.06] blur-[120px]" />
        <span className="absolute left-[14%] top-[30%] h-2.5 w-2.5 rounded-full bg-signal" />
        <span className="absolute right-[18%] top-[22%] h-1.5 w-1.5 rounded-full bg-fg-subtle" />
      </div>

      <div className="relative flex min-h-[100svh] flex-col">
        {/* Name + portrait stage */}
        <div className="relative flex flex-1 items-end justify-center pt-28">
          <h1 id="hero-heading" className="sr-only">
            Saad Zafar — IT Manager, enterprise infrastructure and automation
          </h1>
          <p
            aria-hidden="true"
            data-hero-name
            className="metal-text pointer-events-none absolute inset-x-0 top-[38%] -translate-y-1/2 select-none whitespace-nowrap text-center font-display text-[15.5vw] font-black leading-none tracking-[-0.065em] sm:top-[42%]"
          >
            SAAD ZAFAR
          </p>
          <div
            data-hero-portrait
            className="relative z-10 w-[min(86vw,440px)] sm:w-[min(52vw,500px)] [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
          >
            <Image
              src="/saad-zafar-cutout.webp"
              alt={personalData.portraitAlt}
              width={935}
              height={1024}
              priority
              sizes="(min-width: 640px) 500px, 86vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="shell relative z-20 -mt-16 pb-10 sm:-mt-24">
          <div className="grid items-end gap-8 md:grid-cols-2">
            <div data-reveal>
              <p className="font-display text-3xl font-bold tracking-[-0.03em] text-fg sm:text-[2.5rem]">
                IT <span className="accent text-[1.1em] text-fg-muted">Manager</span>
              </p>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-fg-muted sm:text-base">
                Enterprise infrastructure, ERP and automation — 8+ years keeping banking and manufacturing
                operations online.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end" data-reveal>
              <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-fg-muted">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                Available for IT leadership roles
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <IntroVideoButton />
                <a href="#work" className="btn-primary">
                  Explore work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/Saad_Zafar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <FileDown className="h-4 w-4 text-signal" aria-hidden="true" />
                  Download CV
                </a>
                <a href="#contact" className="btn-ghost">
                  Let&apos;s talk
                </a>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle sm:text-[12px]">
            <span>{personalData.coordinates}</span>
            <a href="#about" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
              Scroll to explore
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="marquee relative overflow-hidden border-y border-line bg-panel py-5" aria-label="Core technologies">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= TICKER.length ? 'true' : undefined}
              className="flex items-center gap-10 font-display text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl"
            >
              {i % 3 === 1 ? <span className="accent text-fg-muted">{t}</span> : t}
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

