# Feature: portfolio-content

Primer llenado real del portfolio (6 secciones, bilingüe ES/EN) desde `INSTRUCCIONES_PORTFOLIO.docx`, sin datos inventados.
Branch: `feature/portfolio-content` (base `develop`). Delivery: `ask-on-risk`. Runner: `npx vitest run` · `npm run lint` · `npm run build`.

## Specs

S1 — Hero. H1 verbatim (Opción B elegida por el usuario): "De la arquitectura web al soporte en hierro." Subtítulo/lede adaptado del documento: "Ingeniero Informático. Desarrollo full-stack, apps Android nativas y diagnóstico de hardware." Lede mixto: "Soy Julen Pérez, Ingeniero Informático por la UCO. Me muevo entre el desarrollo de software (web y Android nativo) y el soporte técnico de hardware. Me gusta entender el sistema completo: desde la consulta SQL o la interfaz en Kotlin hasta la placa base y la BIOS. Orientado a entregar soluciones que se puedan medir y mantener." ES/EN.

S2 — Diff. added verbatim del documento:
- "+ mobile: app Android nativa desde cero (Kotlin/Compose) · Matrícula de Honor"
- "+ fullstack: renovación de cartera de contratación en Hospital Reina Sofía (+500 usuarios)"
- "+ hardware: montaje, optimización BIOS y diagnóstico en +15 equipos completos"
removed (asunción marcada: el usuario sugirió pasar web/arquitectura al formato deleted por estar en desarrollo): "- web/arquitectura: configurador de PCs en desarrollo (aún sin release tangible)". El contador del panel (`+04 −01`, App.jsx:164) pasa a ser dinámico según `added.length`/`removed.length`.

S3 — Projects. `items[]` con campos `slug, name, problem, role, stack, decision, result, links[], status`. Textos del documento adaptados ligeramente. ES/EN.
- P1 "App Android Nativa — TFG (UCO)": status "production · honor-grade"; link `https://github.com/Euskindar/TFG` (decisión explícita del usuario).
- P2 "Portal Web de Cartera de Contratación — H.U. Reina Sofía": status "deployed · internal"; interno institucional, sin repo público.
- P3 "Configurador y Soporte Técnico de PCs a Medida": status "active-dev · wip"; repo `PC-Factory` es privado → "código bajo petición", sin enlace público roto.
`ProjectCase` (Sections.jsx) renderiza el badge `status` en la cabecera.

S4 — Experience. `items[]` con `company, role, dates, evidence`. Reemplaza el `PendingPanel` por una lista. ES/EN. Entradas del documento:
- Hardware independiente / autodidacta — "Técnico de Hardware y Soporte Informático" — "Continuada" — +15 equipos completos.
- Universidad de Córdoba — "Desarrollador de Aplicaciones Móviles (TFG)" — "Enero 2023 – Septiembre 2023" — Matrícula de Honor.
- Hospital Universitario Reina Sofía — "Desarrollador Web Full-Stack (Prácticas)" — "Mayo 2022 – Agosto 2022" — +500 empleados.

S5 — Stack. `groups[].items[]` pasa de strings a `{name, level, note}`. Niveles con clave neutra + etiqueta localizada en `stack.levels`: `production, solid, foundations, certified, advanced`. Grupos del documento: `frontend_mobile`, `backend_data`, `redes_vcs_calidad` (sustituye al genérico QA/DevOps), `hardware_sistemas`. Contenido y notas de evidencia del documento. ES/EN.

S6 — About. `steps[]` actualizados del documento: 01 Diagnosticar (requisitos reales, síntoma, verificable), 02 Construir (solución limpia y mantenible, rol y stack explícitos), 03 Verificar (intacto: "Sin «debería funcionar»."), 04 Entregar (documentación, traspaso claro y soporte). ES/EN.

S7 — Contact. `links.linkedin = "https://www.linkedin.com/in/julen-perez-hernandez"`. `links.cv = import.meta.env.BASE_URL + "Julen_Perez_Hernandez_CV.pdf"`; copiar el PDF desde `/f/ESCRITORIO/CURROS/Julen_Perez_Hernandez_CV.pdf` a `public/`. Email `julenjph@hotmail.com` y GitHub `Euskindar` confirmados.

