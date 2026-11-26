import React from 'react';
import { experienceData } from '@/data/experience';
import { Section } from '@/components/ui/Section';

const startYear = (period: string) => period.match(/\d{4}/)?.[0] ?? '';

export const ExperienceSection: React.FC = () => {
  return (
    <Section
      id="experience"
      index="06"
      label="Experience"
      title={
        <>
          The <span className="accent text-fg-muted">journey.</span>
        </>
      }
      intro="From field support on Standard Chartered ATMs to running the whole IT function — scroll to follow the line."
    >
      <div className="relative">
        {/* Rail */}
        <div aria-hidden="true" className="absolute bottom-16 left-[7px] top-3 w-px bg-line md:left-[calc(33.333%+7px)]">
          <div id="timeline-fill" className="h-full w-full origin-top bg-signal" />
        </div>
      <ol className="relative">

        {experienceData.map((job, i) => {
          const year = startYear(job.period);
          const repeat = i > 0 && startYear(experienceData[i - 1].period) === year;
          return (
          <li key={job.id} className="relative grid gap-4 pb-16 pl-10 md:grid-cols-3 md:gap-0 md:pl-0" data-reveal>
            <div className="md:pr-14 md:text-right">
              {repeat ? (
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-fg-subtle md:pt-3">also {year}</p>
              ) : (
                <p className="metal-text font-display text-6xl font-black leading-none tracking-[-0.06em] sm:text-7xl lg:text-8xl">
                  {year}
                </p>
              )}
            </div>

            <span
              aria-hidden="true"
              className={`absolute left-0 top-3 h-[15px] w-[15px] rounded-full border-2 md:left-[33.333%] ${
                job.isCurrent ? 'border-signal bg-signal shadow-[0_0_0_6px_rgba(194,242,107,0.15)]' : 'border-fg-subtle bg-night'
              }`}
            />

            <article className="min-w-0 rounded-3xl border border-line bg-panel p-6 sm:p-8 md:col-span-2 md:ml-14">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-fg-subtle">{job.period}</p>
                {job.isCurrent && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-dim px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-signal">
                    <span className="status-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    Current
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] text-fg">{job.role}</h3>
              <p className="mt-1.5 text-[15px] text-fg-muted">
                {job.company} <span className="text-fg-subtle">· {job.location}</span>
              </p>
              <ul className="mt-5 space-y-2.5">
                {job.bulletPoints.map((b) => (
                  <li key={b.slice(0, 32)} className="relative pl-5 text-[15px] leading-relaxed text-fg-muted">
                    <span className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          </li>
          );
        })}
      </ol>
      </div>
    </Section>
  );
};
