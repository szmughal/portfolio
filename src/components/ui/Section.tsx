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
  children: React.ReactNode;
}

/**
 * Editorial section shell: a hairline rule, a numbered label column and an
 * oversized heading, followed by full-width content.
 */
export function Section({ id, index, label, title, intro, aside, className, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn('border-t border-line', className)}>
      <div className="shell py-20 sm:py-28 lg:py-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          <p className="eyebrow pt-2 lg:col-span-3">
            <span className="text-signal">{index}</span>
            <span aria-hidden="true"> — </span>
            {label}
          </p>
          <div className="lg:col-span-9">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2
                id={headingId}
                className="max-w-4xl font-display text-[2.25rem] font-medium leading-[1.04] tracking-[-0.035em] text-fg sm:text-5xl lg:text-[3.75rem]"
              >
                {title}
              </h2>
              {aside}
            </div>
            {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">{intro}</p>}
          </div>
        </div>
        <div className="mt-14 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
