import React from 'react';
import { skillsData } from '@/data/skills';
import { Section } from '@/components/ui/Section';

export const SkillsSection: React.FC = () => {
  return (
    <Section
      id="skills"
      index="02"
      label="Capabilities"
      title="Six disciplines, one operator."
      intro="From the patch panel to the P&L: the systems I run day to day, and the automation I build on top of them."
    >
      <ol className="border-b border-line">
        {skillsData.map((skill, i) => (
          <li
            key={skill.id}
            data-reveal
            className="group grid gap-4 border-t border-line py-8 transition-colors duration-300 hover:bg-white/[0.015] sm:py-10 lg:grid-cols-12 lg:gap-10"
          >
            <span className="font-mono text-sm text-fg-subtle transition-colors group-hover:text-signal lg:col-span-3">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="lg:col-span-5">
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-fg sm:text-[1.75rem]">
                {skill.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${skill.title} tools`}>
                {skill.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[15px] leading-relaxed text-fg-muted sm:text-base lg:col-span-4">{skill.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
};
