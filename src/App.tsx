import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { usePrefs } from './context/Prefs'
import { headFor, PATHS } from './routes'
import Nav from './components/Nav'
import Home from './pages/Home'
const CaseZoomCash = lazy(() => import('./pages/CaseZoomCash'))

/** On route change: go to the #section if there is one, otherwise to the top. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const go = () => document.getElementById(id)?.scrollIntoView()
      if (document.getElementById(id)) {
        requestAnimationFrame(go)
        // Fonts change the layout height: aim again once they are in.
        document.fonts?.ready.then(() => requestAnimationFrame(go))
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function NotFound() {
  const { t, lang } = usePrefs()
  return (
    <main id="main" className="w" style={{ minHeight: '70vh', paddingTop: 200 }}>
      <h1 className="h-lg black">{t.notFound.title}</h1>
      <Link to={PATHS.home[lang]} className="btn btn--solid" style={{ marginTop: 40 }}>
        {t.notFound.back}
      </Link>
    </main>
  )
}

/** Keep <head> in step with the page when navigating inside the app. */
function HeadManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    const h = headFor(pathname)
    document.title = h.title
    const set = (sel: string, attr: string, value: string) => document.head.querySelector(sel)?.setAttribute(attr, value)
    set('meta[name="description"]', 'content', h.description)
    set('link[rel="canonical"]', 'href', h.canonical)
    set('meta[property="og:title"]', 'content', h.ogTitle)
    set('meta[property="og:description"]', 'content', h.ogDescription)
    set('meta[property="og:url"]', 'content', h.canonical)
    set('meta[property="og:locale"]', 'content', h.ogLocale)
    set('meta[property="og:locale:alternate"]', 'content', h.ogLocaleAlt)
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove())
    for (const a of h.alternates) {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = a.hreflang
      link.href = a.href
      document.head.appendChild(link)
    }
  }, [pathname])
  return null
}

const caseRoute = (
  <Suspense fallback={<main id="main" style={{ minHeight: '100vh' }} />}>
    <CaseZoomCash />
  </Suspense>
)

export default function App() {
  const { lang } = usePrefs()

  return (
    <>
      <a href="#main" className="skip">
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>
      <ScrollManager />
      <HeadManager />
      <Nav />
      <Routes>
        <Route path={PATHS.home.es} element={<Home />} />
        <Route path={PATHS.home.en} element={<Home />} />
        <Route path={PATHS.zoomcash.es} element={caseRoute} />
        <Route path={PATHS.zoomcash.en} element={caseRoute} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
