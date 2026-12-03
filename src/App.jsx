import { useEffect, useRef, useState } from 'react'
import { content, links, sections } from './content'
import { EuskindarTheme } from './theme'
import { RepoBar } from './components/RepoBar'
import { CommitRail } from './components/CommitRail'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { StackSection } from './components/StackSection'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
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
  const themeToggleRef = useRef(null)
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
  const toggleTheme = () => setTheme(EuskindarTheme.toggle(themeToggleRef.current))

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
            <HeroSection t={t} cvLoading={cvLoading} setCvLoading={setCvLoading} />

            <ProjectsSection
              head={head('proyectos', 'proyectos-title', t.projects.intro)}
              slideIndex={slideIndex}
              setSlideIndex={setSlideIndex}
              t={t}
            />

            <ExperienceSection
              head={head('experiencia', 'experiencia-title')}
              t={t}
            />

            <StackSection
              head={head('stack', 'stack-title')}
              t={t}
            />

            <AboutSection
              head={head('sobre-mi', 'sobre-mi-title')}
              t={t}
            />

            <ContactSection
              head={head('contacto', 'contacto-title')}
              t={t}
              copied={copied}
              copyEmail={copyEmail}
            />

            <Footer t={t} />
          </div>
        </main>
      </div>
    </div>
  )
}
