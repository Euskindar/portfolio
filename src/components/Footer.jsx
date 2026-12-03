// Footer ligero: línea discreta con meta del repositorio y licencia.
// No inventa datos personales ni afirmaciones verificables.

export function Footer({ t }) {
  return (
    <footer className="site-footer" aria-label={t.footerRepo}>
      <span className="site-footer__sep" aria-hidden="true">·</span>
      <span className="site-footer__repo">{t.footerRepo}</span>
      <span className="site-footer__sep" aria-hidden="true">·</span>
      <span className="site-footer__year">2026</span>
      <span className="site-footer__sep" aria-hidden="true">·</span>
      <span className="site-footer__stack">{t.footerStack}</span>
      <span className="site-footer__sep" aria-hidden="true">·</span>
      <span className="site-footer__built">{t.footerBuilt}</span>
      <span className="site-footer__sep" aria-hidden="true">·</span>
      <span className="site-footer__license">MIT</span>
    </footer>
  )
}
