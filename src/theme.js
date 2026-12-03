// Conmutador de tema: alterna claro/oscuro y sincroniza los metas theme-color.
// El estado inicial lo fija public/boot.js antes del primer pintado; aquí solo
// toca el documento en el evento del usuario. Los tokens viven en src/index.css.
//
// Animación: View Transition API con círculo que se expande desde el centro
// del botón de conmutación. Se respeta prefers-reduced-motion.
const THEME_KEY = 'portfolio:theme'
const COLORS = { light: '#fbf6ed', dark: '#161712' }

export const EuskindarTheme = {
  key: THEME_KEY,
  colors: COLORS,

  // Aplica el tema en el documento y lo devuelve; App lo guarda en estado
  // para que el switch re-renderice. Devolver evita leer el DOM dos veces.
  //
  // @param {HTMLElement|null} [ref] — elemento del botón (para centrar el círculo).
  toggle(ref) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'

    // Animación View Transition API: círculo que se expande desde el centro del botón.
    if (
      ref &&
      document.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // Círculo desde el centro de la pantalla, no desde el botón.
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      const maxRadius = Math.hypot(window.innerWidth, window.innerHeight)

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${cx}px ${cy}px)`,
            `circle(${maxRadius}px at ${cx}px ${cy}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)',
        }
      )
    }

    document.documentElement.dataset.theme = next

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
