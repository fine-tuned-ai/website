import { createContext, useContext } from 'react'

export type Theme = 'light' | 'dark'

export type ThemeCtx = { theme: Theme; toggle: () => void; setTheme: (t: Theme) => void }

export const ThemeContext = createContext<ThemeCtx | null>(null)

/** The site's light/dark mode: `{ theme, toggle, setTheme }`. Use inside ThemeProvider. */
export function useTheme() {
  const v = useContext(ThemeContext)
  if (!v) throw new Error('useTheme must be used inside ThemeProvider')
  return v
}
