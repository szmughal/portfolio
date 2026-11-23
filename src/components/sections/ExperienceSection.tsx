import React from 'react';
import { experienceData } from '@/data/experience';
import { Section } from '@/components/ui/Section';

export const ExperienceSection: React.FC = () => {
  return (
    <Section
      id="experience"
      index="05"
      label="Experience"
      title={
        <>
          Eight years, <span className="text-fg-subtle">from bank ATMs to running the whole IT function.</span>
        </>
      }
    >
      <ol className="border-b border-line">
        {experienceData.map((job) => (
          <li key={job.id} className="grid gap-4 border-t border-line py-10 lg:grid-cols-12 lg:gap-10" data-reveal>
            <div className="flex items-center gap-3 lg:col-span-3 lg:flex-col lg:items-start">
              <p className="font-mono text-[13px] text-fg-muted">{job.period}</p>
              {job.isCurrent && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-dim px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-signal">
                  <span className="status-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                  Current
                </span>
              )}
            </div>
            <div className="lg:col-span-4">
              <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-fg sm:text-[1.375rem]">
                {job.role}
              </h3>
              <p className="mt-2 text-[15px] text-fg-muted">
                {job.company} <span className="text-fg-subtle">· {job.location}</span>
              </p>
            </div>
            <ul className="space-y-3 lg:col-span-5">
              {job.bulletPoints.map((b) => (
                <li key={b.slice(0, 32)} className="relative pl-5 text-[15px] leading-relaxed text-fg-muted">
                  <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-fg-subtle" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
};
