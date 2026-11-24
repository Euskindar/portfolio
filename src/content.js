// Contenido bilingüe. ES y EN comparten claves exactas: si añades una, añádela en los dos.
// Nada inventado: lo que falta se marca con `pending: true` y se muestra como pendiente.

const github = 'https://github.com/Euskindar'
const email = 'julenjph@hotmail.com'
const linkedin = 'https://www.linkedin.com/in/julen-perez-hernandez'
// El CV vive en public/; BASE_URL respeta el base path del despliegue (p. ej. GitHub Pages).
const cv = `${import.meta.env.BASE_URL}Julen_Perez_Hernandez_CV.pdf`

export const content = {
  es: {
    langLabel: 'ES',
    otherLangLabel: 'EN',
    langToggleLabel: (en) => (en ? 'Cambiar a español' : 'Cambiar a inglés'),
    themeToggleLabel: (dark) => (dark ? 'Pasar a modo claro' : 'Pasar a modo oscuro'),
    repo: { owner: 'JULEN PEREZ HERNANDEZ', name: 'portfolio', branch: 'main', file: 'README.md' },
    commitsLabel: (n) => `${n} commits`,
    railTitle: 'Grafo de commits',
    railHint: 'Cada sección es un commit',
    rail: [
      { label: 'Perfil', sub: 'Software + hardware' },
      { label: 'Proyectos', sub: '3 casos catalogados' },
      { label: 'Experiencia', sub: 'Trayectoria' },
      { label: 'Stack', sub: 'Frontend / backend / redes / HW' },
      { label: 'Cómo trabajo', sub: 'Método de trabajo' },
      { label: 'Contacto', sub: 'Email / GitHub / CV' },
    ],
    hero: {
      path: 'perfil',
      title: ['De la arquitectura web', 'al soporte en hierro.'],
      lede: 'Soy Julen Pérez, Ingeniero Informático por la UCO. Me muevo entre el desarrollo de software (web y Android nativo) y el soporte técnico de hardware. Me gusta entender el sistema completo: desde la consulta SQL o la interfaz en Kotlin hasta la placa base y la BIOS. Orientado a entregar soluciones que se puedan medir y mantener.',
      primary: 'Abrir merge request',
      primaryHint: 'Contacto directo',
      secondary: 'Ver el trabajo',
      tertiary: 'Descargar CV',
      cvUnavailable: 'pendiente',
    },
    diff: {
      title: 'Último commit',
      added: [
        'mobile: app Android nativa desde cero (Kotlin/Compose) · Matrícula de Honor',
        'fullstack: cartera de contratación en Hospital Reina Sofía (+500 usuarios)',
        'hardware: montaje, optimización BIOS y diagnóstico en +15 equipos completos',
      ],
      removed: ['web/arquitectura: configurador de PCs en desarrollo (aún sin release tangible)'],
    },
    branches: {
      title: 'Ramas / proyectos',
      count: '3 catalogados',
      pending: 'Catálogo pendiente',
      pendingNote: 'Rol, stack y resultado reales. Sin rellenar con ejemplos inventados.',
      tags: ['campo', 'bilingüe'],
    },
    projects: {
      kicker: 'COMMIT 02 / RAMAS',
      title: 'Proyectos',
      intro: 'Tres casos reales, contados como diff: qué había, qué se decidió, qué se entregó.',
      empty: 'Todavía no hay casos catalogados',
      emptyNote:
        'Los proyectos existen, pero faltan nombre, rol, stack y resultado verificables. Hasta entonces esta rama queda vacía en lugar de rellenarse con ejemplos.',
      emptyAction: 'Ver código en GitHub',
      fields: { problem: 'Problema', role: 'Rol', stack: 'Stack', decision: 'Decisión', result: 'Resultado' },
      items: [
        {
          slug: 'tfg-android',
          name: 'App Android Nativa — TFG (UCO)',
          status: 'production · honor-grade',
          problem:
            'Necesidad de una app Android ligera y de alto rendimiento que cumpliera requisitos funcionales acordados con el equipo docente, evitando arquitecturas pesadas o difíciles de escalar.',
          role: 'Desarrollador Android integral: interfaz, arquitectura, lógica de negocio, toma de requisitos y entregas iterativas con el tutor.',
          stack: 'Kotlin, Jetpack Compose, Android SDK, Git / GitHub',
          decision:
            'Jetpack Compose para una UI declarativa moderna y arquitectura modular en Kotlin, priorizando bajo consumo, escalabilidad y mantenimiento a largo plazo.',
          result: 'Matrícula de Honor del tribunal de la Universidad de Córdoba (Enero – Septiembre 2023).',
          links: [{ href: `${github}/TFG`, label: 'Repositorio' }],
        },
        {
          slug: 'hrs-contratacion',
          name: 'Portal Web de Cartera de Contratación — H.U. Reina Sofía',
          status: 'deployed · internal',
          problem:
            'El sistema anterior de gestión y consulta de la cartera de contratación tenía carencias visuales y de usabilidad que dificultaban el uso diario y su mantenimiento.',
          role: 'Desarrollador Web Full-Stack en prácticas: requisitos con el cliente interno, rediseño de interfaz y desarrollo de frontend, backend y base de datos.',
          stack: 'HTML5, CSS3, Bootstrap, JavaScript, TypeScript, jQuery, Ajax, PHP, SQL',
          decision:
            'Separar la presentación (cargas asíncronas con Ajax) de la lógica de servidor en PHP y SQL, dejando una estructura limpia y documentada para escalar sin fricción.',
          result: 'Plataforma modernizada en entorno hospitalario real con soporte a más de 500 empleados (Mayo – Agosto 2022).',
          links: [],
        },
        {
          slug: 'pc-factory',
          name: 'Configurador y Soporte Técnico de PCs a Medida',
          status: 'active-dev · wip',
          problem:
            'Agilizar el presupuesto, la selección de piezas y la detección de incompatibilidades (sockets, memorias, factores de forma) al montar o diagnosticar equipos personalizados.',
          role: 'Creador y desarrollador Full-Stack desde cero: modelado de la base de datos de componentes, reglas de compatibilidad y herramienta de presupuesto y diagnóstico.',
          stack: 'HTML5, CSS3, JavaScript/TypeScript, base de datos relacional, arquitectura hardware',
          decision:
            'Modelar las restricciones físicas y eléctricas de los componentes en la lógica de filtrado y la base de datos, trasladando al software la experiencia de montar y optimizar más de 15 equipos.',
          result:
            'Prototipo funcional en desarrollo activo: catálogo de componentes, filtros dinámicos y motor de validación de compatibilidad. Código disponible bajo petición.',
          links: [],
        },
      ],
    },
    experience: {
      kicker: 'COMMIT 03 / TRAYECTORIA',
      title: 'Experiencia',
      empty: 'Trayectoria pendiente de volcar',
      emptyNote: 'Se poblará desde el CV: empresa, rol, fechas y una línea de evidencia por puesto.',
      items: [
        {
          company: 'Actividad independiente / autodidacta',
          role: 'Técnico de Hardware y Soporte Informático',
          dates: 'Continuada',
          evidence:
            'Ensamblaje, configuración, optimización de BIOS/UEFI y diagnóstico de incidencias en más de 15 equipos completos (escritorio y estaciones de trabajo) a medida.',
        },
        {
          company: 'Universidad de Córdoba',
          role: 'Desarrollador de Aplicaciones Móviles (TFG)',
          dates: 'Enero 2023 – Septiembre 2023',
          evidence:
            'App Android nativa ligera con Kotlin y Jetpack Compose desde cero; Matrícula de Honor por rendimiento y escalabilidad.',
        },
        {
          company: 'Hospital Universitario Reina Sofía',
          role: 'Desarrollador Web Full-Stack (Prácticas)',
          dates: 'Mayo 2022 – Agosto 2022',
          evidence:
            'Modernización de la plataforma de cartera de contratación (PHP, JS, TypeScript, SQL, Ajax) para más de 500 empleados.',
        },
      ],
    },
    stack: {
      kicker: 'COMMIT 04 / CAPACIDADES',
      title: 'Stack y capacidades',
      note: 'Cada tecnología se ancla a un caso real: producción (entregado), sólido (base de ingeniería), certificado o avanzado (práctica verificable).',
      levels: {
        production: 'Producción',
        solid: 'Sólido',
        foundations: 'Fundamentos',
        certified: 'Certificado',
        advanced: 'Avanzado',
      },
      groups: [
        {
          id: 'frontend_mobile',
          label: 'Frontend & Mobile',
          items: [
            { name: 'HTML5 & CSS3', level: 'production', note: 'Maquetación completa en portal H.U. Reina Sofía y proyectos personales' },
            { name: 'JavaScript & TypeScript', level: 'production', note: 'Lógica de cliente y tipado en aplicación hospitalaria' },
            { name: 'Bootstrap, jQuery & Ajax', level: 'production', note: 'Interfaz responsiva y carga asíncrona en producción' },
            { name: 'Kotlin & Jetpack Compose', level: 'production', note: 'App Android nativa completa; Matrícula de Honor en TFG' },
          ],
        },
        {
          id: 'backend_data',
          label: 'Backend & Bases de Datos',
          items: [
            { name: 'PHP', level: 'production', note: 'Lógica de servidor en plataforma de contratación H.U. Reina Sofía' },
            { name: 'SQL (SQL Server & MariaDB)', level: 'production', note: 'Esquemas, consultas y conexión a BD en entorno real' },
            { name: 'Java', level: 'solid', note: 'POO y backend durante el Grado en Ingeniería Informática' },
            { name: 'C & C++', level: 'solid', note: 'Programación de sistemas y algoritmos en la UCO' },
            { name: 'Apache', level: 'foundations', note: 'Despliegue y configuración de entornos web' },
          ],
        },
        {
          id: 'redes_vcs_calidad',
          label: 'Redes, VCS & Calidad',
          items: [
            { name: 'Git & GitHub', level: 'production', note: 'Control de versiones en desarrollo web, móvil y proyectos propios' },
            { name: 'Redes (IPv4, IPv6, Wireless)', level: 'certified', note: 'Cisco Networking Basics' },
            { name: 'Pruebas funcionales & Desarrollo Seguro', level: 'solid', note: 'Validación de requisitos con usuarios/tribunal y buenas prácticas de seguridad' },
          ],
        },
        {
          id: 'hardware_sistemas',
          label: 'Hardware & Soporte Técnico',
          items: [
            { name: 'Montaje e integración de PCs', level: 'advanced', note: 'Ensamblado desde cero y compatibilidad en +15 equipos' },
            { name: 'Diagnóstico y resolución de incidencias', level: 'advanced', note: 'Cuellos de botella, fallos de componentes y conflictos de sistema' },
            { name: 'Firmware / BIOS / UEFI & SO', level: 'advanced', note: 'Configuración, actualización y optimización en escritorio y workstations' },
          ],
        },
      ],
    },
    about: {
      kicker: 'COMMIT 05 / NOTAS',
      title: 'Cómo trabajo',
      steps: [
        { n: '01', label: 'Diagnosticar', text: 'Requisitos reales, síntoma y qué se puede verificar. Vale igual para una regresión en producción que para un equipo que no arranca.' },
        { n: '02', label: 'Construir', text: 'La solución más limpia y mantenible que resuelve el problema, con el rol y el stack explícitos.' },
        { n: '03', label: 'Verificar', text: 'Pruebas, build y comprobación en el equipo real. Sin «debería funcionar».' },
        { n: '04', label: 'Entregar', text: 'Documentación, traspaso claro y soporte para lo que venga después.' },
      ],
    },
    contact: {
      kicker: 'COMMIT 06 / RELEASE',
      title: 'Hablemos',
      lede: 'Abierto a entrevistas y ofertas de desarrollo de software, soporte técnico o roles mixtos. Respondo en español o inglés.',
      primary: 'Escribir un correo',
      copy: 'Copiar email',
      copied: 'Copiada',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      cv: 'Curriculum',
      cvPending: 'Pendiente',
      cvPendingNote: 'Falta subir el PDF',
      linkedinPending: 'Perfil por enlazar',
      backTop: 'Volver al inicio del historial',
      footerRepo: 'Portfolio',
      footerStack: 'Vite · React',
      footerBuilt: 'Hecho con',
    },
    pendingBadge: 'pendiente',
  },

  en: {
    langLabel: 'EN',
    otherLangLabel: 'ES',
    langToggleLabel: (en) => (en ? 'Switch to English' : 'Switch to Spanish'),
    themeToggleLabel: (dark) => (dark ? 'Switch to light mode' : 'Switch to dark mode'),
    repo: { owner: 'JULEN PEREZ HERNANDEZ', name: 'portfolio', branch: 'main', file: 'README.md' },
    commitsLabel: (n) => `${n} commits`,
    railTitle: 'Commit graph',
    railHint: 'Every section is a commit',
    rail: [
      { label: 'Profile', sub: 'Software + hardware' },
      { label: 'Projects', sub: '3 cases catalogued' },
      { label: 'Experience', sub: 'Track record' },
      { label: 'Stack', sub: 'Frontend / backend / networks / HW' },
      { label: 'How I work', sub: 'Working method' },
      { label: 'Contact', sub: 'Email / GitHub / CV' },
    ],
    hero: {
      path: 'profile',
      title: ['From web architecture', 'to bare-metal support.'],
      lede: 'I am Julen Pérez, a Computer Engineer from the University of Córdoba (UCO). I move between software development (web and native Android) and hands-on hardware support. I like understanding the whole system: from the SQL query or the Kotlin interface down to the motherboard and the BIOS. Focused on delivering solutions that can be measured and maintained.',
      primary: 'Open merge request',
      primaryHint: 'Direct contact',
      secondary: 'View the work',
      tertiary: 'Download CV',
      cvUnavailable: 'pending',
    },
    diff: {
      title: 'Latest commit',
      added: [
        'mobile: native Android app from scratch (Kotlin/Compose) · Highest Honors',
        'fullstack: procurement portfolio renewal at Reina Sofía Hospital (+500 users)',
        'hardware: assembly, BIOS tuning and diagnostics on 15+ complete builds',
      ],
      removed: ['web/architecture: PC configurator in development (no tangible release yet)'],
    },
    branches: {
      title: 'Branches / projects',
      count: '3 catalogued',
      pending: 'Catalogue pending',
      pendingNote: 'Real role, stack and outcome. Not padded with invented examples.',
      tags: ['field-tested', 'bilingual'],
    },
    projects: {
      kicker: 'COMMIT 02 / BRANCHES',
      title: 'Projects',
      intro: 'Three real cases, told as a diff: what was there, what was decided, what shipped.',
      empty: 'No cases catalogued yet',
      emptyNote:
        'The projects exist, but their name, role, stack and verifiable outcome are still missing. Until then this branch stays empty instead of being filled with examples.',
      emptyAction: 'Browse the code on GitHub',
      fields: { problem: 'Problem', role: 'Role', stack: 'Stack', decision: 'Decision', result: 'Result' },
      items: [
        {
          slug: 'tfg-android',
          name: 'Native Android App — Bachelor Thesis (UCO)',
          status: 'production · honor-grade',
          problem:
            'Need for a lightweight, high-performance Android app meeting functional requirements agreed with the teaching staff, avoiding heavy or hard-to-scale architectures.',
          role: 'End-to-end Android developer: interface, architecture, business logic, requirements gathering and iterative deliveries with the supervisor.',
          stack: 'Kotlin, Jetpack Compose, Android SDK, Git / GitHub',
          decision:
            'Jetpack Compose for a modern declarative UI plus a modular Kotlin architecture, prioritizing low resource usage, scalability and long-term maintainability.',
          result: 'Highest Honors (Matrícula de Honor) from the University of Córdoba panel (January – September 2023).',
          links: [{ href: `${github}/TFG`, label: 'Repository' }],
        },
        {
          slug: 'hrs-contratacion',
          name: 'Procurement Portfolio Web Portal — Reina Sofía University Hospital',
          status: 'deployed · internal',
          problem:
            'The previous procurement portfolio management and browsing system had visual and usability shortcomings that hindered daily use and maintenance.',
          role: 'Full-Stack Web Developer (internship): requirements with the internal client, interface redesign and development of frontend, backend and database.',
          stack: 'HTML5, CSS3, Bootstrap, JavaScript, TypeScript, jQuery, Ajax, PHP, SQL',
          decision:
            'Separate the presentation layer (asynchronous loads with Ajax) from the server logic in PHP and SQL, leaving a clean, documented structure ready to scale without friction.',
          result: 'Modernized platform in a real hospital environment supporting 500+ employees (May – August 2022).',
          links: [],
        },
        {
          slug: 'pc-factory',
          name: 'Custom PC Configurator & Technical Support',
          status: 'active-dev · wip',
          problem:
            'Streamline budgeting, part selection and incompatibility detection (sockets, memory, form factors) when building or diagnosing custom computers.',
          role: 'Creator and Full-Stack developer from scratch: component database modeling, compatibility rules and the budgeting/diagnostics tool.',
          stack: 'HTML5, CSS3, JavaScript/TypeScript, relational database, hardware architecture',
          decision:
            'Model the physical and electrical constraints of components directly in the filtering logic and database, turning hands-on experience building and tuning 15+ machines into software.',
          result:
            'Functional prototype in active development: component catalogue, dynamic filters and a compatibility validation engine. Code available on request.',
          links: [],
        },
      ],
    },
    experience: {
      kicker: 'COMMIT 03 / TRACK RECORD',
      title: 'Experience',
      empty: 'Track record pending',
      emptyNote: 'Will be filled from the CV: company, role, dates and one line of evidence per position.',
      items: [
        {
          company: 'Independent / self-taught',
          role: 'Hardware Technician & IT Support',
          dates: 'Ongoing',
          evidence:
            'Assembly, configuration, BIOS/UEFI tuning and incident diagnostics on 15+ complete custom machines (desktops and workstations).',
        },
        {
          company: 'University of Córdoba',
          role: 'Mobile Application Developer (Thesis)',
          dates: 'January 2023 – September 2023',
          evidence:
            'Lightweight native Android app with Kotlin and Jetpack Compose from scratch; Highest Honors for performance and scalability.',
        },
        {
          company: 'Reina Sofía University Hospital',
          role: 'Full-Stack Web Developer (Internship)',
          dates: 'May 2022 – August 2022',
          evidence:
            'Modernized the procurement portfolio platform (PHP, JS, TypeScript, SQL, Ajax) for 500+ employees.',
        },
      ],
    },
    stack: {
      kicker: 'COMMIT 04 / CAPABILITIES',
      title: 'Stack and capabilities',
      note: 'Every technology is anchored to a real case: production (shipped), solid (engineering base), certified or advanced (verifiable practice).',
      levels: {
        production: 'Production',
        solid: 'Solid',
        foundations: 'Foundations',
        certified: 'Certified',
        advanced: 'Advanced',
      },
      groups: [
        {
          id: 'frontend_mobile',
          label: 'Frontend & Mobile',
          items: [
            { name: 'HTML5 & CSS3', level: 'production', note: 'Full markup on the Reina Sofía Hospital portal and personal projects' },
            { name: 'JavaScript & TypeScript', level: 'production', note: 'Client logic and typing in the hospital application' },
            { name: 'Bootstrap, jQuery & Ajax', level: 'production', note: 'Responsive interface and asynchronous loading in production' },
            { name: 'Kotlin & Jetpack Compose', level: 'production', note: 'Complete native Android app; Highest Honors thesis' },
          ],
        },
        {
          id: 'backend_data',
          label: 'Backend & Databases',
          items: [
            { name: 'PHP', level: 'production', note: 'Server logic on the Reina Sofía Hospital procurement platform' },
            { name: 'SQL (SQL Server & MariaDB)', level: 'production', note: 'Schemas, queries and database connection in a real environment' },
            { name: 'Java', level: 'solid', note: 'OOP and backend during the Computer Engineering degree' },
            { name: 'C & C++', level: 'solid', note: 'Systems programming and algorithms at UCO' },
            { name: 'Apache', level: 'foundations', note: 'Deployment and configuration of web environments' },
          ],
        },
        {
          id: 'redes_vcs_calidad',
          label: 'Networks, VCS & Quality',
          items: [
            { name: 'Git & GitHub', level: 'production', note: 'Version control across web, mobile and personal projects' },
            { name: 'Networking (IPv4, IPv6, Wireless)', level: 'certified', note: 'Cisco Networking Basics' },
            { name: 'Functional Testing & Secure Development', level: 'solid', note: 'Requirements validation with users/panel and security best practices' },
          ],
        },
        {
          id: 'hardware_sistemas',
          label: 'Hardware & Technical Support',
          items: [
            { name: 'PC assembly & integration', level: 'advanced', note: 'Built from scratch with compatibility selection on 15+ machines' },
            { name: 'Diagnostics & troubleshooting', level: 'advanced', note: 'Bottlenecks, component failures and system conflicts' },
            { name: 'Firmware / BIOS / UEFI & OS', level: 'advanced', note: 'Configuration, updates and performance tuning on desktops and workstations' },
          ],
        },
      ],
    },
    about: {
      kicker: 'COMMIT 05 / NOTES',
      title: 'How I work',
      steps: [
        { n: '01', label: 'Diagnose', text: 'Real requirements, symptom and what can actually be verified. Works the same for a production regression and for a machine that will not boot.' },
        { n: '02', label: 'Build', text: 'The cleanest, most maintainable solution that solves the problem, with role and stack stated explicitly.' },
        { n: '03', label: 'Verify', text: 'Tests, build and a check on the real machine. No “it should work”.' },
        { n: '04', label: 'Hand off', text: 'Documentation, a clean handover and support for whatever comes next.' },
      ],
    },
    contact: {
      kicker: 'COMMIT 06 / RELEASE',
      title: "Let's talk",
      lede: 'Open to interviews and offers in software development, technical support or mixed roles. I reply in Spanish or English.',
      primary: 'Send an email',
      copy: 'Copy email',
      copied: 'Copied',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      cv: 'Curriculum (PDF)',
      cvPending: 'Pending',
      cvPendingNote: 'PDF not uploaded yet',
      linkedinPending: 'Profile not linked yet',
      backTop: 'Back to the top of the history',
      footerRepo: 'Portfolio',
      footerStack: 'Vite · React',
      footerBuilt: 'Built with',
    },
    pendingBadge: 'pending',
  },
}

// Enlaces y disponibilidad de evidencia. Independiente del idioma.
export const links = {
  github,
  email,
  linkedin,
  cv,
}

// Nodos del grafo: orden de lectura y ancla de cada sección.
export const sections = [
  { id: 'perfil', hash: 'a1f9c2e', type: 'feat', node: 'orange' },
  { id: 'proyectos', hash: 'b7d41aa', type: 'feat', node: 'blue' },
  { id: 'experiencia', hash: 'c2e8f10', type: 'fix', node: 'orange' },
  { id: 'stack', hash: 'd9a03b4', type: 'chore', node: 'blue' },
  { id: 'sobre-mi', hash: 'e4c76d1', type: 'docs', node: 'gray' },
  { id: 'contacto', hash: 'f0b12c8', type: 'release', node: 'orange' },
]