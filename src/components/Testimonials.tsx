import { useState } from 'react'
import { usePrefs } from '../context/Prefs'

export default function Testimonials() {
  const { t } = usePrefs()
  const s = t.testimonials
  const [i, setI] = useState(0)
  const n = s.items.length
  const q = s.items[i]
  const pad = (x: number) => String(x).padStart(2, '0')

  return (
    <section className="w section quotes" aria-labelledby="quotes-title" aria-roledescription="carousel">
      <h2 id="quotes-title" className="sr-only">
        {s.title} {s.title2}
      </h2>
      <figure className="quotes__main" aria-live="polite">
        <span className="quotes__mark" aria-hidden="true">
          “
        </span>
        <blockquote key={i}>{q.text}</blockquote>
        <figcaption>
          <span className="avatar">{q.ini}</span>
          <span>
            <b>{q.name}</b>
            <span className="muted block">{q.role}</span>
          </span>
        </figcaption>
      </figure>
      <div className="quotes__nav">
        <p className="quotes__pos">
          {pad(i + 1)} / {pad(n)}
        </p>
        <div className="quotes__people">
          {s.items.map((p, k) => (
            <button key={p.name} className={k === i ? 'avatar-btn is-on' : 'avatar-btn'} aria-pressed={k === i} aria-label={`${s.show} ${p.name}`} onClick={() => setI(k)}>
              {p.ini}
            </button>
          ))}
        </div>
        <div className="quotes__arrows">
          <button className="arrow" onClick={() => setI((i + n - 1) % n)} aria-label={s.prev}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button className="arrow arrow--solid" onClick={() => setI((i + 1) % n)} aria-label={s.next}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  )
}
