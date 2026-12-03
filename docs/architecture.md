# Architecture

## Overview

Aplicación React de una sola página, cliente puro, construida con Vite 8. No hay router, backend, capa de datos, estado global ni persistencia más allá de la preferencia de idioma en `localStorage`.

La home es una superficie única: un perfil de repositorio con seis secciones ancladas. Toda la navegación es intra-página.

## Runtime flow

1. `index.html` carga `/boot.js` (`defer`) y `/src/main.jsx` en `#root`.
2. `boot.js` pre-pinta el tema en `<html>` antes del primer render: `?theme=` → `localStorage 'portfolio:theme'` → `prefers-color-scheme`, y sincroniza los metas `theme-color` (sin CSS inyectado; los tokens viven en `src/index.css`).
3. `index.html` carga `src/index.css` y `src/App.css` por `<link>` (compatible con la CSP) y `main.jsx` monta `<App />` en `<StrictMode>`.
4. `App.jsx` resuelve el idioma (`?lang=` → `localStorage` → `es`) y el tema (lee `data-theme` de `<html>`), renderiza la barra, el rail y las seis secciones.
5. Un `IntersectionObserver` sigue la sección visible y actualiza `activeId`; el rail refleja el estado activo con `aria-current`. El progreso del carril y los fades de sección se animan con scroll-driven animations en CSS (sin CSSOM).
6. El cambio de idioma actualiza `content[lang]`, `document.documentElement.lang` y `document.title`, y guarda la preferencia. El conmutador de tema llama a `EuskindarTheme.toggle()` (`src/theme.js`), que alterna `data-theme`, persiste en `localStorage` y sincroniza los metas.
7. Un manejador delegado de clics en la raíz `.app` intercepta todos los enlaces internos `a[href^="#"]` (rail, hero, ramas, contacto, footer): hace scroll suave a la sección (instantáneo con `prefers-reduced-motion`) y mantiene la URL siempre como base — sin hash persistente; si la página arranca con un hash, hace scroll único y lo limpia (`history.replaceState`).

## File map

| Path | Responsibility |
| --- | --- |
| `index.html` | Entrada HTML: CSP, `#root`, `<link>` a las dos hojas CSS, metadatos, dos metas `theme-color` con media, favicon y preload de fuente |
| `public/boot.js` | Pre-pintado del tema en `<html>` antes del primer render; compartición de estado con `src/theme.js` |
| `src/main.jsx` | Raíz React, `StrictMode`, import del CSS global |
| `src/App.jsx` | Composición de la página: importa `HeroSection`, `ProjectsSection`, `ExperienceSection`, `StackSection`, `AboutSection`, `ContactSection`; idioma, tema (estado local), observador de sección activa, carrusel de proyectos, salto suave a secciones (URL base), descarga CV con feedback, copia de email |
| `src/theme.js` | `EuskindarTheme`: alterna `data-theme`, persiste la preferencia y sincroniza los metas `theme-color` |
| `src/content.js` | Única fuente de contenido ES/EN, `links` (email, GitHub, LinkedIn, CV) y `sections` (id, hash, tipo, nodo) |
| `src/components/RepoBar.jsx` | Barra de repositorio, conmutador ES/EN y switch de tema (pill de dos caras con glifos `☀`/`☾`) |
| `src/components/CommitRail.jsx` | Grafo/índice de commits con carril de progreso |
| `src/components/HeroSection.jsx` | Sección hero: título del perfil, path del repo, enlaces a contacto/proyectos, botón CV, spinner de carga, panel diff, ramas de proyectos y etiquetas |
| `src/components/ProjectsSection.jsx` | Sección proyectos: encabezado, carrusel con indicadores (`role="tab"`), peek de tarjetas vecinas, estado pendiente |
| `src/components/ExperienceSection.jsx` | Sección experiencia: encabezado, entradas por puesto (empresa/rol/fechas), estado pendiente |
| `src/components/StackSection.jsx` | Sección stack: encabezado, etiquetas de nivel localizadas, tecnologías con nota de evidencia |
| `src/components/AboutSection.jsx` | Sección about: encabezado, pasos del método (número, etiqueta, texto), alternancia `method__step--left`/`--right` |
| `src/components/ContactSection.jsx` | Sección contacto: encabezado, enlace mailto, botón copiar email, LinkedIn, GitHub, estado pendiente de CV, botón "volver al inicio del historial" |
| `src/components/Footer.jsx` | Footer técnico compacto (línea mono de repo/stack/año), presentacional |
| `src/App.css` | Estilos de estructura y componentes |
| `src/index.css` | `@font-face`, tokens, base, accesibilidad y reduced-motion |
| `public/fonts/` | Archivo y Azeret Mono autoalojadas (woff2, subsets latin/latin-ext) |
| `public/favicon.svg` | Marca gráfica del grafo |
| `public/Julen_Perez_Hernandez_CV.pdf` | CV descargable; `links.cv` lo resuelve con `import.meta.env.BASE_URL` |
| `vite.config.js` | Configuración de Vite con `@vitejs/plugin-react` y PWA |
| `eslint.config.js` | ESLint 9 flat config (JS/JSX; `react/prop-types` desactivado: no hay PropTypes ni TS) |

## Contrato de contenido

`src/content.js` es el punto único de edición de datos reales:

- `content.es` y `content.en` deben tener **las mismas claves** de objeto. Si se añade una cadena, se añade en ambos idiomas (`content.test.js` lo verifica; los arrays cuentan como hoja).
- `links` es independiente del idioma. Un enlace vacío (`''`) no se renderiza: LinkedIn y CV se muestran como pendientes hasta que existan. Actualmente `linkedin` y `cv` están poblados.
- `sections` define el orden de lectura, el hash y el color de nodo de cada sección. El rail y el observador se derivan de ahí.
- `projects.items[]`: `{ slug, name, status, problem, role, stack, decision, result, links[] }`. `status` es un token neutro tipo git (p. ej. `production · honor-grade`) que se muestra en la tarjeta y en el panel branches del hero. `links[]` son `{ href, label }`; un proyecto interno/privado lleva `links: []` (sin enlace roto).
- `experience.items[]`: `{ company, role, dates, evidence }`. La UI muestra la lista; si está vacía, cae a `PendingPanel`.
- `stack.groups[].items[]`: `{ name, level, note }`. `level` es una clave neutra (`production`, `solid`, `foundations`, `certified`, `advanced`) cuya etiqueta localizada vive en `stack.levels`; `note` es la evidencia por tecnología.
- No rellenar con datos de ejemplo: lo que falte queda vacío y la UI lo marca como pendiente.
- Los textos se aplanan por objeto (`t.hero`, `t.projects`, …). `CONTENT_KEY` en `App.jsx` mapea id de sección → clave de contenido.

## Boundaries and extension notes

- Sin router. Añadir rutas exige un router y fallback de hosting estático; actualizar `docs/deploy.md` en el mismo cambio.
- Sin capa de datos. El contenido es estático por diseño; si algún día llega de una API, documentar el contrato aquí.
- Las decisiones visuales viven en `DESIGN.md`; la verdad de producto en `PRODUCT.md`; la superficie y su contrato de dirección en `.impeccable/surfaces/src-app-jsx.md`.
- Actualizar este archivo cuando cambien entrypoints, contratos de componente, flujo de datos o dependencias mayores.
