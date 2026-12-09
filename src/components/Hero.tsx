import { useEffect, useRef } from 'react'
import { usePrefs } from '../context/Prefs'
import { SITE } from '../data/site'
import Logo from './Logo'
import './hero.css'

const OUTER = ['Laravel', 'React', 'Flutter', 'PostgreSQL', 'Next.js']
const INNER = ['Docker', 'Python', 'TypeScript']

const ring = (names: string[]) =>
  names.map((name, i) => {
    const a = (i / names.length) * Math.PI * 2 - Math.PI / 2
    return { name, x: 50 + 50 * Math.cos(a), y: 50 + 50 * Math.sin(a) }
  })

export default function Hero() {
  const { t, theme, lang } = usePrefs()
  const h = t.hero
  const ref = useRef<HTMLElement>(null)

  // Light that follows the pointer: CSS variables, no re-render.
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - r.left}px`)
        el.style.setProperty('--my', `${e.clientY - r.top}px`)
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="inicio" ref={ref} className="hero dots">
      <div className="hero__spot" aria-hidden="true" />

      <div className="hero__visual" aria-hidden="true">
        <div className="orbit orbit--outer">
          {ring(OUTER).map((o) => (
            <span key={o.name} className="orbit__item" style={{ left: `${o.x}%`, top: `${o.y}%` }}>
              <Logo name={o.name} size={28} decorative />
            </span>
          ))}
        </div>
        <div className="orbit orbit--inner">
          {ring(INNER).map((o) => (
            <span key={o.name} className="orbit__item orbit__item--sm" style={{ left: `${o.x}%`, top: `${o.y}%` }}>
              <Logo name={o.name} size={22} decorative />
            </span>
          ))}
        </div>
        <div className="hero__glow" />
        <div className="hero__halo" />
        <img
          className="hero__photo"
          src={theme === 'dark' ? '/img/hero-dark.webp' : '/img/hero-light.webp'}
          alt=""
          width={1100}
          height={1158}
          fetchPriority="high"
        />
      </div>

      <div className="w hero__content">
        <p className="hero__badge panel">
          <span className="live-dot" />
          {h.badge}
        </p>
        <h1 className="hero__title">
          <span className="block thin">{h.l1}</span>
          <span className="block black">{h.l2}</span>
          <span className="block black out hero__italic">{h.l3}</span>
        </h1>
        <div className="hero__bottom">
          <div>
            <ul className="hero__roles" aria-label="Roles">
              {h.roles.map((r, i) => (
                <li key={r} className={i === 0 ? 'is-main' : ''}>
                  {r}
                </li>
              ))}
            </ul>
            <p className="hero__lead">{h.lead}</p>
            <p className="hero__intro">{h.intro}</p>
          </div>
          <div className="hero__ctas">
            <a href="#trabajo" className="btn btn--solid">
              {h.ctaWork}
            </a>
            <a href={SITE.cv[lang]} download className="btn btn--ghost">
              {h.ctaCv}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
