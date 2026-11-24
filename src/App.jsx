import { useEffect, useRef, useState } from 'react'
import { content, links, sections } from './content'
import { EuskindarTheme } from './theme'
import { RepoBar } from './components/RepoBar'
import { CommitRail } from './components/CommitRail'
import { PendingPanel, ProjectCase, ExperienceCase, SectionHead } from './components/Sections'
import { Footer } from './components/Footer'

// Scroll suave a secciones internas (S4 + S12). Delegado en el root para
// que CommitRail.jsx no necesite cambios.
function handleSectionJump(e) {
  const target = e.target.closest('a[href^="#"]')
  if (!target) return

  const hash = target.getAttribute('href').slice(1)
  const el = document.getElementById(hash)
  if (!el) return

  e.preventDefault()

  // Respetar prefers-reduced-motion: salto instantáneo
  const prefersReduced =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  const behavior = prefersReduced ? 'auto' : 'smooth'

  el.scrollIntoView?.({ behavior, block: 'start' })

  // S12 — URL limpia: borrar el hash del historial sin recargar
  try {
    history.replaceState(null, '', window.location.pathname + window.location.search)
  } catch {
    /* jsdom / entorno sin history.replaceState */
  }
}

// S12 — al cargar, si hay hash en la URL, scrollear una vez sin dejarlo
function scrollInitialHash() {
  const hash = window.location.hash.slice(1)
  if (!hash) return
  const el = document.getElementById(hash)
  if (!el) return
  try {
    el.scrollIntoView?.({ block: 'start' })
    history.replaceState(null, '', window.location.pathname + window.location.search)
  } catch {
    /* jsdom / entorno sin history.replaceState */
  }
}

const LANG_KEY = 'portfolio:lang'
const COMMIT_TYPE = Object.fromEntries(sections.map((section) => [section.id, section.type]))
const COMMIT_HASH = Object.fromEntries(sections.map((section) => [section.id, section.hash]))
const CONTENT_KEY = {
  proyectos: 'projects',
  experiencia: 'experience',
  stack: 'stack',
  'sobre-mi': 'about',
  contacto: 'contact',
}

function readStoredLang() {
  // `?lang=en` permite compartir la versión inglesa sin depender del almacenamiento
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'en' || fromUrl === 'es') return fromUrl

  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'es'
  } catch {
    return 'es'
  }
}

