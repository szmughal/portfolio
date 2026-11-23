import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { personalData } from '@/data/personal';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#0b0c0e]">
      <div className="shell pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-4xl font-black tracking-[-0.045em] text-fg sm:text-5xl">
              Let&apos;s keep <span className="accent font-normal text-fg-muted">things running.</span>
            </p>
            <p className="mt-4 max-w-sm text-[15px] text-fg-muted">
              Open to IT leadership roles and focused infrastructure or automation engagements.
            </p>
            <a href="#contact" className="btn-primary mt-8">
              Get in touch
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow">Navigate</p>
            <ul className="mt-5 space-y-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[15px] text-fg-muted transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="eyebrow">Connect</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${personalData.email}`} className="text-[15px] text-fg-muted transition-colors hover:text-fg">
                  {personalData.email}
                </a>
              </li>
              <li>
                <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="text-[15px] text-fg-muted transition-colors hover:text-fg">
                  LinkedIn <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="text-[15px] text-fg-muted transition-colors hover:text-fg">
                  GitHub <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="metal-text mt-16 select-none whitespace-nowrap text-center font-display text-[15.5vw] font-black leading-[0.78] tracking-[-0.07em] opacity-90"
      >
        SAAD ZAFAR
      </p>

      <div className="shell flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[12px] text-fg-subtle">
          © {year} Saad Zafar · IT Manager · {personalData.location}
        </p>
        <a
          href="#hero"
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-line-strong px-4 text-sm text-fg transition-colors hover:border-fg-muted sm:self-auto"
        >
          Back to top
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
