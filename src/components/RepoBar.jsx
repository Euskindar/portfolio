import { useRef } from 'react'

export function RepoBar({ t, lang, onLanguageChange, commitCount, theme, onThemeChange }) {
  const isDark = theme === 'dark'
  const themeToggleRef = useRef(null)

  return (
    <header className="bar">
      <div className="bar__crumbs">
        <span className="bar__owner">{t.repo.owner}</span>
        <span className="bar__slash" aria-hidden="true">
          /
        </span>
        <strong className="bar__repo">{t.repo.name}</strong>
      </div>

      <span className="chip chip--main">{t.repo.branch}</span>
      <span className="bar__count">{t.commitsLabel(commitCount)}</span>

      <div className="bar__spacer" />

      {/* Conmutador de idioma: un solo botón de dos caras, todo el pill clicable */}
      <button
        type="button"
        className="switch switch--lang"
        data-lang={lang}
        aria-label={t.langToggleLabel(lang === 'en')}
        onClick={() => onLanguageChange(lang === 'en' ? 'es' : 'en')}
      >
        <span className="switch__face" data-face="es" aria-hidden="true">
          ES
        </span>
        <span className="switch__face" data-face="en" aria-hidden="true">
          EN
        </span>
        <span className="switch__thumb" aria-hidden="true" />
      </button>

      <button
        type="button"
        ref={themeToggleRef}
        className="switch switch--theme"
        role="switch"
        aria-checked={isDark}
        aria-label={t.themeToggleLabel(isDark)}
        onClick={() => onThemeChange(themeToggleRef.current)}
      >
        <span className="switch__thumb" aria-hidden="true" />
        <span className="switch__face" data-face="light" aria-hidden="true">
          ☀
        </span>
        <span className="switch__face" data-face="dark" aria-hidden="true">
          ☾
        </span>
      </button>

      <span className="bar__file">{t.repo.file}</span>
    </header>
  )
}
