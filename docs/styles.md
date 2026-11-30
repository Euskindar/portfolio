# Styles

## File split

- `src/index.css` — `@font-face` autoalojados, tokens, reset/base, foco, selección, `prefers-reduced-motion`.
- `src/App.css` — barra, rail, hero, paneles, secciones y responsive.
- Ambas hojas se cargan con `<link rel="stylesheet">` en `index.html` (la CSP `style-src 'self'` bloquea los `<style>` que Vite inyecta cuando el CSS se importa desde JS).

CSS plano con custom properties: sin framework, preprocesador, CSS Modules, Tailwind ni CSS-in-JS. Cualquier librería de estilos debe justificarse en `DESIGN.md` antes de entrar.

## Tokens

Definidos en `:root` dentro de `src/index.css`. Los componentes no repiten literales. El estrato oscuro duplica el bloque de tokens bajo `:root[data-theme='dark']` y bajo `@media (prefers-color-scheme: dark) :root:not([data-theme='light'])` (los dos deben mantenerse sincronizados).

| Grupo | Claro | Oscuro |
| --- | --- | --- |
| Superficie | `--paper #fbf6ed`, `--paper-sunk #efebe2`, `--surface #fff` | `#161712`, `#101109`, `#1b1c15` |
| Tinta | `--ink #27241d`, `--ink-dim #3d3a33`, `--ink-soft #56524b`, `--ink-faint #6f6b63` | `#f2f0ea`, `#c9c7bd`, `#a9a79d`, `#8b8980` |
| Reglas | `--rule #dad6cd`, `--rule-soft #efebe2`, `--rule-strong #a5a199`, `--rule-dash #c1bdb5` | `#33342c`, `#26271f`, `#4a4b43`, `#3f4038` |
| Rol estructura | `--blue #2457d6` | `#6f9bff` |
| Rol evidencia | `--green #2e7d5b` | `#4fbb8b` |
| Rol atención | `--orange #d94f2b`, `--orange-ink #b03c1d` | `#ff7a52`, `#ff9a78` |
| Derivados | `--on-accent #fff`, `--green-strong #245f45`, `--blueprint #a5a199` | `#0e0f0b`, `#6acb9f`, `#5c5e54` |
| Diff | `--add-bg/ink #e5f1e8/#1f5b3e`, `--del-bg/ink #fbe7e2/#8a2f1a` | `#1a2c22/#6acb9f`, `#2c1b14/#ff9a78` |
| Conmutador | `--switch-shift: 0` | `100%` |
| Tipografía | `--font-display`, `--font-mono`, `--text-xs/sm/base/lede/h2/h1` | (igual) |
| Métrica | `--bar-h 3.5rem`, `--rail-w 21.375rem`, `--pad-x`, `--measure 40rem` | (igual) |

El naranja puro `--orange` solo se usa en nodos, badges y filetes (elementos no textuales). Para texto sobre papel, `--orange-ink`. Las alfas de azul (carril sin rellenar y anillo del nodo activo) usan `color-mix(in srgb, var(--blue) N%, transparent)`, así heredan el acento de cada tema.

### Rampa Stone (tema claro)

Los neutros del tema claro salen de una única rampa cálida de nueve pasos, aportada por el usuario como referencia cromática para suavizar la vista hacia tonos café. Ningún neutro nuevo debe escribirse como literal fuera de ella:

| Paso | Hex | Token |
| --- | --- | --- |
| 50 | `#fbf6ed` | `--paper` |
| 100 | `#efebe2` | `--paper-sunk`, `--rule-soft` |
| 200 | `#dad6cd` | `--rule` |
| 300 | `#c1bdb5` | `--rule-dash` |
| 400 | `#a5a199` | `--rule-strong`, `--blueprint` |
| 600 | `#6f6b63` | `--ink-faint` |
| 700 | `#56524b` | `--ink-soft` |
| 800 | `#3d3a33` | `--ink-dim` |
| 900 | `#27241d` | `--ink` |

Contraste medido (WCAG 2.1, sobre `--paper`): `ink` 14.38, `ink-dim` 10.54, `ink-soft` 7.21, `ink-faint` 4.93. La escalera de tinta queda más comprimida que antes (era 17.5 / 7.7 / 6.2 / 4.8), así que la jerarquía recae más en peso y tamaño; si se necesita más separación tonal, el siguiente paso es introducir los puntos medios 750/650, nunca saltarse el mínimo AA. Los acentos semánticos y los tintes de diff **no** forman parte de la rampa y no cambian con ella. El tema oscuro es independiente.

## Tipografía

