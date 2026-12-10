import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import type { Content } from '../i18n/es'
import { CONTENT, langOf, type Lang } from '../routes'

export type Theme = 'dark' | 'light'
export type { Lang }

type Prefs = {
  theme: Theme
  lang: Lang
  t: Content
  toggleTheme: () => void
}

const PrefsContext = createContext<Prefs | null>(null)

/** The theme the inline script in index.html already applied before first paint. */
const appliedTheme = (): Theme =>
  typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

/**
 * The language comes from the URL (/en/... is English), so every page has one
 * crawlable address per language. The theme is a local preference.
 */
export function PrefsProvider({ children }: { children: ReactNode }) {
  const lang = langOf(useLocation().pathname)
  // The prerendered HTML is built in dark mode: start there so hydration matches,
  // then switch to the theme the visitor chose (the page colours are already right
  // from the inline script; only theme-dependent images and icons change).
  const [theme, setTheme] = useState<Theme>('dark')
  useEffect(() => setTheme(appliedTheme()), [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggleTheme = useCallback(() => {
    setTheme((v) => {
      const next: Theme = v === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#1a1a1a' : '#ffffff')
      try {
        localStorage.setItem('fg-theme', next)
      } catch {
        /* private mode: preference lasts for this visit only */
      }
      return next
    })
  }, [])

  const value = useMemo(() => ({ theme, lang, t: CONTENT[lang], toggleTheme }), [theme, lang, toggleTheme])
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}

export function usePrefs() {
  const ctx = useContext(PrefsContext)
  if (!ctx) throw new Error('usePrefs must be used inside <PrefsProvider>')
  return ctx
}
