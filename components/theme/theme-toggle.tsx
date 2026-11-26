'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/providers/theme-provider'
import { cn } from '@/components/ui/utils'

/**
 * Light/dark switch, sized to sit beside the navbar's Sign In button (h-9).
 *
 * The navbar keeps its dark glass treatment in both themes, so this control
 * uses the same fixed white-alpha styling as the rest of the bar rather than
 * the theme-scoped tokens, which apply to page content only.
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
        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
        'border border-white/10 bg-white/5 text-gray-200 transition-colors',
        'hover:bg-white/10 hover:text-white',
        'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40',
        className,
      )}
    >
      <Sun className="h-4 w-4 theme-light:hidden" strokeWidth={1.75} aria-hidden="true" />
      <Moon className="hidden h-4 w-4 theme-light:block" strokeWidth={1.75} aria-hidden="true" />
    </button>
  )
}