Autoalojada en `public/fonts/`, servida desde el propio host. Sin peticiones a Google Fonts en runtime.

- **Archivo** variable 400–800, subsets `latin` y `latin-ext`. Preload de `archivo-400-800-latin.woff2` en `index.html`.
- **Azeret Mono** 400 y 500, mismos subsets.

Cada `@font-face` declara `unicode-range`, así el navegador solo descarga el subset que necesita. `font-display: swap`.

Párrafos con `text-wrap: pretty`; titulares con `text-wrap: balance`. El detector de UI marca viudas y texto funcional por debajo de 11px: `--text-xs` (0.6875rem) es el suelo.

### Regla de tipografía (S20)

Ningún componente repite un `font-size` literal. Cada tamaño se expresa como `var(--text-*)` desde la escala definida en `:root` de `src/index.css`:

| Token | Uso |
| --- | --- |
| `--text-3xs` | badges de nivel stack |
| `--text-2xs` | hints, estado, footer |
| `--text-xs` | labels, mono metadata, diff |
| `--text-caption` | líneas de diff |
| `--text-sm` | botones, switch, mono normal |
| `--text-base` | cuerpo de texto, notas |
| `--text-lg` | titulares de sección, empresa |
| `--text-lede` | cuerpo grande |
| `--text-h2` | titulares H2 |
| `--text-h1` | titular H1 / hero |

En `@media (min-width: 1700px)` todos se elevan proporcionalmente (~1.1-1.2×). Los `clamp()` de `lede/h2/h1` mantienen su rango mínimo; solo se eleva el techo.

## Clases

Convención BEM abreviada (`bloque__elemento--variante`).

- Barra: `.bar`, `.bar__crumbs`, `.bar__owner`, `.bar__repo`, `.bar__slash`, `.bar__count`, `.bar__file`, `.bar__spacer`, `.lang`, `.lang__btn`.
- Chips/tags: `.chip`, `.chip--main`, `.chip--type`, `.tag`.
- Rail: `.rail`, `.rail__title`, `.rail__hint`, `.rail__list`, `.rail__lane`, `.rail__lane-fill`, `.commit`, `.commit__dot--{blue|green|orange|gray}`, `.commit__hash`, `.commit__msg`, `.commit__sub`.
- Hero: `.hero`, `.hero__path`, `.hero__path-file`, `.hero__title`, `.hero__lede`, `.hero__panels`, `.actions`, `.actions__primary` (botón primario + subtítulo apilados), `.actions__hint`.
- Botones: `.btn`, `.btn--solid`, `.btn--contact`, `.btn--muted`, `.btn__note`, `.btn__icon` (icono inline SVG), `.btn--loading` + `.btn__spinner` (feedback de descarga del CV).
- Paneles y diff: `.panel`, `.panel__head`, `.diff`, `.diff__line--{add|del}`, `.branches`, `.branches__list`, `.branches__link`, `.branches__name`, `.branches__status`, `.tags`.
- Secciones: `.section`, `.section--release`, `.sec-head`, `.sec-head__meta`, `.sec-head__title`, `.sec-head__intro`.
- Estados: `.pending`, `.pending__badge`, `.pending__title`, `.pending__note`, `.pending__action`.
- Casos: `.cases`, `.case`, `.case__head`, `.case__branch`, `.case__status`, `.case__title`, `.case__fields`, `.case__row`, `.case__links`.
- Carrusel: `.carousel`, `.case-wrapper` (`.peek-left`, `.active`, `.peek-right` — la activa centrada y las vecinas asomando, clicables para activarlas), `.carousel__indicators`, `.indicator` (`.active`).
- Experiencia: `.exp-list`, `.exp`, `.exp__head`, `.exp__company`, `.exp__dates`, `.exp__role`, `.exp__evidence`.
- Stack y método: `.stack`, `.stack__group`, `.stack__label`, `.stack__items`, `.stack__item`, `.stack__name`, `.stack__level` (con `data-level={production|solid|foundations|certified|advanced}`), `.stack__evidence` (nota por tecnología), `.stack__note` (párrafo de sección), `.method`, `.method__step` (con `--left`/`--right` para la alternancia), `.method__n` (número grande decorativo, `aria-hidden`), `.method__label`, `.method__text`.
- Contacto: `.contact__lede`, `.contact__actions`, `.contact__list`, `.contact__row`, `.contact__pending`, `.link`, `.foot`, `.foot__top`.
- Footer: `.site-footer`, `.site-footer__sep`, `.site-footer__repo`, `.site-footer__year`, `.site-footer__stack`, `.site-footer__built` (línea mono compacta; `Footer.jsx`).

