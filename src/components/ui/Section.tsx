import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

export function Eyebrow({ index, label }: { index: string; label: string }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      <span className="text-signal">{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
      {label}
    </p>
  );
}

export const headingClass =
  'font-display text-[2.5rem] font-bold leading-[0.98] tracking-[-0.045em] text-fg sm:text-6xl lg:text-[4.5rem]';

/** Section shell: rule-line eyebrow, oversized heading (with optional serif accent), then content. */
export function Section({ id, index, label, title, intro, aside, className, innerClassName, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn('relative', className)}>
      <div className={cn('shell py-24 sm:py-32', innerClassName)}>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between" data-reveal>
          <div className="max-w-4xl">
            <Eyebrow index={index} label={label} />
            <h2 id={`${id}-heading`} className={cn(headingClass, 'mt-6')}>
              {title}
            </h2>
            {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">{intro}</p>}
          </div>
          {aside}
        </div>
        <div className="mt-14 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
