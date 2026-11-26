import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'
import animate from 'tailwindcss-animate'

export default {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        // BlockEstate brand tokens — fixed hues, identical in both themes.
        brand: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          soft: '#60A5FA',
          deep: '#1D4ED8',
          // Theme-aware brand accent: stays readable on a light surface.
          accent: 'hsl(var(--brand-accent))',
          'accent-hover': 'hsl(var(--brand-accent-hover))',
        },
        success: {
          DEFAULT: '#10B981',
          // Theme-aware pairing for the "ROI" style pills.
          fg: 'hsl(var(--success-fg))',
          surface: 'hsl(var(--success-surface) / var(--success-surface-opacity))',
        },
        /**
         * Theme-aware semantic tokens.
         *
         * Their `:root` values reproduce the site's original dark palette
         * exactly, so every page renders unchanged. The light values are
         * applied only within `[data-theme-scope]` (see app/globals.css).
         */
        surface: {
          base: 'hsl(var(--surface-base) / <alpha-value>)',
          elevated: 'hsl(var(--surface-elevated) / <alpha-value>)',
          card: 'hsl(var(--surface-card) / var(--surface-card-opacity))',
          'card-hover': 'hsl(var(--surface-card-hover) / var(--surface-card-hover-opacity))',
          // Fixed deep navy for media scrims that must stay dark in both themes.
          deep: '#0B1120',
        },
        content: {
          primary: 'hsl(var(--content-primary) / <alpha-value>)',
          secondary: 'hsl(var(--content-secondary) / <alpha-value>)',
          muted: 'hsl(var(--content-muted) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'hsl(var(--line) / var(--line-opacity))',
          soft: 'hsl(var(--line) / var(--line-soft-opacity))',
          strong: 'hsl(var(--line) / var(--line-strong-opacity))',
          track: 'hsl(var(--line) / var(--line-track-opacity))',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"EB Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [
    animate,
    // `theme-light:` / `theme-dark:` variants, driven by the attribute the
    // pre-hydration script writes on <html>.
    plugin(({ addVariant }) => {
      addVariant('theme-light', 'html[data-be-theme="light"] &')
      addVariant('theme-dark', 'html[data-be-theme="dark"] &')
    }),
  ],
} satisfies Config
