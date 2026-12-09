import { usePrefs } from '../context/Prefs'

export default function Services() {
  const { t } = usePrefs()
  const s = t.services
  return (
    <section id="servicios" className="w section">
      <div className="section-head">
        <h2 className="h-xl">
          <span className="block thin">{s.t1}</span>
          <span className="block black">{s.t2}</span>
        </h2>
        <p>{s.intro}</p>
      </div>
      <ul className="services">
        {s.items.map((it) => (
          <li key={it.t} className="services__item">
            <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d={it.icon} />
            </svg>
            <h3>{it.t}</h3>
            <p className="services__desc">{it.d}</p>
            <p className="services__proof">{it.proof}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
