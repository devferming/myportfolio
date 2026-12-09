import { useState } from 'react'
import { usePrefs } from '../context/Prefs'

export default function MoreWork() {
  const { t } = usePrefs()
  const m = t.more
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(0)

  const list = m.projects.filter((p) => filter === 'all' || p.c === filter)
  const cur = list[Math.min(active, list.length - 1)] ?? m.projects[0]

  return (
    <section className="w section">
      <div className="section-head">
        <h2 className="h-lg">
          <span className="black">{m.t1}</span> <span className="thin">{m.t2}</span>
        </h2>
        <div role="group" aria-label={m.filtersLabel} className="filters">
          {m.filters.map((f) => (
            <button
              key={f.id}
              className={filter === f.id ? 'chip is-on' : 'chip'}
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id)
                setActive(0)
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="more">
        <ul className="more__list">
          {list.map((p, i) => (
            <li key={p.name}>
              <button
                className={i === active ? 'row is-active' : 'row'}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={i === active}
              >
                <span className="row__main">
                  <span className="row__name">{p.name}</span>
                  <span className="row__tag">{p.tag}</span>
                </span>
                <span className="row__year">{p.year}</span>
              </button>
              {/* On small screens the detail opens under the row */}
              {i === active && (
                <div className="row__detail">
                  <p>{p.what}</p>
                  <p className="row__tags">{p.tags.join(', ')}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <aside className="more__preview panel" aria-live="polite">
          <p className="muted more__cat">{cur.cat}</p>
          <h3>{cur.name}</h3>
          <p className="muted">{cur.what}</p>
          <ul className="tags more__tags">
            {cur.tags.map((g) => (
              <li key={g} className="pill">
                {g}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