export default function App() {
  const [lang, setLang] = useState(readStoredLang)
  const [activeId, setActiveId] = useState(sections[0].id)
  const [slideIndex, setSlideIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)
  const [cvLoading, setCvLoading] = useState(false)
  // El tema inicial lo fija public/boot.js en <html>; aquí solo se lee para el estado.
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'es'
      ? 'Julen Pérez - Portfolio'
      : 'Julen Pérez - Portfolio'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* almacenamiento no disponible: la preferencia dura la sesión */
    }
  }, [lang])

  useEffect(() => {
    const nodes = sections.map((section) => document.getElementById(section.id)).filter(Boolean)
    if (!nodes.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.2, 0.5, 0.9] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  // S12 — al montar, si la URL tiene hash, scrollear sin dejarlo
  useEffect(() => {
    scrollInitialHash()
  }, [])

  // S4 + S10 — delegado en el root: intercepta todos los saltos a sección
  useEffect(() => {
    const app = document.querySelector('.app')
    if (!app) return
    app.addEventListener('click', handleSectionJump)
    return () => app.removeEventListener('click', handleSectionJump)
  }, [])

  const changeLanguage = (next) => setLang(next)
  const toggleTheme = () => setTheme(EuskindarTheme.toggle())

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
    } catch {
      const field = document.createElement('textarea')
      field.value = links.email
      field.setAttribute('readonly', '')
      field.style.position = 'absolute'
      field.style.left = '-9999px'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
    }
    setCopied(true)
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), 2200)
  }

  const head = (id, titleId, intro) => ({
    kicker: t[CONTENT_KEY[id]].kicker,
    hash: COMMIT_HASH[id],
    type: COMMIT_TYPE[id],
    titleId,
    title: t[CONTENT_KEY[id]].title,
    intro,
  })

  return (
    <div className="app">
      <RepoBar
        t={t}
        lang={lang}
        onLanguageChange={changeLanguage}
        commitCount={sections.length}
        theme={theme}
        onThemeChange={toggleTheme}
      />

      <div className="shell">
        <CommitRail t={t} sections={sections} activeId={activeId} />

        <main className="doc">
          <div className="doc__inner">
            <section id="perfil" className="hero" aria-labelledby="perfil-title">
            <p className="hero__path">
              <span>{t.hero.path}</span>
              <span className="hero__path-sep" aria-hidden="true">
                /
              </span>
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

          <section id="proyectos" className="section" aria-labelledby="proyectos-title">
            <SectionHead {...head('proyectos', 'proyectos-title', t.projects.intro)} />
            {t.projects.items.length ? (
              <div className="carousel">
                {(() => {
                  const n = t.projects.items.length;
                  const prevIndex = (slideIndex - 1 + n) % n;
                  const nextIndex = (slideIndex + 1) % n;
                  const peeked = [prevIndex, slideIndex, nextIndex];
                  const positions = ['peek-left', 'active', 'peek-right'];
                  return peeked.map((index, i) => (
                    <div
                      key={t.projects.items[index].slug}
                      id={`case-${t.projects.items[index].slug}`}
                      className={`case-wrapper ${positions[i]}`}
                      onClick={() => setSlideIndex(index)}
                    >
                      <ProjectCase project={t.projects.items[index]} t={t} />
                    </div>
                  ));
                })()}
                <div className="carousel__indicators" role="tablist" aria-label={t.projects.title}>
                  {t.projects.items.map((project, index) => (
                    <button
                      key={index}
                      className={`indicator${index===slideIndex?' active':''}`}
                      role="tab"
                      aria-selected={index===slideIndex}
                      aria-label={project.name}
                      aria-controls={`case-${project.slug}`}
                      tabIndex={index===slideIndex ? 0 : -1}
                      onClick={() => setSlideIndex(index)}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <PendingPanel
                badge={t.pendingBadge}
                title={t.projects.empty}
                note={t.projects.emptyNote}
                action={{ href: links.github, label: t.projects.emptyAction }}
              />
            )}
          </section>

          <section id="experiencia" className="section" aria-labelledby="experiencia-title">
            <SectionHead {...head('experiencia', 'experiencia-title')} />
            {t.experience.items.length ? (
              <div className="exp-list">
                {t.experience.items.map((item) => (
                  <ExperienceCase item={item} key={item.company} />
                ))}
              </div>
            ) : (
              <PendingPanel
                badge={t.pendingBadge}
                title={t.experience.empty}
                note={t.experience.emptyNote}
              />
            )}
          </section>

          <section id="stack" className="section" aria-labelledby="stack-title">
            <SectionHead {...head('stack', 'stack-title')} />
            <div className="stack">
              {t.stack.groups.map((group) => (
                <div className="stack__group" key={group.id}>
                  <h3 className="stack__label">{group.label}</h3>
                  <ul className="stack__items">
                    {group.items.map((item) => (
                      <li className="stack__item" key={item.name}>
                        <span className="stack__name">{item.name}</span>
                        <span className="stack__level" data-level={item.level}>
                          {t.stack.levels[item.level]}
                        </span>
                        {item.note ? <span className="stack__evidence">{item.note}</span> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="stack__note">{t.stack.note}</p>
          </section>

          <section id="sobre-mi" className="section" aria-labelledby="sobre-mi-title">
            <SectionHead {...head('sobre-mi', 'sobre-mi-title')} />
            <ol className="method">
              {t.about.steps.map((step, i) => (
                <li className={`method__step${i % 2 === 0 ? ' method__step--left' : ' method__step--right'}`} key={step.n}>
                  <span className="method__n" aria-hidden="true">{step.n}</span>
                  <div>
                    <h3 className="method__label">{step.label}</h3>
                    <p className="method__text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="contacto" className="section section--release" aria-labelledby="contacto-title">
            <SectionHead {...head('contacto', 'contacto-title')} />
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
          </div>
        </main>
      </div>

      <Footer t={t} />
    </div>
  )
}
