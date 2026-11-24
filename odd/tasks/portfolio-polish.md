# Feature: portfolio-polish

Pulido de UX/UI del portfolio a partir de la revisión visual del usuario (12 puntos), sin romper lo ya verificado en `develop` (2f0617b).
Branch: `feature/portfolio-polish` (base `develop`). Delivery: `ask-on-risk`. Runner: `npx vitest run` · `npm run lint` · `npm run build`.
Modelos: units con `llamacpp/*` (locales) donde la tarea lo permite; unit de carrousel con el modelo por defecto del runtime.

## Specs

S1 — Header responsive. Verbatim: "en el header, en formato de telefono no se adapta bien al tamaño del contenido y queda más aplastado de lo que debería."

S2 — Iconos de píldoras de idioma y tema. Verbatim: "los iconos de las pildoras de idioma y tema no se visualizan muy bien, en el tema claro se difuminan y en el tema oscuro quedan muy tenues."

S3 — Botón "Abrir merge request" y su subtítulo. Verbatim: "el boton de 'Abrir mergue request' no hace nada y su subtitulo de 'Contacto directo' estaría bien que quedase visualmente más claro que se refiere a dicho botón."

S4 — Animación de salto a sección. Verbatim: "Al pulsar en 'Ver el trabajo', salta directamente al apartado, sin animación ninguna y queda muy abrupto." (aplica a todos los enlaces de salto a sección, ver S10).

S5 — Loading en "Descargar CV". Verbatim: "agregar alguna animacion de icono de 'loading...' al botón para indicar que se está descargando."

S6 — Delimitación de commits en las tablas de commits. Verbatim: "me gustaría que el color de fondo de los textos quede más delimitado para que no quede como un fondo unificado y delimine más cada commit, o eso o agregar una línea ligeramente transparente que limite cada commit, algo del estilo, lo que mejor consideres coherente al diseño general."

S7 — Carrusel de proyectos. Verbatim: "quiero que cada proyecto sea una card que deslice lateralmente con animación fade in/out en formato de carrousel, que tenga una barra inferior de indicador de paginación al estilo de twitter."

S8 — Experiencia y Stack se quedan como están. Verbatim: "me parecen correctos. Se irían refinando según la estética global del resto de secciones. Por el momento se quedan así." (sin cambios; no tocar).

S9 — Título "Cómo trabajo" y pasos decorativos. Verbatim: "La sección 'Sobre mí' en el grafo de commits luego se llama 'Cómo trabajo' en pantalla, unifica los titulos para que sea coherente a 'Cómo trabajo'. Los números de cada paso '01, 02 ...' que sean más grandes, que le den dinamismo al listado para que visualmente rellene más, es decir, que formen parte de la 'decoración' además de su función de enumerar los pasos. Se me ocurre intercalar a izquierda y derecha cada paso, de forma que rellene algo más la pantalla. Aplica algún efecto de ese estilo, no tiene que ser exáctamente lo que yo te he dicho, sé creativo."

S10 — Ajustes de Contacto. Verbatim: "Agrega el icono de 'Copiar' en el botón de 'Copiar dirección' y cambialo a 'Copiar email'. Si los botones ya gestionan el email, quitalo de debajo, queda redundante. El 'CV en PDF' cambia a 'Curriculum' para que rellene algo más. Hay un texto de 'Perfil hibrido de software y hardware ...' que parece resiudal de las ediciones anteriores, elimina o modifica para que sea coherente al apartado en el que se encuentra, no lo mantengas si no aporta. El texto para volver a inicio está correcto, igual lo destacaría ligeramente de alguna forma para que se entienda bien su propósito y como ya he mencionado antes con otro de los botones, todas las redirecciones a secciones concretas deben ir con animación que desplace elegantemente la página hasta la sección pulsada."

S11 — Footer. Verbatim: "Añade un footer, que dé sensación de profesionalidad y tecnico, que no ocupe mucho en pantalla."

