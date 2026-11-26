import { DEFAULT_THEME, THEME_ATTRIBUTE, THEME_STORAGE_KEY } from '@/lib/theme'

/**
 * Applies the stored theme while the HTML is still parsing, so a returning
 * visitor never sees the default palette flash before hydration.
 */
const INLINE_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var t=(s==='light'||s==='dark')?s:${JSON.stringify(DEFAULT_THEME)};
document.documentElement.setAttribute(${JSON.stringify(THEME_ATTRIBUTE)},t)}catch(e){}})()`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: INLINE_SCRIPT }} />
}
