
#set document(title: "Javier Fernández Bellot - CV", author: "Javier Fernández Bellot")
#set page(
  paper: "a4",
  margin: (x: 1.35cm, y: 1.15cm),
)

// Brand colors
#let primary = rgb("#0f766e")
#let text-muted = rgb("#64748b")
#let text-body = rgb("#334155")
#let text-dark = rgb("#0f172a")

#set text(
  font: ("Inter", "Outfit"),
  size: 8.6pt,
  fill: text-dark,
  lang: "es",
)
#set par(leading: 0.48em, spacing: 0.55em)

// Heading formatting
#show heading.where(level: 1): it => block(
  above: 0.95em,
  below: 0.5em,
  breakable: false,
)[
  #set text(weight: 700, fill: primary, size: 10pt, font: "Outfit", tracking: 0.4pt)
  #upper(it.body)
  #v(-0.55em)
  #line(length: 100%, stroke: 0.75pt + rgb("#cbd5e1"))
]

// ── Header (Name & Contact) ──────────────────────────────────────────────────
#grid(
  columns: (1fr, auto),
  gutter: 12pt,
  align(left + bottom)[
    #text(size: 19pt, weight: "bold", tracking: 0.2pt, font: "Outfit")[Javier Fernández Bellot] \
    #v(1pt)
    #text(fill: primary, weight: "semibold", size: 9.5pt)[Ingeniero Informático & ADE] #text(fill: text-muted, size: 9pt)[· Valencia, España]
  ],
  align(right + bottom)[
    #set text(size: 8.3pt, fill: text-body)
    #link("mailto:javierfernandezbellot@gmail.com")[javierfernandezbellot\@gmail.com]  ·  #link("https://javierfernandezbellot.com")[javierfernandezbellot.com] \
    #link("https://github.com/yaxfer1")[github.com/yaxfer1]  ·  #link("https://www.linkedin.com/in/javier-fern%C3%A1ndez-bellot-455269291/")[linkedin.com/in/javier-fernandez-bellot]
  ]
)

#v(2pt)


= Perfil
#set text(size: 8.7pt, fill: text-body)
Soy ingeniero informático y graduado en ADE. Actualmente trabajo como desarrollador full-stack en el sector de las energías renovables, creando desde interfaces en sistemas embebidos Linux hasta aplicaciones web internas desde cero. Mi doble formación me da una perspectiva diferente: no solo busco el cómo construir un buen software, sino entender por qué merece la pena hacerlo.

Me apasionan los proyectos de impacto, la exploración espacial y la automatización. Integro la IA en mi día a día para trabajar más rápido, pero sigo profundizando activamente en fundamentos y arquitectura de software para resolver problemas que requieren criterio técnico real. Mi objetivo es rodearme de gente brillante para resolver problemas difíciles, y estoy totalmente abierto a trasladarme a cualquier lugar de Europa o Estados Unidos (ya he vivido y trabajado en Bélgica y Lituania) para unirme a un proyecto que importe.


= Experiencia Profesional



