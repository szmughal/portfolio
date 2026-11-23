import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalData } from '@/data/personal';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="shell py-12">
        <p
          aria-hidden="true"
          className="select-none font-display text-[18vw] font-semibold leading-[0.8] tracking-[-0.06em] text-raised lg:text-[15rem]"
        >
          Saad Zafar
        </p>
        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[12px] text-fg-subtle">
            © {year} Saad Zafar · IT Manager · {personalData.location}
          </p>
          <ul className="flex flex-wrap items-center gap-6 text-sm text-fg-muted">
            <li>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${personalData.email}`} className="transition-colors hover:text-fg">
                Email
              </a>
            </li>
            <li>
              <a
                href="#hero"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong px-4 text-fg transition-colors hover:border-fg-muted"
              >
                Back to top
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
