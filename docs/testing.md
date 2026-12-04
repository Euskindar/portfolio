# Testing and verification

## Current state

Hay suite automatizada con **Vitest 5 + Testing Library** (jsdom): script `test` (`vitest`, watch) y `npx vitest run` (una pasada). `package.json` expone `dev`, `build`, `lint`, `preview`, `test`, `audit:a11y`, `gwd:audit`, `postinstall`, `security:audit` y `review`.

Los tests se ejecutan en CI (`.github/workflows/ci.yml`): `npm run lint` → `npx vitest run` → `npm run build` → `npm run security:audit`.

Las comprobaciones reales de esta superficie son: tests, lint, build, detector de UI contra el navegador y smoke test manual.

## Standard checks

Desde la raíz del repositorio:

```bash
npm test          # Vitest en watch (desarrollo)
npx vitest run    # una pasada, como en CI
npm run lint      # ESLint 9, JS/JSX, ignora dist
npm run build     # build de producción; detecta imports y bundling
```

Lint focalizado: `npx eslint src/App.jsx`.

## Smoke test manual

Con `npm run dev`, verificar:

- HMR: al editar `src/*.css` o `src/*.jsx`, el navegador aplica el cambio sin recargar. Si no lo hace, revisar el punto de `vite.config.js` en «Gotchas de entorno».

- La home carga sin errores de consola y muestra la barra, el rail y las seis secciones.
- El rail marca la sección visible (`aria-current`) y el carril se rellena al hacer scroll.
- El conmutador ES/EN cambia todo el texto, `document.title` y `document.documentElement.lang`; la preferencia persiste al recargar.
- `?lang=en` abre la versión inglesa sin depender de `localStorage`.
- Hover de botones/enlaces y foco de teclado visibles en todos los interactivos.
- Copiar email funciona (con fallback si `navigator.clipboard` no está disponible) y el texto vuelve a «Copiar dirección» tras ~2 s.
- LinkedIn y CV se muestran como disponibles (enlace real); no hay estado pendiente.
- Sin scroll horizontal de 360px a 1440px+.
- `prefers-reduced-motion` desactiva scroll suave y animaciones.

## UI review gate

Antes de commitear cambios visibles: `/design-review` y hallazgos P0–P3 en el resumen.

## Gotchas de entorno

- **HMR en WSL sobre `F:`** — el repositorio vive en un montaje `9p` (`df -T .`), que no propaga eventos `inotify`. Sin polling, Vite no detecta ediciones y parece que "el HMR no funciona" hasta reiniciar el server. `vite.config.js` declara `server.watch.usePolling: true` con `interval: 300` solo para `npm run dev`; no afecta al build. Si el árbol creciera mucho, subir el intervalo antes que desactivarlo. `npm run dev -- --force` re-optimiza dependencias cuando hace falta una recarga limpia.

El detector por ficheros (`detect src/`) **no cubre reglas de elemento** (tamaño de texto, viudas, contraste medido). Para eso, escanear el dev server por CDP:

```bash
# Arrancar Edge headless con depuración remota
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
  --headless=new --disable-gpu --remote-debugging-port=9222 \
  --remote-allow-origins=* --window-size=1440,900 "http://127.0.0.1:5173/"

sh ~/.agents/skills/impeccable/scripts/impeccable detect --cdp 9222 --json
```

Repetir con `--window-size=492,900` en otro puerto (`9223`) para el pase estrecho. Edge headless no baja de ~492px de ancho CSS; para 390px usar un iframe temporal y borrarlo antes de commitear.

Criterio de cierre: 0 hallazgos primarios en ambos pases. Los avisos (advisory) no bloquean.

## Automated tests

Convención actual:

- Ubicación: `src/__tests__/`, ficheros `*.test.jsx` (y `*.test.js` para tests de datos).
- Entorno: jsdom (`vitest.config.ts`) con `setupTests.js`, que stubbea `IntersectionObserver` (lo usan el rail y el observer de secciones).
- Se asertan textos reales renderizados por la UI y datos de `content.js`.

Suite por área (cada fichero cubre una funcionalidad):

- `App.test.jsx` — render de la app, idioma (ES→EN, persistencia en `localStorage`, `document.documentElement.lang`), tema (claro→oscuro) y URL base al pulsar un salto de sección (sin hash).
- `rail.test.jsx` — el rail de commits muestra un enlace `#id` por sección, con su hash y tipo, y se traduce al cambiar de idioma.
- `content.test.js` — paridad bilingüe: ES y EN exponen exactamente las mismas claves; coherencia de `sections`, `rail` y `links`.
- `contact.test.jsx` — estados pendientes (LinkedIn/CV cuando `links` está vacío) y copiar email con mock de `navigator.clipboard` (botón "Copiar email" / "Copy email").
- `sections.test.jsx` — contenido real renderizado: proyectos (nombre + badge `status`, traducción, carrusel con un indicador por proyecto), experiencia (empresa/rol/fechas) y stack (etiquetas de nivel localizadas + nota de evidencia).

Tests de componentes (nivel unitario, cada sección como componente independiente):

- `HeroSection.test.jsx` — título del perfil (split por `<br />`), path del repositorio, enlaces a contacto/proyectos, botón CV, spinner de carga, panel diff, ramas de proyectos y etiquetas.
- `ProjectsSection.test.jsx` — encabezado, botones del carrusel, indicadores (`role="tab"`), peek de tarjetas vecinas, estado pendiente, accesibilidad (aria-label en indicadores) y traducción ES/EN.
- `ExperienceSection.test.jsx` — encabezado, entradas por puesto (empresa/rol/fechas), estado pendiente y traducción ES/EN.
- `StackSection.test.jsx` — encabezado, etiquetas de nivel localizadas, tecnologías con nota de evidencia, nivel por tecnología (verificado con `data-level`) y traducción ES/EN.
- `AboutSection.test.jsx` — encabezado, pasos del método (número, etiqueta, texto), alternancia `method__step--left`/`--right` y traducción ES/EN.
- `ContactSection.test.jsx` — encabezado, enlace mailto, botón copiar email, LinkedIn, GitHub, CV descargable, botón "volver al inicio del historial" y traducción ES/EN.

> Las suites JSX requieren `@testing-library/dom` (peer dependency de `@testing-library/react`); debe estar instalada explícitamente. Las interacciones usan `fireEvent` (envuelve en `act`), no `.click()` nativo, para que React 19 vuelque el estado.

Al añadir tests nuevos:

1. Reutilizar el entorno jsdom y los stubs de `setupTests.js`; no duplicar stubs por fichero.
2. Mantener `npx vitest run` en verde antes de commitear (CI lo ejecuta y bloquea el merge).
3. Actualizar esta guía y `docs/architecture.md` si cambia el orden de verificación obligatorio.

> **Nota de entorno:** si `vitest`/`build` fallan al arrancar con `Cannot find native binding` (rolldown) o `ERESOLVE` (eslint 10 vs `eslint-plugin-react` 7.37), el problema es de `node_modules`/`package.json`, no de los tests. Reinstala desde cero (`rm -rf node_modules package-lock.json && npm i`) en un entorno con versiones alineadas antes de ejecutar la suite.
