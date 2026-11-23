import React from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { personalData } from '@/data/personal';
import { metricsData } from '@/data/metrics';
import { HeroVideoShowcase } from './HeroVideoShowcase';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="page-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hairline-grid pointer-events-none absolute inset-0" />

      <div className="shell relative pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pt-40">
        {/* Meta row */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-line pb-5" data-reveal>
          <p className="eyebrow inline-flex items-center gap-2.5 text-fg-muted">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Open to enterprise IT leadership &amp; advisory
          </p>
          <p className="eyebrow">{personalData.coordinates}</p>
        </div>

        <div className="mt-12 grid items-end gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8" data-reveal>
            <p className="mb-6 font-mono text-sm text-fg-muted">
              Saad Zafar <span className="text-fg-subtle">/</span> IT Manager
            </p>
            <h1
              id="hero-heading"
              className="font-display text-[2.75rem] font-medium leading-[0.98] tracking-[-0.045em] text-fg sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem]"
            >
              Infrastructure that stays&nbsp;up.{' '}
              <span className="text-fg-subtle">Automation that pays&nbsp;back.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
              8+ years running enterprise networks, ERP and cloud operations across tier-1 banking and
              manufacturing — and building the in-house tools that take manual work off the table, like an
              OCR pipeline that cut accounting entry time by 85%.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn-primary">
                Start a conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#case-study" className="btn-ghost">
                Read the case study
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4" data-reveal>
            <HeroVideoShowcase />
          </div>
        </div>

        {/* Metrics strip */}
        <dl id="metrics" className="mt-20 grid grid-cols-2 border-t border-line lg:mt-24 lg:grid-cols-4">
          {metricsData.map((m, i) => (
            <div
              key={m.id}
              data-reveal
              className={[
                'flex flex-col gap-3 py-8 pr-4 sm:py-10',
                i % 2 === 1 ? 'border-l border-line pl-5 sm:pl-8' : '',
                i >= 2 ? 'border-t border-line lg:border-t-0' : '',
                i === 2 ? 'lg:border-l lg:pl-8' : '',
              ].join(' ')}
            >
              <dt className="order-2 text-sm leading-snug text-fg-muted">
                <span className="block font-medium text-fg">{m.label}</span>
                <span className="mt-1 hidden sm:block">{m.description}</span>
              </dt>
              <dd className="order-1 font-display text-5xl font-medium tracking-[-0.04em] text-fg sm:text-6xl">
                <span className="counter-metric tabular-nums" data-target={m.targetNumber} data-suffix={m.suffix}>
                  {m.value}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        {/* Trusted strip */}
        <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-10" data-reveal>
          <p className="eyebrow shrink-0">Trusted in production at</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {personalData.trustedOrgs.map((org) => (
              <li key={org} className="font-display text-lg tracking-tight text-fg-muted">
                {org}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
