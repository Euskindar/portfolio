import { links, sections } from '../content'

export function HeroSection({ t, cvLoading, setCvLoading }) {
  return (
    <section id="perfil" className="hero" aria-labelledby="perfil-title">
      <p className="hero__path">
        <span>{t.hero.path}</span>
        <span className="hero__path-sep" aria-hidden="true">/</span>
        <span className="hero__path-file">{t.repo.file}</span>
      </p>
      <h1 className="hero__title" id="perfil-title">
        {t.hero.title[0]}
        <br />
        {t.hero.title[1]}
      </h1>
      <p className="hero__lede">{t.hero.lede}</p>
      <div className="actions">
        <div className="actions__primary">
          <a className="btn btn--contact" href="#contacto">
            {t.hero.primary} <span aria-hidden="true">→</span>
          </a>
          <p className="actions__hint">{t.hero.primaryHint}</p>
        </div>
        <a className="btn btn--solid" href="#proyectos">
          {t.hero.secondary}
        </a>
        {links.cv ? (
          <a
            className={`btn${cvLoading ? ' btn--loading' : ''}`}
            href={links.cv}
            download
            aria-busy={cvLoading}
            onClick={() => {
              setCvLoading(true)
              setTimeout(() => setCvLoading(false), 1500)
            }}
          >
            {t.hero.tertiary}
            {cvLoading && <span className="btn__spinner" aria-hidden="true" />}
          </a>
        ) : (
          <span className="btn btn--muted" aria-disabled="true">
            {t.hero.tertiary}
            <em className="btn__note">{t.hero.cvUnavailable}</em>
          </span>
        )}
      </div>
      <div className="hero__panels">
        <div className="panel">
          <div className="panel__head">
            <span>
              {t.diff.title} / {sections[0].hash}
            </span>
            <span aria-hidden="true">
              +{String(t.diff.added.length).padStart(2, '0')} −{String(t.diff.removed.length).padStart(2, '0')}
            </span>
          </div>
          <div className="diff">
            {t.diff.added.map((line) => (
              <p className="diff__line diff__line--add" key={line}>
                {line}
              </p>
            ))}
            {t.diff.removed.map((line) => (
              <p className="diff__line diff__line--del" key={line}>
                {line}
              </p>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="panel__head">
            <span>{t.branches.title}</span>
            <span>{t.branches.count}</span>
          </div>
          <div className="branches">
            {t.projects.items.length ? (
              <ul className="branches__list">
                {t.projects.items.map((project) => (
                  <li key={project.slug}>
                    <a className="branches__link" href="#proyectos">
                      <span className="branches__name">case-{project.slug}</span>
                      <span className="branches__status">{project.status}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="branches__empty">
                <p className="branches__title">{t.branches.pending}</p>
                <p className="branches__note">{t.branches.pendingNote}</p>
              </div>
            )}
            <ul className="tags">
              {t.branches.tags.map((tag) => (
                <li className="tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
