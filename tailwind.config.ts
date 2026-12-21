import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      canvas: 'var(--bg-canvas)',
      surface: 'var(--bg-surface)',
      elevated: 'var(--bg-elevated)',
      subtle: 'var(--bg-subtle)',
      ink: {
        DEFAULT: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        muted: 'var(--text-muted)',
        inverse: 'var(--text-inverse)',
      },
      forest: {
        DEFAULT: 'var(--brand-primary)',
        hover: 'var(--brand-primary-hover)',
        soft: 'var(--brand-primary-soft)',
      },
      vermilion: {
        DEFAULT: 'var(--brand-accent)',
        soft: 'var(--brand-accent-soft)',
      },
      border: {
        DEFAULT: 'var(--border-hairline)',
        strong: 'var(--border-strong)',
      },
      semantic: {
        gain: 'var(--semantic-gain)',
        gainSoft: 'var(--semantic-gain-soft)',
        warn: 'var(--semantic-warn)',
        warnSoft: 'var(--semantic-warn-soft)',
        loss: 'var(--semantic-loss)',
        lossSoft: 'var(--semantic-loss-soft)',
      },
      asset: {
        equity: 'var(--asset-equity)',
        debt: 'var(--asset-debt)',
        gold: 'var(--asset-gold)',
      },
    },
    fontFamily: {
      serif: ['"Newsreader"', 'Georgia', 'serif'],
      sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1.125rem', letterSpacing: '0.02em' }],
      sm: ['0.875rem', { lineHeight: '1.375rem' }],
      base: ['1rem', { lineHeight: '1.625rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.375rem', { lineHeight: '1.9rem', letterSpacing: '-0.01em' }],
      '2xl': ['1.75rem', { lineHeight: '2.2rem', letterSpacing: '-0.02em' }],
      '3xl': ['2.375rem', { lineHeight: '2.75rem', letterSpacing: '-0.025em' }],
      '4xl': ['3.25rem', { lineHeight: '3.6rem', letterSpacing: '-0.03em' }],
    },
    borderRadius: {
      none: '0px',
      xs: '2px',
      sm: '4px',
      md: '6px',
      lg: '8px',
      full: '9999px',
    },
    extend: {
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
