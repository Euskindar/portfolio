import { SectionHead } from './Sections'

export function AboutSection({ head, t }) {
  return (
    <section id="sobre-mi" className="section" aria-labelledby="sobre-mi-title">
      <SectionHead {...head} />
      <ol className="method">
        {t.about.steps.map((step, i) => (
          <li
            className={`method__step${i % 2 === 0 ? ' method__step--left' : ' method__step--right'}`}
            key={step.n}
          >
            <span className="method__n" aria-hidden="true">{step.n}</span>
            <div>
              <h3 className="method__label">{step.label}</h3>
              <p className="method__text">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
