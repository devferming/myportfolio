import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { usePrefs } from '../context/Prefs'
import { alternatePath, PATHS } from '../routes'
import './nav.css'

export default function Nav() {
  const { t, theme, lang, toggleTheme } = usePrefs()
  const home = PATHS.home[lang]
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = [
    { id: 'servicios', label: t.nav.services },
    { id: 'trabajo', label: t.nav.work },
    { id: 'proceso', label: t.nav.process },
    { id: 'sobre-mi', label: t.nav.about },
  ]

  return (
    <header className="nav-wrap">
      <nav className="nav panel" aria-label={t.nav.home}>
        <Link to={home} className="nav__mono" aria-label={t.nav.home}>
          FG
        </Link>
        {links.map((l) => (
          <Link key={l.id} to={{ pathname: home, hash: `#${l.id}` }} className="nav__link">
            {l.label}
          </Link>
        ))}
        <button className="nav__icon" onClick={toggleTheme} aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}>
          {theme === 'dark' ? (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          )}
        </button>
        <Link to={{ pathname: alternatePath(pathname), hash }} className="nav__lang" hrefLang={lang === 'es' ? 'en' : 'es'} aria-label={t.nav.langLabel}>
          {t.nav.lang}
        </Link>
        <Link to={{ pathname: home, hash: '#contacto' }} className="nav__cta">
          {t.nav.talk}
        </Link>
        <button className="nav__menu" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.nav.close : t.nav.menu}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 6h14M2 12h10" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="nav-sheet panel">
          {links.map((l) => (
            <Link key={l.id} to={{ pathname: home, hash: `#${l.id}` }}>
              {l.label}
            </Link>
          ))}
          <Link to={{ pathname: home, hash: '#contacto' }} className="btn btn--solid">
            {t.nav.talk}
          </Link>
        </div>
      )}
    </header>
  )
}
