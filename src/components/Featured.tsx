import { Link } from 'react-router-dom'
import { usePrefs } from '../context/Prefs'
import { PATHS } from '../routes'

const MARKS: Record<number, number> = { 1: 1, 2: 3, 3: 0, 4: 2, 5: 2, 6: 1, 7: 3, 8: 0, 9: 1, 10: 2 }
const LEVELS = [3450, 3390, 3330, 3270, 3210, 3150, 3090, 3030, 2970]

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags">
      {tags.map((x) => (
        <li key={x} className="pill">
          {x}
        </li>
      ))}
    </ul>
  )
}

export default function Featured() {
  const { t, lang } = usePrefs()
  const w = t.work
  const fmt = (n: number) => n.toLocaleString(lang === 'es' ? 'es-CO' : 'en-US')

  return (
    <section id="trabajo" className="w section">
      <div className="section-head">
        <h2 className="h-xl">
          <span className="block thin">{w.t1}</span>
          <span className="block black">{w.t2}</span>
        </h2>
        <p>{w.intro}</p>
      </div>

      <div className="stack-cards">
        {/* ------------------------------------------------ ZoomCash */}
        <article className="feat feat--panel" style={{ top: 100 }}>
          <div className="feat__body">
            <Tags tags={w.zoomcash.tags} />
            <h3 className="feat__title">{w.zoomcash.title}</h3>
            <p className="feat__desc">{w.zoomcash.desc}</p>
            <ul className="feat__bullets">
              {w.zoomcash.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="feat__foot">
              <Link to={PATHS.zoomcash[lang]} className="btn btn--solid">
                {w.zoomcash.cta}
              </Link>
              <span className="feat__stack">{w.zoomcash.stack}</span>
            </div>
          </div>
          <div className="feat__art feat__art--black dots">
            <div className="phone phone--a">
              <img src="/img/zoomcash-calculadora.webp" alt={w.zoomcash.altCalc} width={540} height={1050} loading="lazy" />
            </div>
            <div className="phone phone--b">
              <img src="/img/zoomcash-tasas.webp" alt={w.zoomcash.altRates} width={540} height={1050} loading="lazy" />
            </div>
            <p className="float-chip panel">{w.zoomcash.chip}</p>
          </div>
        </article>

        {/* ------------------------------------------------ Saber */}
        <article className="feat feat--invert" style={{ top: 124 }}>
          <div className="feat__art feat__art--sheet" aria-hidden="true">
            <div className="sheet">
              <p className="sheet__title">{w.saber.sheet}</p>
              {Object.entries(MARKS).map(([n, m]) => (
                <div key={n} className="sheet__row">
                  <span className="sheet__n">{n}</span>
                  {['A', 'B', 'C', 'D'].map((l, i) => (
                    <span key={l} className={i === m ? 'bubble is-on' : 'bubble'}>
                      {l}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="dial">
              <b>412</b>
              <span>{w.saber.score}</span>
              <small>{w.saber.scoreNote}</small>
            </div>
          </div>
          <div className="feat__body">
            <Tags tags={w.saber.tags} />
            <h3 className="feat__title feat__title--sm">
              {w.saber.title1}
              <br />
              <span className="thin">{w.saber.title2}</span>
            </h3>
            <p className="feat__desc">{w.saber.desc}</p>
            <dl className="feat__stats">
              {w.saber.stats.map((s) => (
                <div key={s.l}>
                  <dt>{s.v}</dt>
                  <dd>{s.l}</dd>
                </div>
              ))}
            </dl>
            <p className="feat__stack">{w.saber.stack}</p>
          </div>
        </article>

        {/* ------------------------------------------------ GridBot */}
        <article className="feat feat--black" style={{ top: 148 }}>
          <div className="feat__body">
            <Tags tags={w.gridbot.tags} />
            <h3 className="feat__title">{w.gridbot.title}</h3>
            <p className="feat__desc">{w.gridbot.desc}</p>
            <p className="feat__strong">{w.gridbot.secure}</p>
            <ul className="feat__list">
              {w.gridbot.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="feat__stack">{w.gridbot.stack}</p>
          </div>
          <div className="feat__art feat__art--grid" aria-hidden="true">
            {LEVELS.map((p, i) => (
              <div key={p} className="level" style={{ top: `${8 + i * 10.5}%` }}>
                <span>{fmt(p)}</span>
              </div>
            ))}
            <svg className="price" viewBox="0 0 400 300" preserveAspectRatio="none">
              <polyline points="0,190 40,150 70,175 110,110 140,140 180,80 210,120 250,95 280,160 320,130 360,185 400,140" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="order order--sell">{w.gridbot.sell}</span>
            <span className="order order--buy">{w.gridbot.buy}</span>
            <div className="code panel">
              <small>{w.gridbot.code}</small>
              <b>482 913</b>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
