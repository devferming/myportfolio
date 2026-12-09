import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import es, { type Content } from '../i18n/es'
import en from '../i18n/en'

export type Theme = 'dark' | 'light'
export type Lang = 'es' | 'en'

type Prefs = {
  theme: Theme
  lang: Lang
  t: Content
  toggleTheme: () => void
  toggleLang: () => void
}

const PrefsContext = createContext<Prefs | null>(null)

const read = <T extends string>(key: string, allowed: readonly T[], fallback: T): T => {
  try {
    const v = localStorage.getItem(key) as T | null
    return v && allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* private mode: preference lasts for this visit only */
  }
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => read('fg-theme', ['dark', 'light'] as const, 'dark'))
  const [lang, setLang] = useState<Lang>(() => read('fg-lang', ['es', 'en'] as const, 'es'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1a1a1a' : '#ffffff')
    save('fg-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    save('fg-lang', lang)
  }, [lang])

  const toggleTheme = useCallback(() => setTheme((v) => (v === 'dark' ? 'light' : 'dark')), [])
  const toggleLang = useCallback(() => setLang((v) => (v === 'es' ? 'en' : 'es')), [])

  const value = useMemo(
    () => ({ theme, lang, t: lang === 'es' ? es : en, toggleTheme, toggleLang }),
    [theme, lang, toggleTheme, toggleLang],
  )
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}

export function usePrefs() {
  const ctx = useContext(PrefsContext)
  if (!ctx) throw new Error('usePrefs must be used inside <PrefsProvider>')
  return ctx
}
