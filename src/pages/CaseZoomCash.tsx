import { Link } from 'react-router-dom'
import { usePrefs } from '../context/Prefs'
import '../styles/case.css'

export default function CaseZoomCash() {
  const { t } = usePrefs()
  const c = t.case
  const last = c.states.list.length - 1

  return (
    <main id="main" className="case">
      {/* ------------------------------------------------ intro */}
      <section className="case__hero dots">
        <div className="w">
          <Link to={{ pathname: '/', hash: '#trabajo' }} className="case__back">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
            {c.back}
          </Link>
          <ul className="tags case__tags">
            {c.tags.map((x) => (
              <li key={x} className="pill">
                {x}
              </li>
            ))}
          </ul>
          <h1 className="case__title">
            <span className="block black">{c.title1}</span>
            <span className="block black out case__italic">{c.title2}</span>
          </h1>
          <div className="case__intro">
            <p className="case__lead">{c.lead}</p>
            <dl className="case__facts">
              {c.facts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ screenshots */}
      <section className="w case__shots">
        <figure className="shot-browser">
          <div className="shot-browser__frame">
            <div className="shot-browser__bar" aria-hidden="true">
              <i /> <i /> <i />
              <span>{c.shots.adminBar}</span>
            </div>
            <img src="/img/zoomcash-admin.webp" alt={c.shots.adminAlt} width={1287} height={947} loading="lazy" />
          </div>
          <figcaption>{c.shots.adminCaption}</figcaption>
        </figure>
        <figure className="shot-phones">
          <div className="shot-phones__pair">
            <div className="shot-phone">
              <img src="/img/zoomcash-calculadora.webp" alt={c.shots.phoneAlt} width={540} height={1050} loading="lazy" />
            </div>
            <div className="shot-phone shot-phone--back">
              <img src="/img/zoomcash-tasas.webp" alt={c.shots.ratesAlt} width={540} height={1050} loading="lazy" />
            </div>
          </div>
          <figcaption>{c.shots.phoneCaption}</figcaption>
        </figure>
      </section>

      {/* ------------------------------------------------ architecture */}
      <section className="case__arch">
        <div className="w">
          <h2 className="h-lg" style={{ maxWidth: '12em' }}>
            <span className="thin">{c.arch.t1}</span> <span className="black">{c.arch.t2}</span>
          </h2>
          <div className="arch">
            <div className="arch__clients">
              {c.arch.clients.map((x, i) => (
                <div key={x.t} className={i === 2 ? 'arch__box arch__box--ext' : 'arch__box'}>
                  <small>{x.k}</small>
                  <b>{x.t}</b>
                  <span>{x.d}</span>
                </div>
              ))}
            </div>
            <svg className="arch__wire" aria-hidden="true" viewBox="0 0 1200 56" preserveAspectRatio="none">
              <path d="M200 0 V28 H1000 V0 M600 0 V56" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="arch__gate">{c.arch.gateway}</p>
            <svg className="arch__wire arch__wire--short" aria-hidden="true" viewBox="0 0 10 40">
              <path d="M5 0 V40" />
            </svg>
            <div className="arch__api">
              <div>
                <small>{c.arch.apiKicker}</small>
                <b>{c.arch.api}</b>
                <p>{c.arch.apiDesc}</p>
              </div>
              <ul>
                {c.arch.services.map((s) => (
                  <li key={s.t}>
                    <b>{s.t}</b>
                    <span>{s.d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <svg className="arch__wire" aria-hidden="true" viewBox="0 0 1200 48" preserveAspectRatio="none">
              <path d="M600 0 V24 H400 V48 M600 24 H800 V48" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul className="arch__data">
              {c.arch.data.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ state machine */}
      <section className="w case__section case__states">
        <div>
          <h2 className="h-md">
            <span className="thin">{c.states.t1}</span> <span className="black">{c.states.t2}</span>
          </h2>
          <p className="muted case__p">{c.states.desc}</p>
        </div>
        <div>
          <ol className="states">
            {c.states.list.map(([label, who], i) => (
              <li key={label} style={{ marginLeft: `calc(${i} * var(--step))` }} className={i === last ? 'is-final' : i >= 4 ? 'is-mid' : i === 0 ? 'is-first' : ''}>
                <span className="states__pill">{label}</span>
                <span className="states__who">{who}</span>
              </li>
            ))}
          </ol>
          <p className="states__exits">
            <span className="muted">{c.states.exitsLabel}</span>
            {c.states.exits.map((x) => (
              <span key={x} className="pill pill--dashed">
                {x}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ controls */}
      <section className="w case__section">
        <h2 className="h-lg">
          <span className="thin">{c.controls.t1}</span> <span className="black">{c.controls.t2}</span>
        </h2>
        <ul className="controls">
          {c.controls.items.map((x) => (
            <li key={x.t} className="panel">
              <h3>{x.t}</h3>
              <p className="muted">{x.d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ security */}
      <section className="w case__section">
        <h2 className="h-lg">
          <span className="thin">{c.security.t1}</span> <span className="black">{c.security.t2}</span>
        </h2>
        <p className="muted case__p case__p--wide">{c.security.desc}</p>
        <dl className="sec__stats">
          {c.security.stats.map((s) => (
            <div key={s.l}>
              <dt className="out">{s.v}</dt>
              <dd>{s.l}</dd>
            </div>
          ))}
        </dl>
        <ul className="controls controls--3">
          {c.security.items.map((x) => (
            <li key={x.t} className="panel">
              <h3>{x.t}</h3>
              <p className="muted">{x.d}</p>
            </li>
          ))}
        </ul>
        <div className="sec__tests">
          <h3>{c.security.testsT}</h3>
          <p className="muted">{c.security.testsD}</p>
        </div>
      </section>

      {/* ------------------------------------------------ 08:00 */}
      <section className="w case__section">
        <h2 className="h-lg">
          <span className="black">{c.morning.t1}</span> <span className="thin">{c.morning.t2}</span>
        </h2>
        <ol className="morning">
          {c.morning.steps.map((s, i) => (
            <li key={s}>
              <span className="out" aria-hidden="true">
                {i + 1}
              </span>
              <p>{s}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------------------------ results */}
      <section className="w case__section">
        <dl className="results">
          {c.results.map((r) =>
            r.value ? (
              <div key={r.label}>
                <dt>{r.value}</dt>
                <dd>{r.label}</dd>
              </div>
            ) : (
              <div key={r.label} className="results__pending">
                <dt>{c.pending}</dt>
                <dd>{r.label}</dd>
              </div>
            ),
          )}
        </dl>
      </section>

      {/* ------------------------------------------------ next */}
      <section className="w case__section case__next">
        <Link to={{ pathname: '/', hash: '#saber' }}>
          <span className="muted">{c.next}</span>
          <span className="case__nextTitle">
            <span className="black">{c.nextT1}</span> <span className="thin">{c.nextT2}</span>
          </span>
        </Link>
      </section>

      <footer className="w footer">
        <span>{t.contact.copy}</span>
        <span>{t.contact.place}</span>
      </footer>
    </main>
  )
}
