/**
 * Rutas del sitio en los dos idiomas y metadatos de cada página.
 * El español vive en la raíz y el inglés bajo /en. Lo usan la app (enlaces,
 * selector de idioma, <head> al navegar) y el prerenderizado (HTML, sitemap).
 */
import es, { type Content } from './i18n/es'
import en from './i18n/en'

export type Lang = 'es' | 'en'
export type PageId = 'home' | 'zoomcash'

export const SITE_URL = 'https://gferminportfolio.netlify.app'
export const LANGS: readonly Lang[] = ['es', 'en']
export const CONTENT: Record<Lang, Content> = { es, en }

export const PATHS: Record<PageId, Record<Lang, string>> = {
  home: { es: '/', en: '/en' },
  zoomcash: { es: '/caso/zoomcash', en: '/en/case/zoomcash' },
}

const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'es')

export function pageOf(pathname: string): PageId | null {
  const p = trim(pathname)
  for (const id of Object.keys(PATHS) as PageId[]) {
    if (LANGS.some((l) => PATHS[id][l] === p)) return id
  }
  return null
}

/** The same page in the other language (home if the page is unknown). */
export function alternatePath(pathname: string): string {
  const other: Lang = langOf(pathname) === 'es' ? 'en' : 'es'
  return PATHS[pageOf(pathname) ?? 'home'][other]
}

export type Head = {
  lang: Lang
  title: string
  description: string
  canonical: string
  ogTitle: string
  ogDescription: string
  ogLocale: string
  ogLocaleAlt: string
  /** hreflang → absolute URL, including x-default. Empty on the 404 page. */
  alternates: { hreflang: string; href: string }[]
  noindex: boolean
}

export function headFor(pathname: string): Head {
  const lang = langOf(pathname)
  const page = pageOf(pathname)
  const m = CONTENT[lang].meta
  const ogLocale = lang === 'es' ? 'es_CO' : 'en_US'
  const ogLocaleAlt = lang === 'es' ? 'en_US' : 'es_CO'

  if (!page) {
    const title = `${CONTENT[lang].notFound.title} | Fermín Gutiérrez`
    return {
      lang, title, description: m.description, canonical: SITE_URL + PATHS.home[lang],
      ogTitle: title, ogDescription: m.description, ogLocale, ogLocaleAlt, alternates: [], noindex: true,
    }
  }

  const p = m.pages[page]
  return {
    lang,
    title: p.title,
    description: p.description,
    canonical: SITE_URL + PATHS[page][lang],
    ogTitle: p.ogTitle,
    ogDescription: p.ogDescription,
    ogLocale,
    ogLocaleAlt,
    alternates: [
      ...LANGS.map((l) => ({ hreflang: l, href: SITE_URL + PATHS[page][l] })),
      { hreflang: 'x-default', href: SITE_URL + PATHS[page].es },
    ],
    noindex: false,
  }
}
