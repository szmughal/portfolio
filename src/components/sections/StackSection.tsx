'use client';

import React, { useState } from 'react';
import { stackElements, stackFamilies } from '@/data/stack';
import { Section } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

// Tile tone per family, light → dark (text colour chosen for ≥4.5:1 contrast).
const TONES = [
  { bg: '#ECEDEF', fg: '#080808' },
  { bg: '#CDD0D5', fg: '#080808' },
  { bg: '#A9ADB5', fg: '#080808' },
  { bg: '#858A94', fg: '#080808' },
  { bg: '#4E535C', fg: '#EDEEF0' },
  { bg: '#30343B', fg: '#EDEEF0' },
  { bg: '#1C1F24', fg: '#EDEEF0' },
];

export const StackSection: React.FC = () => {
  const [family, setFamily] = useState<string | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const toneFor = (fam: string) => TONES[stackFamilies.findIndex((f) => f.id === fam)] ?? TONES[6];
  const focused = active !== null ? stackElements[active] : null;

  return (
    <Section
      id="stack"
      index="03"
      label="Stack"
      title={
        <>
          The periodic table <span className="accent text-fg-muted">of my stack.</span>
        </>
      }
      intro={`${stackElements.length} elements in ${stackFamilies.length} families. Hover or focus a tile for detail, or pick a family to light it up.`}
    >
      <div role="group" aria-label="Highlight a family" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {stackFamilies.map((f) => {
          const on = family === f.id;
          const tone = toneFor(f.id);
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFamily(on ? null : f.id)}
              className={cn(
                'inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-sm transition-colors duration-200',
                on ? 'border-signal bg-signal text-signal-ink' : 'border-line-strong text-fg-muted hover:border-fg-muted hover:text-fg'
              )}
            >
              <span aria-hidden="true" className="h-3 w-3 rounded-[4px] ring-1 ring-white/20" style={{ background: tone.bg }} />
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:col-span-9 lg:grid-cols-8">
          {stackElements.map((el, i) => {
            const tone = toneFor(el.family);
            const dim = family !== null && family !== el.family;
            return (
              <li key={el.symbol}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-label={`${el.name}: ${el.note}`}
                  className={cn(
                    'relative flex aspect-square w-full cursor-pointer flex-col justify-between rounded-xl p-2 text-left transition-[opacity,transform,box-shadow] duration-300 sm:p-2.5',
                    dim ? 'opacity-20' : 'opacity-100',
                    active === i && 'ring-2 ring-signal ring-offset-2 ring-offset-night'
                  )}
                  style={{ background: tone.bg, color: tone.fg }}
                >
                  <span className="font-mono text-[10px] opacity-80">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-2xl font-extrabold leading-none tracking-[-0.03em] sm:text-[1.75rem]">
                    {el.symbol}
                  </span>
                  <span className="truncate text-[10px] font-medium leading-tight opacity-95">{el.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <aside
          aria-live="polite"
          className="flex min-h-[220px] flex-col justify-between rounded-3xl border border-line bg-panel p-6 lg:col-span-3 lg:sticky lg:top-28 lg:h-[340px]"
        >
          {focused ? (
            <>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-signal">
                  {stackFamilies.find((f) => f.id === focused.family)?.label}
                </p>
                <p className="mt-6 font-display text-7xl font-black tracking-[-0.05em] text-fg">{focused.symbol}</p>
                <p className="mt-2 font-display text-xl font-bold text-fg">{focused.name}</p>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{focused.note}</p>
            </>
          ) : (
            <div className="m-auto text-center">
              <p className="accent text-3xl text-fg">Pick an element</p>
              <p className="mt-2 text-sm text-fg-subtle">Hover, tap or tab through the table.</p>
            </div>
          )}
        </aside>
      </div>
    </Section>
  );
};