## Breakpoints

| Ancho | Cambios |
| --- | --- |
| ≤ 1180px | Stack de 4 a 2 columnas |
| ≤ 960px | El rail lateral pasa a tira horizontal sticky; hero y contacto a una columna |
| ≤ 640px | Se ocultan metadatos secundarios de la barra; acciones a ancho completo; filas `dl` a una columna |

El layout no debe generar scroll horizontal. Comprobado hasta 492px de ancho CSS (límite del Edge headless disponible).

## Accesibilidad y movimiento

- Foco visible global: `outline: 2px solid var(--blue)` con offset 3px. Nunca se elimina.
- `prefers-reduced-motion`: desactiva `scroll-behavior` y reduce animaciones/transiciones a 0.001ms.
- El estado activo del rail usa `aria-current`, no solo color.
- Todo texto de apoyo está por encima de 4.5:1 sobre su superficie.

## Gotchas

- El tema viaja en `data-theme` en `<html>`: `public/boot.js` lo pre-pinta (`?theme=` > `localStorage 'portfolio:theme'` > `prefers-color-scheme`) y `src/theme.js` alterna. No inyectar `<style>` ni usar el atributo `style=`: la CSP es `style-src 'self'` y los tokens viven solo en `src/index.css`. La manipulación de estilos vía CSSOM (`el.style.setProperty`) sí está permitida.
- El progreso del carril del rail y los fades de sección se animan con scroll-driven animations en CSS (`animation-timeline` sobre `.doc`); `CommitRail.jsx` ya no usa CSSOM ni `useLayoutEffect`.
- El conmutador de tema es una pill de dos caras (`.switch`, glifos `☀`/`☾` con `currentColor`, formato portado del proyecto `github.io` por legibilidad en ambos temas); las caras activas se colorean con `--paper` sobre el pulgar `--ink`. El conmutador conserva `role="switch"` + `aria-checked`.
- Las cuatro caras del conmutador (`.switch__face`) son `position: absolute` y necesitan su `left` explícito: `light`/`es` a `2px` y `dark`/`en` a `24px`. Sin él, `left: auto` las apila en la misma posición estática y las dos etiquetas se superponen en la mitad izquierda del pill (bug real de la pill ES/EN). Toda cara nueva debe entrar en esas dos reglas agrupadas.
- Las cadenas visibles son bilingües ES/EN y viven en `src/content.js`; los comentarios de código, en español.
- El color de papel del tema claro está replicado fuera de `src/index.css`: `index.html` (`<meta name="theme-color">`), `public/boot.js` y `src/theme.js` (`COLORS.light`, pinta el fondo antes de cargar CSS) y `public/favicon.svg`. Al cambiar `--paper` hay que actualizar los cuatro o queda un destello del papel viejo y el tono del chrome móvil desincronizado.
- Escalado tipográfico para PC: la escala COMPLETA de tokens `--text-*` se eleva en `@media (min-width: 1700px)` (~1.1-1.2×) para que un 1440p al 100% ≈ la escala que el usuario ve al 125% de zoom; por debajo de 1700px no cambia nada. Cualquier `font-size` literal está prohibido: ver «Regla de tipografía (S20)».
- `.app` usa `overflow: clip` (NO `hidden`): `hidden` crea contenedor de scroll programático y `scrollIntoView` desplazaba el `.app` 3.5rem, metiendo `.hero__path` bajo la barra sticky (bug 1/S13). `.doc` tiene `padding-top ≥ --bar-h` por el mismo motivo.
- El carrusel de proyectos apila los slides con CSS grid (`.carousel { display: grid }` + `.case-wrapper { grid-area: 1/1; justify-self: center }`): altura = tarjeta más alta. Nunca `position: absolute` sin altura en flujo (colapsa a 0 y desaparece en navegador; jsdom no lo ve). Las tarjetas vecinas asoman con `translateX(±110%) scale(.88)` (transform = layout, no animación: en `prefers-reduced-motion` solo se apaga el `transition`); `.doc` corta el desbordamiento con `overflow-x: hidden` y los indicadores van en `grid-row: 2`.
- Los enlaces de contacto usan `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))`: una fila en pantallas amplias y columnas fluidas según espacio, sin breakpoints frágiles.
- El detector de Impeccable no evalúa reglas de elemento con `detect src/`; usar `detect --cdp <puerto>` contra el dev server (ver `docs/testing.md`).
- Si cambian tokens, tipografía, breakpoints o clases, actualizar este archivo y `DESIGN.md` en el mismo cambio.