#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Desarrollador Full-Stack* — #text(weight: "medium")[Nextpower (antes Zigor)] #text(fill: text-muted, size: 8.3pt)[· Valencia, España]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[Abr 2025 - Presente]]
)
#v(-2pt)
#text(size: 8.6pt, fill: text-body)[Desarrollo de software para el sector de energías renovables: interfaces HMI para inversores solares de alta potencia sobre plataformas embebidas Linux (SoM), y aplicaciones web internas para la digitalización de procesos de la compañía. Trabajo con Python, Vue, Astro, Flask, SQL, Docker y protocolos industriales (Modbus, CAN, SCADA).]
#v(-2pt)
#list(tight: true, spacing: 2.5pt, indent: 4pt, body-indent: 4pt,
  [#text(size: 8.5pt, fill: text-body)[Diseñé y desarrollé desde cero una aplicación web interna (Astro + PostgreSQL + Vue) para gestión de inventario y planificación del laboratorio que mejoró significativamente la productividad del equipo]],
  [#text(size: 8.5pt, fill: text-body)[Desarrollé APIs REST con Flask cumpliendo especificaciones técnicas estrictas de clientes externos]],
  [#text(size: 8.5pt, fill: text-body)[Diseñé un pipeline automatizado de internacionalización (i18n) para gestionar traducciones de forma transparente]],
  [#text(size: 8.5pt, fill: text-body)[Gestioné el ciclo de vida completo: desde requisitos hasta despliegue con Docker en servidores y SoMs propios]]
)


#v(4pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Consultor Técnico de I+D* — #text(weight: "medium")[Leyton] #text(fill: text-muted, size: 8.3pt)[· Valencia, España]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[Dic 2024 - Feb 2025]]
)
#v(-2pt)
#text(size: 8.6pt, fill: text-body)[Asesoramiento a empresas para la obtención de financiación pública y privada en proyectos de I+D+i. Redacción completa de memorias técnicas para proyectos de innovación de diversos sectores.]




= Proyectos



#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Pomolevel* #text(fill: primary, size: 8.2pt)[#link("https://www.pomolevel.com")[(pomolevel.com)]] #text(size: 8pt, fill: text-muted)[— Astro, React, TypeScript, Tailwind CSS, Supabase, MCP, PWA]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2026]]
)
#v(-2pt)
#text(size: 8.5pt, fill: text-body)[Temporizador Pomodoro minimalista y gamificado desplegado en producción como PWA offline-first con sincronización en la nube (Supabase + Google OAuth) y gestión de tareas. Incluye un servidor MCP remoto con autenticación OAuth y seguridad RLS para que asistentes de IA (Claude, Cursor) puedan leer y organizar tareas de forma segura.]


#v(3.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Portfolio Web* #text(fill: primary, size: 8.2pt)[#link("https://github.com/yaxfer1/Portfolio")[(github.com/yaxfer1/Portfolio)]] #text(size: 8pt, fill: text-muted)[— Astro, TypeScript, Tailwind CSS, Typst]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2026]]
)
#v(-2pt)
#text(size: 8.5pt, fill: text-body)[Mi web personal y CV en vivo, construida con Astro y con exportación automática a PDF mediante Typst. Diseñada para poder actualizar mi CV rápidamente, con internacionalización (ES/EN), modo oscuro y un diseño minimalista que refleja mi estilo.]


#v(3.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*GPT News Editor* #text(size: 8pt, fill: text-muted)[— React, Python, SQL, LangChain, GPT / OpenAI]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2024]]
)
#v(-2pt)
#text(size: 8.5pt, fill: text-body)[Aplicación full-stack desarrollada como TFG: un editor de noticias potenciado por GPT con arquitectura RAG y agentes LangChain. El usuario puede generar, editar y refinar artículos con un flujo Human-in-the-Loop.]



= Formación



#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Doble Grado en Ingeniería Informática y Administración de Empresas* — Universitat Politècnica de València #text(fill: text-muted, size: 8.2pt)[· Valencia, España]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2018 - 2024]]
)
#v(-2pt)
#text(size: 8.4pt, fill: text-body)[TFG: Aplicación full-stack (React + Python + SQL) para generación y edición de noticias con GPT, integrando RAG y agentes LangChain. Incluía plan de empresa y desarrollo tecnológico.]



#v(2.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Erasmus — Ingeniería Informática* — Vilniaus Gedimino Technikos Universitetas #text(fill: text-muted, size: 8.2pt)[· Vilnius, Lituania]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2021 - 2022]]
)




#v(2.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Erasmus — Administración de Empresas* — Universiteit Gent (Ghent University) #text(fill: text-muted, size: 8.2pt)[· Gante, Bélgica]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2022]]
)





= Habilidades Técnicas
#set par(leading: 0.45em)
#text(size: 8.5pt)[*Lenguajes:* #text(fill: text-body)[Python · TypeScript / JavaScript · Java · SQL · HTML / CSS]] \
#text(size: 8.5pt)[*Frontend:* #text(fill: text-body)[Vue · React · Astro · Tailwind CSS]] \
#text(size: 8.5pt)[*Backend & Infraestructura:* #text(fill: text-body)[Flask · REST APIs · PostgreSQL · Supabase · SQLite · Docker · Linux · Git · CI/CD]] \
#text(size: 8.5pt)[*Protocolos & Embebidos:* #text(fill: text-body)[Modbus · CAN · SCADA · Embedded Linux (SoM)]] \
#text(size: 8.5pt)[*IA & Datos:* #text(fill: text-body)[MCP · LangChain · RAG · NLP · LLMs / Prompt Engineering]]




= Voluntariado


#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Dirigente y Monitor de Ocio y Tiempo Libre* — OJE — Organización Juvenil Española #text(fill: text-muted, size: 8.2pt)[· Valencia, España]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2018 - Presente]]
)
#v(-2pt)
#text(size: 8.4pt, fill: text-body)[Organización y liderazgo de campamentos, actividades al aire libre y talleres educativos para grupos de jóvenes.]







= Idiomas
#text(size: 8.5pt)[*Español:* #text(fill: text-body)[Nativo]   ·   *Inglés:* #text(fill: text-body)[C1 — Avanzado]   ·   *Valenciano / Catalán:* #text(fill: text-body)[Nativo]]


