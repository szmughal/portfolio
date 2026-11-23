'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Plus } from 'lucide-react';
import { projectsData, type ProjectItem } from '@/data/projects';
import { Section } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

function VisitLink({ project, className }: { project: ProjectItem; className?: string }) {
  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className={cn('btn-primary min-h-[44px] px-5', className)}>
      Visit website
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{project.name} (opens in a new tab)</span>
    </a>
  );
}

export const ProjectsSection: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <Section
      id="work"
      index="05"
      label="Selected work"
      title={
        <>
          Things I&apos;ve <span className="accent text-fg-muted">shipped.</span>
        </>
      }
      intro={`${projectsData.length} live production sites — built, deployed and ranked end-to-end: DNS, SSL, CDN, on-page and off-page SEO, and AEO/GEO.`}
      aside={<p className="hidden font-mono text-[12px] uppercase tracking-[0.1em] text-fg-subtle lg:block">Hover a panel to open it</p>}
    >
      {/* Desktop: expanding panels */}
      <ul className="hidden h-[620px] gap-2 lg:flex">
        {projectsData.map((p, i) => {
          const isActive = active === i;
          return (
            <li
              key={p.id}
              onMouseEnter={() => setActive(i)}
              className="relative overflow-hidden rounded-3xl border border-line bg-panel transition-[flex] duration-500 ease-out"
              style={{ flex: isActive ? '1 1 0%' : '0 0 60px' }}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-expanded={isActive}
                aria-controls={`project-${p.id}`}
                className={cn(
                  'absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-between py-6 text-left',
                  isActive && 'pointer-events-none opacity-0'
                )}
              >
                <span className="font-mono text-[11px] text-fg-subtle">{String(i + 1).padStart(2, '0')}</span>
                <span className="whitespace-nowrap font-display text-lg font-bold tracking-[-0.01em] text-fg [writing-mode:vertical-rl] rotate-180">
                  {p.name}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-fg text-night" aria-hidden="true">
                  <Plus className="h-4 w-4" />
                </span>
              </button>

              <div
                id={`project-${p.id}`}
                aria-hidden={!isActive}
                className={cn(
                  'absolute inset-0 flex w-[min(100%,1100px)] min-w-[620px] flex-col transition-opacity duration-500',
                  isActive ? 'opacity-100 delay-150' : 'pointer-events-none opacity-0'
                )}
              >
                <div className="relative h-[60%] overflow-hidden border-b border-line">
                  <Image
                    src={p.imageUrl}
                    alt={p.imageAlt}
                    fill
                    sizes="720px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-7">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                      <span className="text-signal">{String(i + 1).padStart(2, '0')}</span> · {p.domain}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg">{p.name}</h3>
                    <p className="mt-2 line-clamp-2 max-w-xl text-[15px] leading-relaxed text-fg-muted">{p.description}</p>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <ul className="flex flex-wrap gap-2" aria-label="Services">
                      {p.tags.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {isActive && <VisitLink project={p} className="shrink-0" />}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Mobile / tablet: stacked cards */}
      <ul className="grid gap-12 sm:grid-cols-2 lg:hidden">
        {projectsData.map((p, i) => (
          <li key={p.id} data-reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-panel">
              <Image src={p.imageUrl} alt={p.imageAlt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
            </div>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
              <span className="text-signal">{String(i + 1).padStart(2, '0')}</span> · {p.domain}
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-fg">{p.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services">
              {p.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
            <VisitLink project={p} className="mt-5" />
          </li>
        ))}
      </ul>
    </Section>
  );
};
