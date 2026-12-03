// Conmutador de tema: alterna claro/oscuro y sincroniza los metas theme-color.
// El estado inicial lo fija public/boot.js antes del primer pintado; aquí solo
// toca el documento en el evento del usuario. Los tokens viven en src/index.css.
//
// Animación: View Transition API con círculo que se expande desde el centro
// de la pantalla. Se respeta prefers-reduced-motion.
const THEME_KEY = 'portfolio:theme'
const COLORS = { light: '#fbf6ed', dark: '#161712' }

export const EuskindarTheme = {
  key: THEME_KEY,
  colors: COLORS,

  // Aplica el tema en el documento y lo devuelve; App lo guarda en estado
  // para que el switch re-renderice. Devolver evita leer el DOM dos veces.
  //
  // @param {HTMLElement|null} [ref] — elemento del botón; si existe y el
  //   navegador soporta View Transitions, se anima el círculo.
  toggle(ref) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'

    // El cambio de tema debe ocurrir DENTRO del callback de la View Transition
    // para que el navegador capture el estado viejo y el nuevo y anime entre
    // ellos. Si se aplica fuera, ambas capturas son iguales y no hay círculo.
    const applyTheme = () => {
      document.documentElement.dataset.theme = next
    }

    if (
      ref &&
      document.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document.startViewTransition(applyTheme)
    } else {
      applyTheme()
    }

    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      /* almacenamiento bloqueado: el cambio sigue aplicándose en la sesión */
    }

    // Las dos metas declaran media queries para el caso sin JS; aquí se fijan
    // ambas al color real para que el override manual también se refleje.
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute('content', COLORS[next])
    }

    return next
  },
}
