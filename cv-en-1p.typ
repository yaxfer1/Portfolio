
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
  lang: "en",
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
    #text(fill: primary, weight: "semibold", size: 9.5pt)[Computer Engineer & BBA] #text(fill: text-muted, size: 9pt)[· Valencia, Spain]
  ],
  align(right + bottom)[
    #set text(size: 8.3pt, fill: text-body)
    #link("mailto:javierfernandezbellot@gmail.com")[javierfernandezbellot\@gmail.com]  ·  #link("https://javierfernandezbellot.com")[javierfernandezbellot.com] \
    #link("https://github.com/yaxfer1")[github.com/yaxfer1]  ·  #link("https://www.linkedin.com/in/javier-fern%C3%A1ndez-bellot-455269291/")[linkedin.com/in/javier-fernandez-bellot]
  ]
)

#v(2pt)


= Summary
#set text(size: 8.7pt, fill: text-body)
I am a Computer Engineer and Business Administration graduate. I currently work as a full-stack developer in the renewable energy sector, building everything from interfaces on embedded Linux systems to internal web applications from scratch. My dual background gives me a different perspective: I don't just focus on how to build software, but on understanding why it's worth building in the first place.

I'm passionate about high-impact projects, space exploration, and automation. I integrate AI daily to work and ship faster, while actively deepening my software engineering and architecture fundamentals to solve problems that require real technical judgment. My goal is to surround myself with brilliant people to solve hard problems, and I am completely open to relocating anywhere in Europe or the US (having already lived in Belgium and Lithuania) to join a project that matters.


= Work Experience



#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Full-Stack Developer* — #text(weight: "medium")[Nextpower (formerly Zigor)] #text(fill: text-muted, size: 8.3pt)[· Valencia, Spain]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[Apr 2025 - Present]]
)
#v(-2pt)
#text(size: 8.6pt, fill: text-body)[Software development for the renewable energy sector: HMI interfaces for high-power solar inverters on embedded Linux platforms (SoM), and internal web applications for company process digitalization. I work with Python, Vue, Astro, Flask, SQL, Docker, and industrial protocols (Modbus, CAN, SCADA).]
#v(-2pt)
#list(tight: true, spacing: 2.5pt, indent: 4pt, body-indent: 4pt,
  [#text(size: 8.5pt, fill: text-body)[Designed and built from scratch an internal web app (Astro + PostgreSQL + Vue) for inventory management and lab scheduling that significantly improved team productivity]],
  [#text(size: 8.5pt, fill: text-body)[Built REST APIs with Flask meeting strict technical specifications from external clients]],
  [#text(size: 8.5pt, fill: text-body)[Designed an automated internationalization (i18n) pipeline to manage translations seamlessly]],
  [#text(size: 8.5pt, fill: text-body)[Managed the full lifecycle: from requirements to deployment with Docker on self-hosted servers and SoMs]]
)


#v(4pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*R&D Technical Consultant* — #text(weight: "medium")[Leyton] #text(fill: text-muted, size: 8.3pt)[· Valencia, Spain]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[Dec 2024 - Feb 2025]]
)
#v(-2pt)
#text(size: 8.6pt, fill: text-body)[Advised companies on obtaining public and private funding for R&D and innovation projects. Authored technical documentation for innovation projects across multiple industries.]




= Projects



#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Pomolevel* #text(fill: primary, size: 8.2pt)[#link("https://www.pomolevel.com")[(pomolevel.com)]] #text(size: 8pt, fill: text-muted)[— Astro, React, TypeScript, Tailwind CSS, Supabase, MCP, PWA]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2026]]
)
#v(-2pt)
#text(size: 8.5pt, fill: text-body)[Minimalist, gamified Pomodoro timer deployed in production as an offline-first PWA with cloud sync (Supabase + Google OAuth) and task management. Includes a remote OAuth-authenticated MCP server with PostgreSQL RLS so AI assistants (Claude, Cursor) can securely read and organize tasks.]


#v(3.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Portfolio Web* #text(fill: primary, size: 8.2pt)[#link("https://github.com/yaxfer1/Portfolio")[(github.com/yaxfer1/Portfolio)]] #text(size: 8pt, fill: text-muted)[— Astro, TypeScript, Tailwind CSS, Typst]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2026]]
)
#v(-2pt)
#text(size: 8.5pt, fill: text-body)[My personal website and live CV, built with Astro with automatic PDF export via Typst. Designed so I can update my CV quickly, with internationalization (ES/EN), dark mode, and a minimalist design that reflects my style.]


#v(3.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*GPT News Editor* #text(size: 8pt, fill: text-muted)[— React, Python, SQL, LangChain, GPT / OpenAI]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2024]]
)
#v(-2pt)
#text(size: 8.5pt, fill: text-body)[Full-stack application built as my Bachelor's Thesis: a GPT-powered news editor with RAG architecture and LangChain agents. Users can generate, edit, and refine articles through a Human-in-the-Loop workflow.]



= Education



#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Double Bachelor's Degree in Computer Engineering and Business Administration* — Universitat Politècnica de València #text(fill: text-muted, size: 8.2pt)[· Valencia, Spain]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2018 - 2024]]
)
#v(-2pt)
#text(size: 8.4pt, fill: text-body)[Thesis: Full-stack application (React + Python + SQL) for news generation and editing with GPT, integrating RAG and LangChain agents. Included business plan and technological development.]



#v(2.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Erasmus — Computer Engineering* — Vilniaus Gedimino Technikos Universitetas #text(fill: text-muted, size: 8.2pt)[· Vilnius, Lithuania]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2021 - 2022]]
)




#v(2.5pt)

#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Erasmus — Business Administration* — Universiteit Gent (Ghent University) #text(fill: text-muted, size: 8.2pt)[· Ghent, Belgium]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2022]]
)





= Technical Skills
#set par(leading: 0.45em)
#text(size: 8.5pt)[*Languages:* #text(fill: text-body)[Python · TypeScript / JavaScript · Java · SQL · HTML / CSS]] \
#text(size: 8.5pt)[*Frontend:* #text(fill: text-body)[Vue · React · Astro · Tailwind CSS]] \
#text(size: 8.5pt)[*Backend & Infrastructure:* #text(fill: text-body)[Flask · REST APIs · PostgreSQL · Supabase · SQLite · Docker · Linux · Git · CI/CD]] \
#text(size: 8.5pt)[*Protocols & Embedded:* #text(fill: text-body)[Modbus · CAN · SCADA · Embedded Linux (SoM)]] \
#text(size: 8.5pt)[*AI & Data:* #text(fill: text-body)[MCP · LangChain · RAG · NLP · LLMs / Prompt Engineering]]




= Volunteering


#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [*Youth Leader and Leisure & Recreation Instructor* — OJE — Organización Juvenil Española #text(fill: text-muted, size: 8.2pt)[· Valencia, Spain]],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[2018 - Present]]
)
#v(-2pt)
#text(size: 8.4pt, fill: text-body)[Organizing and leading summer camps, outdoor activities, and educational workshops for youth groups.]







= Languages
#text(size: 8.5pt)[*Spanish:* #text(fill: text-body)[Native]   ·   *English:* #text(fill: text-body)[C1 — Advanced]   ·   *Valencian / Catalan:* #text(fill: text-body)[Native]]


