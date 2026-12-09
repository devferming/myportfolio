import { usePrefs } from '../context/Prefs'
import { SITE } from '../data/site'

export default function About() {
  const { t, theme } = usePrefs()
  const a = t.about
  return (
    <section id="sobre-mi" className="w section about">
      <figure className="about__photo">
        <img
          src={theme === 'dark' ? '/img/about-dark.webp' : '/img/about-light.webp'}
          alt={a.alt}
          width={880}
          height={1100}
          loading="lazy"
        />
        <figcaption className="panel">{a.badge}</figcaption>
      </figure>
      <div className="about__text">
        <h2 className="h-md">
          <span className="thin">{a.t1}</span> <span className="black">{a.t2}</span>
        </h2>
        <p className="about__subtitle">{a.subtitle}</p>
        <p className="about__years">
          <b>+15</b>
          <span>{a.years}</span>
        </p>
        <p className="about__p">{a.p1}</p>
        <p className="about__p muted">{a.p2}</p>
        <ol className="timeline">
          {a.timeline.map((y) => (
            <li key={y.year}>
              <span className="timeline__year">{y.year}</span>
              <span>{y.text}</span>
            </li>
          ))}
        </ol>
        <p className="about__links">
          <a href={SITE.cv.es} download>
            {a.cvEs}
          </a>
          <a href={SITE.cv.en} download>
            {a.cvEn}
          </a>
          <a href={SITE.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {SITE.linkedin && (
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
        </p>
      </div>
    </section>
  )
}
