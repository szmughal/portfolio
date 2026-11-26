'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { personalData } from '@/data/personal';
import { Eyebrow, headingClass } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

const FACTS = [
  { k: 'Based in', v: 'Karachi, Pakistan' },
  { k: 'Role', v: 'IT Manager · Enter and Post LLC' },
  { k: 'Experience', v: '8+ years · since 2018' },
  { k: 'Education', v: 'MCS, University of Karachi' },
  { k: 'Focus', v: 'Infra · ERP · Automation' },
];

function Barcode() {
  const bars = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2];
  return (
    <div aria-hidden="true" className="flex h-9 items-stretch gap-[2px]">
      {bars.map((w, i) => (
        <span key={i} className="bg-night" style={{ width: w * 1.5 }} />
      ))}
    </div>
  );
}

function IdBadge() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center">
      {/* Lanyard */}
      <div aria-hidden="true" className="flex flex-col items-center">
        <div className="h-24 w-7 bg-[repeating-linear-gradient(180deg,#1b1d22_0_10px,#22252b_10px_20px)] shadow-inner" />
        <div className="h-5 w-10 rounded-b-md rounded-t-sm border border-white/10 bg-gradient-to-b from-[#9aa0aa] to-[#4c515a]" />
      </div>

      <div className="sway flip-scene -mt-1 w-[280px] sm:w-[300px]">
        <div
          className={cn('flip-card relative aspect-[300/430]', flipped && 'is-flipped')}
          onMouseEnter={() => setFlipped(true)}
          onMouseLeave={() => setFlipped(false)}
        >
          {/* Front */}
          <div className="flip-face absolute inset-0 overflow-hidden rounded-[22px] bg-[#f4f3ef] text-night shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
            <div className="flex items-center gap-3 bg-night px-5 py-4 text-fg">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-fg font-display text-[11px] font-extrabold text-night">
                SZ
              </span>
              <div className="leading-tight">
                <p className="font-display text-[13px] font-bold tracking-[0.04em]">STAFF ID</p>
                <p className="font-mono text-[10px] text-fg-subtle">IT Operations · 2026</p>
              </div>
              <span className="ml-auto h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            </div>
            <div className="flex flex-col items-center px-5 pt-5">
              <div className="relative h-[150px] w-[124px] overflow-hidden rounded-xl border-[3px] border-night bg-[#d9dade]">
                <Image
                  src={personalData.portraitUrl}
                  alt=""
                  fill
                  sizes="124px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-4 font-display text-lg font-extrabold tracking-[0.02em]">SAAD ZAFAR</p>
              <p className="text-[13px] text-[#4b4f57]">IT Manager</p>
              <div className="mt-4 grid w-full grid-cols-3 border-t border-dashed border-[#c9cacf] pt-3 text-center">
                {[
                  ['ID No.', 'SZ-0008'],
                  ['Dept.', 'Infra'],
                  ['Since', '2018'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#6b6f78]">{k}</p>
                    <p className="mt-0.5 font-display text-[13px] font-bold">{v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex w-full items-center justify-between">
                <Barcode />
                <span aria-hidden="true" className="h-8 w-8 rounded-full bg-gradient-to-br from-[#e6e7ea] to-[#9a9ea6]" />
              </div>
            </div>
          </div>

          {/* Back */}
          <div className="flip-face flip-back absolute inset-0 flex flex-col overflow-hidden rounded-[22px] bg-night p-6 text-fg ring-1 ring-white/10">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-signal">On the record</p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-fg-muted">
              {['Cisco CCNA curriculum', 'Standard Chartered baseline', 'Soneri Bank SLA support', 'Odoo ERP administrator', 'Google Workspace admin', 'Symantec SEPM console'].map((c) => (
                <li key={c} className="flex items-center gap-2.5">
                  <span className="h-1 w-1 rounded-full bg-signal" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="accent mt-auto text-2xl leading-tight text-fg">“Uptime is a feature.”</p>
            <p className="mt-3 font-mono text-[10px] text-fg-subtle">If found, email {personalData.email}</p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle transition-colors hover:text-fg"
      >
        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
        {flipped ? 'Show front' : 'Flip the badge'}
      </button>
    </div>
  );
}

export const AboutSection: React.FC = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative">
      <div className="shell py-24 sm:py-32">
        <div className="grid items-center gap-14 sm:gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5" data-reveal>
            <Eyebrow index="01" label="About" />
            <h2 id="about-heading" className={cn(headingClass, 'mt-6')}>
              Hi, I&apos;m <span className="accent text-signal">Saad.</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-fg sm:text-xl">{personalData.bioParagraphs[0]}</p>
            <p className="mt-5 text-base leading-relaxed text-fg-muted">{personalData.bioParagraphs[2]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Get in touch
              </a>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4" data-reveal>
            <IdBadge />
          </div>

          <div className="min-w-0 lg:col-span-3" data-reveal>
            <p className="eyebrow">Quick facts</p>
            <dl className="mt-5 border-t border-line">
              {FACTS.map((f) => (
                <div key={f.k} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                  <dt className="text-sm text-fg-subtle">{f.k}</dt>
                  <dd className="text-right text-sm font-medium text-fg">{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="accent mt-8 text-[1.75rem] leading-tight text-fg">
              “From the patch panel to the P&amp;L.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
