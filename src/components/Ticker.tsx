import { usePrefs } from '../context/Prefs'

export default function Ticker() {
  const { t } = usePrefs()
  const k = t.ticker
  const items = [...k.events, ...k.events]
  return (
    <section className="ticker" aria-label={k.aria}>
      <p className="ticker__label">
        <span className="live-dot" />
        {k.label} <span className="muted ticker__note">{k.note}</span>
      </p>
      <div className="ticker__track">
        <ul className="ticker__list">
          {items.map((e, i) => (
            <li key={i} aria-hidden={i >= k.events.length || undefined}>
              <b>{e.t}</b>
              <span className="ticker__sys">{e.s}</span>
              <span className="muted">{e.e}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
