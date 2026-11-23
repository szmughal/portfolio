import React from 'react';
import { educationData } from '@/data/education';
import { Section } from '@/components/ui/Section';

export const EducationSection: React.FC = () => {
  return (
    <Section id="credentials" index="06" label="Credentials" title="Education & certification.">
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {educationData.map((item) => (
          <li key={item.id} className="flex flex-col bg-night p-6 sm:p-8" data-reveal>
            <p className="font-mono text-[12px] uppercase tracking-wider text-signal">{item.badge}</p>
            <h3 className="mt-6 font-display text-lg font-medium leading-snug tracking-[-0.01em] text-fg">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-fg-muted">
              {item.institution} <span className="text-fg-subtle">· {item.location}</span>
            </p>
            <p className="mt-5 text-sm leading-relaxed text-fg-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
