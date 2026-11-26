'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/providers/theme-provider'
import { cn } from '@/components/ui/utils'

/**
 * Floating light/dark switch. Fixed-position so it never takes part in the
 * page's layout flow, and sits below the navbar (z-50) at z-40.
 *
 * The icons are swapped by the `theme-light` CSS variant rather than by React
 * state, so the correct icon is painted before hydration.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, isMounted, toggleTheme } = useTheme()
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      aria-pressed={isMounted ? theme === 'light' : undefined}
      className={cn(
        'fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center',
        'rounded-full border border-line-strong bg-surface-card text-content-primary',
        'shadow-lg shadow-black/20 backdrop-blur-md transition-colors',
        'hover:border-brand/40 hover:bg-surface-card-hover',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50',
        'focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base',
        className,
      )}
    >
      <Sun className="h-[18px] w-[18px] theme-light:hidden" strokeWidth={1.75} aria-hidden="true" />
      <Moon
        className="hidden h-[18px] w-[18px] theme-light:block"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  )
}
