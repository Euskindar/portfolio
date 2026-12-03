import { SectionHead } from './Sections'

export function ContactSection({ head, t, copied, copyEmail }) {
  return (
    <section id="contacto" className="section section--release" aria-labelledby="contacto-title">
      <SectionHead {...head} />
      <p className="contact__lede">{t.contact.lede}</p>

      <div className="contact__actions">
        <a className="btn btn--contact" href={`mailto:${links.email}`}>
          {t.contact.primary} <span aria-hidden="true">→</span>
        </a>
        <button type="button" className="btn" onClick={copyEmail}>
          {copied ? t.contact.copied : t.contact.copy}
          <svg className="btn__icon" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          <span className="visually-hidden"> {links.email}</span>
        </button>
        <span role="status" aria-live="polite" className="visually-hidden">
          {copied ? t.contact.copied : ''}
        </span>
      </div>

      <dl className="contact__list">
        <div className="contact__row">
          <dt>{t.contact.github}</dt>
          <dd>
            <a className="link" href={links.github} target="_blank" rel="noreferrer">
              Euskindar <span aria-hidden="true">↗</span>
            </a>
          </dd>
        </div>
        <div className="contact__row">
          <dt>{t.contact.linkedin}</dt>
          <dd>
            {links.linkedin ? (
              <a className="link" href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="contact__pending">{t.contact.linkedinPending}</span>
            )}
          </dd>
        </div>
        <div className="contact__row">
          <dt>{t.contact.cv}</dt>
          <dd>
            {links.cv ? (
              <a className="link" href={links.cv} download>
                PDF
              </a>
            ) : (
              <span className="contact__pending">
                {t.contact.cvPending}
                <em className="contact__pending-note">{t.contact.cvPendingNote}</em>
              </span>
            )}
          </dd>
        </div>
      </dl>

      <footer className="foot">
        <a className="foot__top" href="#perfil">
          {t.contact.backTop} <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </section>
  )
}

const links = {
  email: 'julenjph@hotmail.com',
  github: 'https://github.com/Euskindar',
  linkedin: 'https://www.linkedin.com/in/julen-perez-hernandez',
  cv: null,
}
