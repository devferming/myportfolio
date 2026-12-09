import { usePrefs } from '../context/Prefs'
import Logo from './Logo'

export default function Stack() {
  const { t } = usePrefs()
  const s = t.stack
  return (
    <section className="w section" aria-labelledby="stack-title">
      <h2 id="stack-title" className="h-md">
        <span className="black">{s.t1}</span> <span className="thin">{s.t2}</span>
      </h2>
      <ul className="stack">
        {s.groups.map((g) => (
          <li key={g.name} className="stack__group panel">
            <h3>{g.name}</h3>
            <p className="muted">{g.what}</p>
            <ul className="stack__items">
              {g.items.map((n) => (
                <li key={n} className="pill">
                  <Logo name={n} size={18} decorative />
                  {n}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
