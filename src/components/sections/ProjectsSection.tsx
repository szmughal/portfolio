'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projectsData, type ProjectCategory } from '@/data/projects';
import { Section } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

const FILTERS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'website', label: 'Websites' },
  { id: 'on-page', label: 'On-page SEO' },
  { id: 'off-page', label: 'Off-page SEO' },
  { id: 'social', label: 'Social content' },
];

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projectsData.length };
    projectsData.forEach((p) => p.categories.forEach((cat) => (c[cat] = (c[cat] ?? 0) + 1)));
    return c;
  }, []);

  const visible = filter === 'all' ? projectsData : projectsData.filter((p) => p.categories.includes(filter));

  return (
    <Section
      id="work"
      index="04"
      label="Selected work"
      title={
        <>
          {projectsData.length} live sites, <span className="text-fg-subtle">shipped and ranked.</span>
        </>
      }
      intro="Production websites built, deployed and maintained end-to-end — DNS, SSL, CDN, on-page and off-page SEO, and AEO/GEO."
    >
      <div role="group" aria-label="Filter projects" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                'inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-200',
                active
                  ? 'border-fg bg-fg text-night'
                  : 'border-line-strong text-fg-muted hover:border-fg-muted hover:text-fg'
              )}
            >
              {f.label}
              <span className={cn('font-mono text-[11px]', active ? 'text-night/60' : 'text-fg-subtle')}>
                {counts[f.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>

      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.id}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl focus-visible:outline-offset-8"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-panel">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 600px, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-fg sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-1 truncate font-mono text-[13px] text-fg-subtle">{project.domain}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-colors duration-200 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-ink"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-fg-muted">{project.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services">
                {project.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
};
