'use client';

import React, { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { skillsData } from '@/data/skills';
import { Eyebrow } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

export const SkillsSection: React.FC = () => {
  const [open, setOpen] = useState<string | null>(skillsData[0].id);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative">
      <div className="shell py-24 sm:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between" data-reveal>
          <Eyebrow index="02" label="The toolkit / what I run" />
          <h2
            id="skills-heading"
            className="metal-text text-right font-display text-[3.25rem] font-black uppercase leading-[0.88] tracking-[-0.04em] [word-spacing:0.14em] sm:text-[6rem] lg:text-[8rem]"
          >
            What I
            <br />
            can do
          </h2>
        </div>

        <ul className="mt-14 border-t border-line">
          {skillsData.map((skill, i) => {
            const isOpen = open === skill.id;
            const panelId = `skill-panel-${skill.id}`;
            return (
              <li key={skill.id} className="border-b border-line" data-reveal>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : skill.id)}
                    className="group grid w-full cursor-pointer grid-cols-[3rem_1fr_auto] items-center gap-4 py-7 text-left sm:grid-cols-[6rem_1fr_auto] sm:py-9"
                  >
                    <span className="font-mono text-sm text-fg-subtle">{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={cn(
                        'font-display text-xl font-extrabold uppercase tracking-[-0.01em] transition-colors duration-200 sm:text-3xl',
                        isOpen ? 'text-signal' : 'text-fg group-hover:text-signal'
                      )}
                    >
                      {skill.title}
                    </span>
                    <ArrowDownRight
                      aria-hidden="true"
                      className={cn(
                        'h-6 w-6 text-signal transition-transform duration-300',
                        isOpen ? 'rotate-[-90deg]' : 'rotate-0'
                      )}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-label={skill.title}
                  hidden={!isOpen}
                  className={cn(!isOpen && '!hidden', 'grid gap-6 pb-10 pl-[calc(3rem+1rem)] sm:grid-cols-12 sm:pl-[calc(6rem+1rem)]')}
                >
                  <p className="text-base leading-relaxed text-fg-muted sm:col-span-7 sm:text-lg">{skill.description}</p>
                  <ul className="flex flex-wrap content-start gap-2 sm:col-span-5 sm:justify-end">
                    {skill.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
