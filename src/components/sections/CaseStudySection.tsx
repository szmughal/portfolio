import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { caseStudyData } from '@/data/caseStudy';
import { Eyebrow } from '@/components/ui/Section';

export const CaseStudySection: React.FC = () => {
  const { showcase, phases } = caseStudyData;

  return (
    <section id="case-study" aria-labelledby="case-study-heading" className="relative overflow-hidden border-y border-line bg-[#0b0c0e]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-32 h-[700px] w-[700px] -translate-x-1/2 rounded-full border border-white/[0.04]" />
        <div className="absolute left-1/2 top-48 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-white/[0.05]" />
      </div>

      <div className="shell relative py-24 sm:py-32">
        <div className="flex flex-col items-center text-center" data-reveal>
          <Eyebrow index="04" label="Case study / built in-house" />
          <p
            aria-hidden="true"
            className="metal-text mt-10 select-none font-display text-[18vw] font-black uppercase leading-[0.85] tracking-[-0.06em] lg:text-[12.5rem]"
          >
            Automate<span className="text-signal [-webkit-text-fill-color:#C2F26B]">.</span>
          </p>
          <h2 id="case-study-heading" className="mt-6 max-w-2xl font-display text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl">
            Statement Ops — <span className="accent text-fg-muted">45 minutes of bookkeeping, down to six.</span>
          </h2>
        </div>

        {/* Featured split */}
        <div className="mt-14 grid items-center gap-10 sm:mt-20 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5" data-reveal>
            <div className="h-px w-full bg-gradient-to-r from-signal/70 to-transparent" aria-hidden="true" />
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle sm:text-[12px]">
              <span className="text-signal">01.</span> Key achievement · Enter and Post LLC
            </p>
            <h3 className="mt-4 font-display text-3xl font-black uppercase tracking-[-0.03em] text-fg sm:mt-5 sm:text-5xl">Statement Ops</h3>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted sm:text-[12px]">Financial extraction engine</p>
            <p className="mt-5 text-[15px] leading-relaxed text-fg-muted sm:mt-6 sm:text-base">{caseStudyData.subtitle}</p>
            <ul className="mt-6 space-y-3">
              {showcase.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[14px] leading-relaxed text-fg sm:text-[15px]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                  <span className="min-w-0 break-words">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-7" data-reveal>
            <figure className="w-full max-w-full overflow-hidden rounded-2xl border border-line-strong bg-night shadow-[0_40px_120px_-40px_rgba(194,242,107,0.25)]">
              <div className="flex min-w-0 items-center gap-2 border-b border-line px-3.5 py-2.5 sm:px-4 sm:py-3">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
                <span className="ml-2 min-w-0 flex-1 truncate font-mono text-[11px] text-fg-subtle sm:ml-3 sm:text-[12px]">{showcase.documentLabel}</span>
              </div>
              <Image
                src={showcase.imageUrl}
                alt={showcase.imageAlt}
                width={1024}
                height={726}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="block h-auto w-full"
              />
            </figure>
          </div>
        </div>

        {/* Numbers */}
        <dl className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:mt-16 sm:grid-cols-3" data-reveal>
          <div className="bg-[#0b0c0e] p-6 sm:p-9">
            <dt className="eyebrow">Before · manual entry</dt>
            <dd className="mt-3 font-display text-5xl font-black tracking-[-0.05em] text-fg-subtle line-through decoration-danger/70 decoration-[3px] sm:mt-4 sm:text-6xl">
              45<span className="text-2xl font-bold"> min</span>
            </dd>
          </div>
          <div className="bg-[#0b0c0e] p-6 sm:p-9">
            <dt className="eyebrow">After · Statement Ops</dt>
            <dd className="mt-3 font-display text-5xl font-black tracking-[-0.05em] text-fg sm:mt-4 sm:text-6xl">
              6.2<span className="text-2xl font-bold"> min</span>
            </dd>
          </div>
          <div className="bg-signal p-6 text-signal-ink sm:p-9">
            <dt className="font-mono text-eyebrow uppercase">Time saved per batch</dt>
            <dd className="mt-3 font-display text-5xl font-black tracking-[-0.05em] sm:mt-4 sm:text-7xl">−85%</dd>
          </div>
        </dl>

        {/* Pipeline */}
        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {phases.map((phase, i) => (
            <li key={phase.phase} className="border-t border-line pt-6" data-reveal>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-fg-subtle">
                <span className="text-signal">0{i + 1} /</span> {phase.phase.split('// ')[1]}
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-fg">
                {['Ingest', 'Reconcile', 'Export'][i]}
                <span className="accent text-fg-muted"> — {phase.title.toLowerCase()}</span>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{phase.description}</p>
              <p className="mt-5 font-mono text-[12px] text-fg-subtle">{phase.metrics}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