S8 — Paridad bilingüe. ES y EN exponen exactamente las mismas claves de objeto (`content.test.js`). Toda clave nueva (`experience.items`, `stack.levels`, `projects.items`, etc.) existe en ambos idiomas.

S9 — Hero branches. El panel "branches" refleja los proyectos reales: count "3 catalogados" / "3 catalogued" y lista de ramas (`case-{slug}`) enlazadas a `#proyectos`, en lugar de "0 catalogados / Catálogo pendiente". Conserva el estado vacío condicional por si `items.length === 0`.

S10 — Docs. Actualizar `docs/architecture.md` (formas de datos: experience items, stack levels, project status), `docs/styles.md` (clases nuevas) y `docs/testing.md`. CV en `public/`.

S11 — Verificación. `npm run lint` + `npm run build` + `npx vitest run` en verde. La suite JSX requiere `@testing-library/dom` (peer dependency ausente); se instala con permiso explícito del usuario.

## Tasks

- T1 · S1,S2,S9 · inline · hero/diff/branches en content.js + App.jsx (contador dinámico, lista branches). commit: 191c633
- T2 · S3 · inline · projects items + badge status en ProjectCase + CSS. commit: 191c633
- T3 · S4 · inline · experience lista (App.jsx + helper Sections.jsx + content + CSS). commit: 191c633
- T4 · S5 · inline · stack niveles (App.jsx + content + CSS). commit: 191c633
- T5 · S6 · inline · about steps en content.js. commit: 191c633
- T6 · S7 · inline · contact links + copiar CV a public/. commit: 191c633
- T7 · S8,S10,S11 · inline · paridad + docs + verificación final. commit: docs (commit final de la rama)

## Log

L1 — Petición original (verbatim): "dime lo que necesitas saber para hacer un primer llenado de información del portfolio en cada apartado". Fuente de contenido: `INSTRUCCIONES_PORTFOLIO.docx` (leído vía extracción ZIP/XML). Decisiones del usuario: H1 = Opción B "De la arquitectura web al soporte en hierro."; Proyecto 1 enlaza el repo público `TFG`.
L2 — Mapa de componentes verificado: `App.jsx` renderiza las secciones inline; `SectionHead/PendingPanel/ProjectCase` en `Sections.jsx`. Suite base: `content.test.js` 5 tests verdes; suites JSX bloqueadas por `@testing-library/dom` ausente (peer de `@testing-library/react`). `contact.test.jsx` es condicional → no rompe al rellenar enlaces. CV existe (77 KB). `PC-Factory` privado; `TFG` público descrito como "CPU Scheduler App" (el usuario decidió enlazarlo igualmente).
L3 — Usuario autoriza instalar `@testing-library/dom`. Tests pendientes corregidos: `.click()` nativo → `fireEvent.click` (React 19 necesita `act`); suite base 18 verdes. Commit de tests + dep.
L4 — Implementación inline (sin writer trigger: una feature cohesiva, superficies compartidas content.js/App.jsx). content.js reescrito ES/EN con paridad de claves; `ExperienceCase` nuevo en Sections.jsx; badge `status` en ProjectCase; stack con `data-level`; contador diff dinámico; branches lista. Colisión de clase `.stack__note` (sección) resuelta renombrando la nota por ítem a `.stack__evidence`. CV copiado a public/ y verificado en dist/.
L5 — Verificación observada: `npm run lint` limpio · `npm run build` OK (CV en dist/) · `npx vitest run` 23 tests verdes (5 ficheros). Nuevo `sections.test.jsx` fija proyectos/experiencia/stack; el status aparece en branches y en la tarjeta → `getAllByText`. Risk: none (contenido/render interno, tests fijan el comportamiento; sin ítem de alto riesgo).
L6 — Commits de unidad: `577fb1b` (tests+dep), `191c633` (contenido+render+tests+CV), commit final (docs+feature doc). Assess nativo (RDD on por defecto): primer intento `unassessable` por untracked `INSTRUCCIONES_PORTFOLIO.*`; con `--untracked-scope=exclude` → risk `medium` (configuration_change en package-lock.json), `review_due: false` (`under_budget`), 16 paths / 988 líneas. Sin review nativa iniciada; boundary pendiente en el slice. Push/PR pendiente de decisión del usuario.