import React from 'react';
import Image from 'next/image';
import { personalData } from '@/data/personal';
import { Section } from '@/components/ui/Section';

export const AboutSection: React.FC = () => {
  return (
    <Section
      id="about"
      index="01"
      label="Profile"
      title={
        <>
          Bridging core infrastructure stability with{' '}
          <span className="text-fg-subtle">high&#8209;ROI automation.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <figure className="lg:col-span-3" data-reveal>
          <div className="relative aspect-[935/1024] w-full max-w-[320px] overflow-hidden rounded-2xl border border-line bg-panel">
            <Image
              src={personalData.portraitUrl}
              alt={personalData.portraitAlt}
              fill
              sizes="(min-width: 1024px) 280px, 320px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-4 font-mono text-[12px] leading-relaxed text-fg-subtle">
            Saad Zafar
            <br />
            Karachi, Pakistan
          </figcaption>
        </figure>

        <div className="lg:col-span-9" data-reveal>
          <div className="grid gap-8 text-base leading-relaxed text-fg-muted sm:text-[17px] md:grid-cols-2 md:gap-10">
            <p className="text-lg leading-relaxed text-fg sm:text-xl md:col-span-2 md:max-w-3xl">
              {personalData.bioParagraphs[0]}
            </p>
            {personalData.bioParagraphs.slice(1).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <p className="eyebrow mb-4">Core stack</p>
            <ul className="flex flex-wrap gap-2">
              {personalData.techTags.map((tag) => (
                <li key={tag.label} className="chip">
                  {tag.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};
