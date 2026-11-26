/**
 * Theme primitives shared by the provider, the pre-hydration script and the toggle.
 *
 * The theme is applied as an attribute on <html> so that it can be set before
 * first paint (no flash), while the light palette itself is scoped in CSS to
 * `[data-theme-scope]` — an element that only the home page renders. Any other
 * page therefore keeps the default (dark) palette no matter what is stored.
 */

export type Theme = 'light' | 'dark'

/** localStorage key holding the visitor's last explicit choice. */
export const THEME_STORAGE_KEY = 'blockestate:theme'

/** Attribute written on <html>; read by the `theme-light` Tailwind variant. */
export const THEME_ATTRIBUTE = 'data-be-theme'

/** The palette the site has always shipped with. */
export const DEFAULT_THEME: Theme = 'dark'

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

export function getNextTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark'
}

/** Reads the stored theme, falling back to the default when absent or blocked. */
export function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(stored) ? stored : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

/** Persists the choice; storage can throw in private mode, so failures are ignored. */
export function persistTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    /* storage unavailable — the theme still applies for this page view */
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute(THEME_ATTRIBUTE, theme)
}
