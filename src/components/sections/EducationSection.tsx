import React from 'react';
import { GraduationCap, Network, Languages, Timer, Server, Zap, Globe, Award, Sparkles } from 'lucide-react';
import { metricsData } from '@/data/metrics';
import { educationData } from '@/data/education';
import { Eyebrow, headingClass } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

type Moment = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  big: string;
  bigSuffix?: string;
  icon: React.ReactNode;
};

const metricIcons: Record<string, React.ReactNode> = {
  tenure: <Timer className="h-6 w-6" />,
  availability: <Server className="h-6 w-6" />,
  efficiency: <Zap className="h-6 w-6" />,
  scale: <Globe className="h-6 w-6" />,
};
const eduIcons: Record<string, React.ReactNode> = {
  mcs: <GraduationCap className="h-6 w-6" />,
  bsc: <GraduationCap className="h-6 w-6" />,
  ccna: <Network className="h-6 w-6" />,
  languages: <Languages className="h-6 w-6" />,
};
const eduBig: Record<string, string> = { mcs: 'MCS', bsc: 'BSc', ccna: 'CCNA', languages: 'EN/UR' };

const moments: Moment[] = [
  ...metricsData.map((m) => ({
    id: m.id,
    kicker: m.label,
    title: m.tag.split(' // ')[1] ?? m.label,
    body: m.description,
    big: m.value.replace(/[+%]/g, ''),
    bigSuffix: m.suffix,
    icon: metricIcons[m.id],
  })),
  {
    id: 'award-scraper',
    kicker: 'Key Achievement · Sales Ops',
    title: 'Automated AI Lead Scraper',
    body: 'Built agentic AI lead-scraping pipelines (Claude Code, Antigravity, ChatGPT) to find new B2B leads for the sales team to contact via calls & Mailchimp, alongside Meta-integrated GoHighLevel CRM for real-time lead dashboard updates and email/SMS outreach.',
    big: 'AI',
    icon: <Award className="h-6 w-6" />,
  },
  {
    id: 'award-aeo-geo',
    kicker: 'Key Achievement · Organic Leads',
    title: 'SEO, AEO & GEO LLM Ranking',
    body: 'Executed On-Page SEO, Technical SEO, and AEO/GEO across 8+ live websites to rank on Google and LLM models (ChatGPT, Claude, Gemini, Perplexity).',
    big: 'GEO',
    icon: <Sparkles className="h-6 w-6" />,
  },
  ...educationData.map((e) => ({
    id: e.id,
    kicker: e.badge,
    title: e.title,
    body: `${e.institution} · ${e.location}`,
    big: eduBig[e.id] ?? '',
    icon: eduIcons[e.id],
  })),
];

export const EducationSection: React.FC = () => {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="relative overflow-hidden" data-hscroll>
      <div className="flex min-h-[100svh] flex-col justify-center py-24 lg:py-0">
        <div className="shell flex items-end justify-between gap-8" data-reveal>
          <div>
            <Eyebrow index="07" label="Proof & credentials" />
            <h2 id="credentials-heading" className={cn(headingClass, 'mt-6')}>
              Proud <span className="accent text-fg-muted">moments.</span>
            </h2>
          </div>
          <div aria-hidden="true" className="mb-4 hidden h-px w-40 bg-line-strong lg:block">
            <div data-hscroll-progress className="h-full w-0 bg-signal" />
          </div>
        </div>

        <div className="mt-14 overflow-x-auto pb-4 [scrollbar-width:none] lg:overflow-visible" data-hscroll-viewport>
          <ol
            data-hscroll-track
            className="flex w-max snap-x snap-mandatory gap-5 px-5 sm:px-8 lg:snap-none lg:px-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]"
          >
            {moments.map((m, i) => (
              <li
                key={m.id}
                className="group relative flex h-[340px] w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] border border-line bg-panel p-7 transition-colors duration-300 hover:border-line-strong sm:w-[400px]"
              >
                <div aria-hidden="true" className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-signal/[0.08] blur-2xl" />
                <div className="relative flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line-strong bg-raised text-signal">
                    {m.icon}
                  </span>
                  <span className="font-mono text-[11px] text-fg-subtle">
                    {String(i + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="relative mt-auto flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.01em] text-fg">{m.title}</h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-signal">{m.kicker}</p>
                    <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-fg-muted">{m.body}</p>
                  </div>
                </div>
                <p
                  aria-hidden="true"
                  className={cn(
                    'metal-text absolute right-6 top-24 font-display font-black leading-none tracking-[-0.06em]',
                    (m.big + (m.bigSuffix ?? '')).length > 3 ? 'text-6xl sm:text-7xl' : 'text-7xl sm:text-8xl'
                  )}
                >
                  {m.big}
                  {m.bigSuffix && <span className="text-fg-subtle [-webkit-text-fill-color:#80848E]">{m.bigSuffix}</span>}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
