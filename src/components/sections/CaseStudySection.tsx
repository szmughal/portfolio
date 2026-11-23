import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { caseStudyData } from '@/data/caseStudy';
import { Section } from '@/components/ui/Section';

export const CaseStudySection: React.FC = () => {
  const { showcase, phases } = caseStudyData;

  return (
    <Section
      id="case-study"
      index="03"
      label="Case study"
      className="bg-panel"
      title={
        <>
          Statement Ops: <span className="text-fg-subtle">45 minutes of bookkeeping, down to six.</span>
        </>
      }
      intro={caseStudyData.subtitle}
    >
      {/* Before / after */}
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3" data-reveal>
        <div className="bg-panel p-6 sm:p-8">
          <p className="eyebrow">Before — manual entry</p>
          <p className="mt-4 font-display text-5xl font-medium tracking-[-0.04em] text-fg-muted line-through decoration-danger/70 decoration-2 sm:text-6xl">
            45<span className="text-2xl"> min</span>
          </p>
          <div className="mt-6 h-1.5 w-full rounded-full bg-fg-subtle/40" aria-hidden="true" />
        </div>
        <div className="bg-panel p-6 sm:p-8">
          <p className="eyebrow">After — Statement Ops</p>
          <p className="mt-4 font-display text-5xl font-medium tracking-[-0.04em] text-fg sm:text-6xl">
            6.2<span className="text-2xl"> min</span>
          </p>
          <div className="mt-6 h-1.5 w-full rounded-full bg-line" aria-hidden="true">
            <div className="h-full w-[14%] rounded-full bg-signal" />
          </div>
        </div>
        <div className="flex flex-col justify-between bg-signal p-6 text-signal-ink sm:p-8">
          <p className="font-mono text-eyebrow uppercase">Per batch</p>
          <p className="mt-4 font-display text-6xl font-semibold tracking-[-0.05em] sm:text-7xl">
            −85%
          </p>
          <p className="mt-2 text-sm font-medium">time spent on data entry</p>
        </div>
      </div>

      {/* Pipeline */}
      <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        {phases.map((phase, i) => (
          <li key={phase.phase} className="border-t border-line pt-6" data-reveal>
            <p className="font-mono text-sm text-signal">
              {String(i + 1).padStart(2, '0')}{' '}
              <span className="text-fg-subtle">/ {phase.phase.split('// ')[1]?.toLowerCase()}</span>
            </p>
            <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.015em] text-fg">{phase.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{phase.description}</p>
            <p className="mt-5 font-mono text-[12px] text-fg-subtle">{phase.metrics}</p>
          </li>
        ))}
      </ol>

      {/* Product shot */}
      <div className="mt-20 grid items-center gap-10 lg:grid-cols-12" data-reveal>
        <figure className="overflow-hidden rounded-2xl border border-line-strong bg-night lg:col-span-8">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" aria-hidden="true" />
            <span className="ml-3 truncate font-mono text-[12px] text-fg-subtle">{showcase.documentLabel}</span>
          </div>
          <Image
            src={showcase.imageUrl}
            alt={showcase.imageAlt}
            width={1024}
            height={726}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="block h-auto w-full"
          />
        </figure>
        <div className="lg:col-span-4">
          <p className="eyebrow">What it does</p>
          <ul className="mt-5 space-y-4">
            {showcase.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-fg">
                <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-[12px] text-fg-subtle">
            In production at Enter and Post LLC · Python · OCR
          </p>
        </div>
      </div>
    </Section>
  );
};
