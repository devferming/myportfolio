import { usePrefs } from '../context/Prefs'

export default function Process() {
  const { t } = usePrefs()
  const p = t.process
  return (
    <section id="proceso" className="process">
      <div className="w">
        <h2 className="h-lg process__title">
          <span className="thin">{p.t1}</span> <span className="black">{p.t2}</span>
        </h2>
        <ol className="process__steps">
          {p.steps.map((s, i) => (
            <li key={s.t}>
              <span className="process__n out" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.t}</h3>
              <p className="muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
