import type { Config } from 'tailwindcss';
import formsPlugin from '@tailwindcss/forms';

/**
 * "Operator" design system — dark editorial.
 * Source of truth: design-system/saad-zafar/pages/redesign.md
 */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Surfaces
        night: '#0A0B0D',
        panel: '#111318',
        raised: '#171A20',
        line: '#24272E',
        'line-strong': '#343842',
        // Text
        fg: '#EDEEF0',
        'fg-muted': '#A3A6AE',
        'fg-subtle': '#80848E',
        // Signal accent (lime) — use sparingly
        signal: {
          DEFAULT: '#C2F26B',
          hover: '#D4F78F',
          ink: '#0A0B0D',
          dim: 'rgba(194, 242, 107, 0.12)',
        },
        danger: {
          DEFAULT: '#FF7A6B',
          dim: 'rgba(255, 122, 107, 0.12)',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        eyebrow: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
      },
      maxWidth: {
        shell: '1280px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [formsPlugin],
};

export default config;