S12 — URL limpia. Verbatim: "El URL se modifica cuando se selecciona en el Grafo de commits alguna sección, haz que quede limpia y siempre se vea como una URL base, al igual que como se hizo con el proyecto de 'github.io'."

## Tasks

- T1 · S1,S2,S6 · delegated (llamacpp/qwen38-35b) · RepoBar.jsx + App.css: header responsive, iconos de píldoras, delimitación de commits. commit: 03b1053
- T2 · S7 · delegated (runtime default → falló por match de ediciones; relanzado con llamacpp/qwen38-35b) · carrusel de proyectos en App.jsx + App.css + tests + styles.md. commit: 03b1053
- T3 · S3,S4,S5,S12 · delegated (llamacpp/qwen38-35b) · hero (botón merge request → #contacto + hint apilado), scroll suave delegado, loading CV, URL base. commit: 03b1053
- T4 · S9,S10,S11 · delegated (llamacpp/qwen38-35b) · título "Cómo trabajo", pasos decorativos alternados, contacto, Footer.jsx. commit: 03b1053
- T5 · S8 · inline · verificado: cero diff en Experiencia/Stack. commit: n/a
- T6 · docs · inline · architecture.md/styles.md/testing.md + cierre. commit: f4575c7
- T7 · S7 (reopen) · delegated (llamacpp/qwen38-35b) · bug 4: carrusel invisible (`.case-wrapper` absolute en `.carousel` sin altura → colapso). commit: 9028299
- T8 · S9 (reopen) · delegated (llamacpp/qwen38-35b) · bug 5: contraste de números en claro + párrafo alineado a derecha (hoy columna palabra a palabra). commit: 9028299
- T9 · S13 · delegated (llamacpp/qwen38-35b) · bug 1: "profile/README.md" oculto tras el header global tras navegar y subir con rueda. commit: 9028299
- T10 · S14 · delegated (llamacpp/qwen38-35b) · bug 3: escala tipográfica para PC (referencia: 1440p al 125% de zoom). commit: 9028299
- T11 · S2 (reopen) · delegated (llamacpp/qwen38-35b) · bug 2: píldoras idioma/tema — copiar formato del proyecto euskindar.github.io. commit: 9028299
- T12 · S15 · delegated (llamacpp/qwen38-35b) · bug 6: tres bloques de enlaces de contacto en una fila en pantallas amplias. commit: 9028299
- T13 · docs + cierre · inline. commit: (docs)

## Log

L1 — Usuario (2026-11-23): "Te voy a pasar las consideraciones y detalles que he encontrado. Ten en cuenta de verificar bien los cambios sugeridos y que no rompan lo ya realizado. Envía subagentes adecuadamente a realizar las tareas que puedan solucionar eficientemente. Haz uso de los modelos locales para las tareas que puedan llevar a cabo. 1- en el header, en formato de telefono no se adapta bien al tamaño del contenido y queda más aplastado de lo que debería. 2- los iconos de las pildoras de idioma y tema no se visualizan muy bien, en el tema claro se difuminan y en el tema oscuro quedan muy tenues. 3- En la primera seccion, la de Perfil, el boton de 'Abrir mergue request' no hace nada y su subtitulo de 'Contacto directo' estaría bien que quedase visualmente más claro que se refiere a dicho botón. 4- Al pulsar en 'Ver el trabajo', salta directamente al apartado, sin animación ninguna y queda muy abrupto. 5- Al pulsar en 'Descargar CV', agregar alguna animación de icono de 'loading...' al botón para indicar que se está descargando. 6- Las tablas de los commits, me gustaría que el color de fondo de los textos quede más delimitado para que no quede como un fondo unificado y delimine más cada commit, o eso o agregar una línea ligeramente transparente que limite cada commit, algo del estilo, lo que mejor consideres coherente al diseño general. 7- En la sección de 'Proyectos', quiero que cada proyecto sea una card que deslice lateralmente con animación fade in/out en formato de carrousel, que tenga una barra inferior de indicador de paginación al estilo de twitter. 8- Los apartados de 'Experiencia' y ' Stack' me parecen correctos. Se irían refinando según la estética global del resto de secciones. Por el momento se quedan así. 9- La sección 'Sobre mí' en el grafo de commits luego se llama 'Cómo trabajo' en pantalla, unifica los titulos para que sea coherente a 'Cómo trabajo'. Los números de cada paso '01, 02 ...' que sean más grandes, que le den dinamismo al listado para que visualmente rellene más, es decir, que formen parte de la 'decoración' además de su función de enumerar los pasos. Se me ocurre intercalar a izquierda y derecha cada paso, de forma que rellene algo más la pantalla. Aplica algún efecto de ese estilo, no tiene que ser exáctamente lo que yo te he dicho, sé creativo. 10- En la sección final de 'Contacto', está bien a diferencia de la anterior, que difieran los títulos. Agrega el icono de 'Copiar' en el botón de 'Copiar dirección' y cambialo a 'Copiar email'. Si los botones ya gestionan el email, quitalo de debajo, queda redundante. El 'CV en PDF' cambia a 'Curriculum' para que rellene algo más. Hay un texto de 'Perfil hibrido de software y hardware ...' que parece resiudal de las ediciones anteriores, elimina o modifica para que sea coherente al apartado en el que se encuentra, no lo mantengas si no aporta. El texto para volver a inicio está correcto, igual lo destacaría ligeramente de alguna forma para que se entienda bien su propósito y como ya he mencionado antes con otro de los botones, todas las redirecciones a secciones concretas deben ir con animación que desplace elegantemente la página hasta la sección pulsada. 11- Añade un footer, que dé sensación de profesionalidad y tecnico, que no ocupe mucho en pantalla. 12- El URL se modifica cuando se selecciona en el Grafo de commits alguna sección, haz que quede limpia y siempre se vea como una URL base, al igual que como se hizo con el proyecto de 'github.io'."

L2 — Ruta: delegación por unidad (petición explícita del usuario de usar subagentes y modelos locales). T1/T3/T4 con `llamacpp/qwen38-35b`; T2 con el modelo por defecto del runtime falló dos veces (edición por guess de `oldString`, sin skills) y se relanzó con el modelo local + disciplina read-then-edit → verde. Sin conflictos: unidades secuenciales por compartir `App.jsx`/`App.css`.
L3 — Decisiones: el botón "Abrir merge request" era `mailto:` (no hacía nada sin
S13 — (nuevo, bug 1) Verbatim: "Al navegar clickando en el grafo de commits, si luego subo usando la rueda del raton el mini header de 'profile/README.md' queda oculto tras el header global. Solo vuelve a ser visible si hago click en 'profile' dentro del grafo."
S14 — (nuevo, bug 3) Verbatim: "Haz los textos más grandes, al menos para tamaños de pantallas de PC habituales, lo veo todo muy reducido cuando hay margen de sobra en pantalla para ello. En PC con una pantalla de 1440p lo veo adecuado en un 125% de zoom de la página, por ejemplo. Ajusta teniendo eso en cuenta para que se adapte en resoluciones adecuadas."
S15 — (nuevo, bug 6) Verbatim: "En 'Contacto', los tres bloques con los enlaces a mis paginas ponlos en una misma fila para pantallas amplias, y agrupa en columna en funcion al espacio en pantalla."

L7 — Usuario (2026-11-24): "Bugs o errores que me he encontrado: 1- Al navegar clickando en el grafo de commits, si luego su
L9 — Verificación de la ronda de bugs (padre, spot-check tras cada unidad): `npm run lint` limpio · `npx vitest run` 26 tests verdes · `npm run build` OK tras U1-U4. Unidad U2 completada por el padre: subió también `--text-xs/sm/base` en el media ≥1700px (el worker solo había tocado lede/h2/h1). Nota: en `docs/styles.md` quedaba obsoleto "nunca glifos Unicode" → actualizado. Commits: `9028299` (código de bugs) + commit de docs. Pendiente: verificación visual del usuario y push.
