import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        'brand-copper': '#694425',
        'brand-copper-light': '#8B5A2B',
        'brand-copper-dark': '#4A2F1A',
        'brand-navy': '#263643',
        'brand-navy-light': '#314A5C',
        'brand-navy-dark': '#1A252E',
        'brand-slate': '#1D2429',
        'brand-slate-light': '#2A343B',
        'brand-slate-dark': '#12171B',
        // Base background color for surfaces such as cards, modals, and panels.
        surface: 'rgb(var(--cc-surface) / <alpha-value>)',
        // Elevated surface background, used for popovers, dropdowns, or raised elements.
        'surface-elevated': 'rgb(var(--cc-surface-elevated) / <alpha-value>)',
        // Primary foreground color for text and icons.
        fg: 'rgb(var(--cc-fg) / <alpha-value>)',
        // Muted foreground color for less prominent text, such as secondary labels.
        'fg-muted': 'rgb(var(--cc-fg-muted) / <alpha-value>)',
        // Subtle foreground color for placeholders, disabled text, or hints.
        'fg-subtle': 'rgb(var(--cc-fg-subtle) / <alpha-value>)',
        // Standard border color for dividing elements and outlines.
        border: 'rgb(var(--cc-border) / <alpha-value>)',
        // Overlay color for modal backgrounds or overlays.
        overlay: 'rgb(var(--cc-overlay) / <alpha-value>)',
        // Accent color for highlights, links, or interactive elements.
        accent: 'rgb(var(--cc-accent) / <alpha-value>)',
        // Stronger accent color for active states or emphasis.
        'accent-strong': 'rgb(var(--cc-accent-strong) / <alpha-value>)',
        slate: {
          50: '#F4F5F7',
          100: '#E8EBEE',
          200: '#C4CDD4',
          300: '#99A8B6',
          400: '#6B8A9A',
          500: '#4A6B7C',
          600: '#385971',
          700: '#314A5C',
          800: '#263643',
          900: '#1D2429',
        },
        warm: {
          50: '#FBF8F4',
          100: '#F5EDE1',
          200: '#E8D6BE',
          300: '#D9BB9B',
          400: '#C9A07D',
          500: '#B8855F',
          600: '#A67341',
          700: '#8B5A2B',
          800: '#694425',
          900: '#3D2817',
        },
        success: { DEFAULT: '#10B981', 400: '#34D399', 500: '#10B981', 600: '#059669' },
        warning: { DEFAULT: '#F59E0B', 400: '#FBBF24', 500: '#F59E0B', 600: '#D97706' },
        error: { DEFAULT: '#EF4444', 400: '#F87171', 500: '#EF4444', 600: '#DC2626' },
        info: { DEFAULT: '#3B82F6', 400: '#60A5FA', 500: '#3B82F6', 600: '#2563EB' },
        chart: {
          1: '#694425',
          2: '#263643',
          3: '#8B5A2B',
          4: '#314A5C',
          5: '#C9A07D',
          6: '#6B8A9A',
          7: '#A67341',
          8: '#4A6B7C',
        },
      },
      fontFamily: {
        display: ['Syne', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'SF Mono', 'monospace'],
      },
      borderRadius: { '4xl': '2rem' },
      boxShadow: {
        glass:
          '0 0 0 1px rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.08)',
        'glass-elevated':
          '0 0 0 1px rgba(255,255,255,0.08), 0 8px 24px rgba(0,0,0,0.16), 0 16px 48px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}

export default config
