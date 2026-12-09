import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { usePrefs } from './context/Prefs'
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
  const { t } = usePrefs()
  return (
    <main id="main" className="w" style={{ minHeight: '70vh', paddingTop: 200 }}>
      <h1 className="h-lg black">{t.notFound.title}</h1>
      <Link to="/" className="btn btn--solid" style={{ marginTop: 40 }}>
        {t.notFound.back}
      </Link>
    </main>
  )
}

export default function App() {
  const { t, lang } = usePrefs()
  useEffect(() => {
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [t, lang])

  return (
    <>
      <a href="#main" className="skip">
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/caso/zoomcash"
          element={
            <Suspense fallback={<main id="main" style={{ minHeight: '100vh' }} />}>
              <CaseZoomCash />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
