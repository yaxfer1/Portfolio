import { writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Import data
import {
  profile,
  texts,
  experiences,
  education,
  skills,
  certifications,
  projects,
  volunteer,
  achievements,
  publications,
  interests,
  languageSkills,
  references,
  type Bilingual,
} from '../src/data/cv-data.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const langs = ['es', 'en'] as const;
type Lang = typeof langs[number];

// ─── Shared Helpers ───────────────────────────────────────────────────────────

/** Escape characters that have special meaning in Typst markup */
const esc = (s: string) => s.replace(/([@#<>$])/g, '\\$1');

/** Resolve string or Bilingual value */
const t = (val: string | Bilingual, lang: Lang) =>
  typeof val === 'string' ? val : val[lang];

const h1 = (title: string) => `= ${title}`;
const h2 = (title: string) => `== ${title}`;

function formatLinkDisplay(url: string, label: string): string {
  if (url.startsWith('mailto:')) return url.replace('mailto:', '');
  if (url.includes('linkedin.com')) return 'linkedin.com/in/javier-fernandez-bellot';
  if (url.includes('github.com')) return url.replace(/^https?:\/\/(www\.)?/, '');
  return label;
}

function pdfLocationNoAge(lang: Lang): string {
  return profile.location[lang].split('•')[0].trim();
}

function formatLanguageLevel(l: typeof languageSkills[number], lang: Lang): string {
  const levelStr = l.level[lang];
  const suffix = l.code && !levelStr.includes(l.code) ? ` _(${l.code})_` : '';
  return esc(levelStr) + suffix;
}

// ═══════════════════════════════════════════════════════════════════════════════
// TEMPLATE 1: ORIGINAL DESIGN (Faithful to Javier's editorial Typst layout,
// with bugs fixed: no stray '\', full EN translations, no duplicate '(C1)')
// ═══════════════════════════════════════════════════════════════════════════════

function buildOriginalTypst(lang: Lang): string {
  const dateGrid = (left: string, right: string) => `
#grid(
  columns: (1fr, auto),
  [
    ${left}
  ],
  align(right)[
    #text(fill: text-muted, weight: "bold", size: 9pt)[${esc(right)}]
  ]
)`;

  const renderAbout = () => {
    if (!texts.length) return '';
    return `
${h1(lang === 'es' ? 'Sobre Mí' : 'About Me')}
${texts.map(item => `
#set text(size: 10pt, fill: rgb("#334155"))
${esc(item.text[lang])}
`).join('\n')}`;
  };

  const renderExperience = () => {
    if (!experiences.length) return '';
    return `
${h1(lang === 'es' ? 'Experiencia Profesional' : 'Work Experience')}
${experiences.map(exp => `
${dateGrid(`
    ${h2(esc(exp.role[lang]))}
    *${esc(t(exp.company, lang))}*${exp.location ? ` — #text(fill: text-muted, size: 9pt)[${esc(exp.location[lang])}]` : ''}
  `, exp.date[lang])}
#v(4pt)
#set text(size: 10pt, fill: rgb("#334155"))
${esc(exp.description[lang])}
${exp.highlights?.length
      ? `#list(
  ${exp.highlights.map(h => `[${esc(h[lang])}]`).join(',\n  ')}
)`
      : ''}
`).join('\n')}`;
  };

  const renderEducation = () => {
    if (!education.length) return '';
    return `
${h1(lang === 'es' ? 'Formación' : 'Education')}
${education.map(ed => `
${dateGrid(`
    ${h2(esc(ed.degree[lang]))}
    *${esc(ed.institution)}*${ed.location ? ` — #text(fill: text-muted, size: 9pt)[${esc(ed.location[lang])}]` : ''}
  `, ed.date[lang])}
${ed.description
      ? `#v(4pt)\n#set text(size: 10pt, fill: rgb("#334155"))\n${esc(ed.description[lang])}`
      : ''}
${ed.notes ? `\n#text(size: 9pt, fill: text-muted)[${esc(ed.notes[lang])}]` : ''}
`).join('\n')}`;
  };

  const renderSkills = () => {
    if (!skills.length) return '';
    return `
${h1(lang === 'es' ? 'Habilidades' : 'Skills')}
${skills.map(group => `
*${esc(group.category[lang])}:* ${esc(group.items.map(i => t(i, lang)).join(' • '))}
`).join('\n')}`;
  };

  const renderCertifications = () => {
    if (!certifications.length) return '';
    return `
${h1(lang === 'es' ? 'Certificaciones y Cursos' : 'Certifications & Courses')}
${certifications.map(cert => `
- *${esc(cert.name[lang])}* — ${esc(cert.issuer)}${cert.date ? ` (${esc(cert.date[lang])})` : ''}${cert.url ? `\\ #link("${cert.url}")[${lang === 'es' ? 'Credencial' : 'Credential'}]` : ''}
`).join('\n')}`;
  };

  const renderProjects = () => {
    if (!projects.length) return '';
    return `
${h1(lang === 'es' ? 'Proyectos Personales' : 'Personal Projects')}
${projects.map(p => `
${dateGrid(`
    ${h2(esc(p.name))}${p.url ? ` #text(fill: primary)[#link("${p.url}")[↗]]` : ''}
    ${p.tech?.length ? `#text(size: 9pt, fill: text-muted)[${esc(p.tech.join(' · '))}]` : ''}
  `, p.date ? p.date[lang] : '')}
#v(4pt)
#set text(size: 10pt, fill: rgb("#334155"))
${esc(p.description[lang])}
`).join('\n')}`;
  };

  const renderVolunteer = () => {
    if (!volunteer.length) return '';
    return `
${h1(lang === 'es' ? 'Voluntariado y Actividades' : 'Volunteering & Activities')}
${volunteer.map(v => `
${dateGrid(`
    ${h2(esc(v.role[lang]))}
    *${esc(v.organization)}*${v.location ? ` — #text(fill: text-muted, size: 9pt)[${esc(v.location[lang])}]` : ''}
  `, v.date[lang])}
${v.description ? `#v(4pt)\n#set text(size: 10pt, fill: rgb("#334155"))\n${esc(v.description[lang])}` : ''}
`).join('\n')}`;
  };

  const renderAchievements = () => {
    if (!achievements.length) return '';
    return `
${h1(lang === 'es' ? 'Logros y Premios' : 'Achievements & Awards')}
${achievements.map(a => `
- *${esc(a.title[lang])}*${a.issuer ? ` — ${esc(a.issuer)}` : ''}${a.date ? ` (${esc(a.date[lang])})` : ''}
${a.description ? `  #text(size: 9pt, fill: text-muted)[${esc(a.description[lang])}]` : ''}
`).join('\n')}`;
  };

  const renderPublications = () => {
    if (!publications.length) return '';
    return `
${h1(lang === 'es' ? 'Publicaciones' : 'Publications')}
${publications.map(pub => `
- *${esc(pub.title[lang])}*${pub.publisher ? ` — ${esc(pub.publisher)}` : ''}${pub.date ? ` (${esc(pub.date[lang])})` : ''}${pub.url ? `\\ #link("${pub.url}")[${lang === 'es' ? 'Ver publicación' : 'View publication'}]` : ''}
${pub.description ? `  #text(size: 9pt, fill: text-muted)[${esc(pub.description[lang])}]` : ''}
`).join('\n')}`;
  };

  const renderInterests = () => {
    if (!interests.length) return '';
    return `
${h1(lang === 'es' ? 'Conocimientos e Intereses' : 'Knowledge & Interests')}
#set text(size: 10pt)
${esc(interests.map(i => i.name[lang]).join(' • '))}`;
  };

  const renderLanguages = () => {
    if (!languageSkills.length) return '';
    return `
${h1(lang === 'es' ? 'Idiomas' : 'Languages')}
#grid(
  columns: (${languageSkills.map(() => '1fr').join(', ')}),
  ${languageSkills.map(l => `[ *${esc(l.name[lang])}*: ${formatLanguageLevel(l, lang)} ]`).join(',\n  ')}
)`;
  };

  const renderReferences = () => {
    if (!references.length) return '';
    return `
${h1(lang === 'es' ? 'Referencias' : 'References')}
${references.map(ref => `
#grid(
  columns: (1fr, 1fr),
  [
    *${esc(ref.name)}* \\
    #text(fill: text-muted, size: 9pt)[${esc(ref.role[lang])} — ${esc(ref.company)}]
    ${ref.contact ? `\\ #link("mailto:${ref.contact}")[${esc(ref.contact)}]` : ''}
  ],
  [
    ${ref.quote ? `#text(size: 9pt, style: "italic")[«${esc(ref.quote[lang])}»]` : ''}
  ]
)
`).join('\n')}`;
  };

  return `
#set document(title: "${esc(profile.fullName)} - CV", author: "${esc(profile.fullName)}")
#set page(
  paper: "a4",
  margin: (x: 2cm, y: 2cm),
)
#set text(
  font: ("Outfit", "Inter"),
  size: 10pt,
  lang: "${lang}",
)

// Brand colors
#let primary = rgb("#2563eb")
#let text-muted = rgb("#64748b")
#let text-dark = rgb("#0f172a")

#show text: set text(fill: text-dark)

// Heading formatting
#show heading.where(level: 1): it => block(
  above: 1.5em,
  below: 1em,
)[
  #set text(weight: 700, fill: primary, size: 14pt, font: "Outfit")
  #upper(it.body)
  #v(-0.5em)
  #line(length: 100%, stroke: 1pt + rgb("#e2e8f0"))
]

#show heading.where(level: 2): it => block(
  above: 1.2em,
  below: 0.6em,
  text(weight: 700, size: 12pt, font: "Outfit")[#it.body]
)

// ── Header (Name & Contact) ──────────────────────────────────────────────────
#let photo-path = "src/assets/photo.webp"

#grid(
  columns: (1fr, auto, auto),
  gutter: 12pt,
  align(left)[
    #text(size: 26pt, weight: "bold", tracking: 0.5pt, font: "Outfit")[${esc(profile.shortName)}] \\
    #v(3pt)
    #text(fill: text-muted, size: 11pt)[${esc(profile.location[lang])}]
  ],
  align(right + horizon)[
    ${profile.links.map(l => `#link("${l.url}")[${esc(l.label)}]`).join(' \\\n    ')}
  ],
  align(right + horizon)[
    #box(
      clip: true,
      width: 60pt,
      height: 60pt,
      radius: 50%,
      image(photo-path, width: 60pt, height: 60pt, fit: "cover")
    )
  ]
)

#v(10pt)

${renderAbout()}
${renderExperience()}
${renderEducation()}
${renderSkills()}
${renderCertifications()}
${renderProjects()}
${renderVolunteer()}
${renderAchievements()}
${renderPublications()}
${renderInterests()}
${renderLanguages()}
${renderReferences()}
`;
}

// ═══════════════════════════════════════════════════════════════════════════════
// TEMPLATE 2: 1-PAGE COMPACT / ATS (International, no photo, no age)
// ═══════════════════════════════════════════════════════════════════════════════

function buildCompactTypst(lang: Lang): string {
  const rowGrid = (left: string, right: string) => `
#grid(
  columns: (1fr, auto),
  gutter: 8pt,
  [${left}],
  align(right)[#text(fill: text-muted, weight: "semibold", size: 8.5pt)[${esc(right)}]]
)`;

  const emailLink = profile.links.find(l => l.icon === 'email');
  const linkedinLink = profile.links.find(l => l.icon === 'linkedin');
  const githubLink = profile.links.find(l => l.icon === 'github');

  const contactLine1 = [
    emailLink ? `#link("${emailLink.url}")[${esc(formatLinkDisplay(emailLink.url, emailLink.label))}]` : '',
    `#link("https://javierfernandezbellot.com")[javierfernandezbellot.com]`,
  ].filter(Boolean).join('  ·  ');

  const contactLine2 = [
    githubLink ? `#link("${githubLink.url}")[${esc(formatLinkDisplay(githubLink.url, githubLink.label))}]` : '',
    linkedinLink ? `#link("${linkedinLink.url}")[${esc(formatLinkDisplay(linkedinLink.url, linkedinLink.label))}]` : '',
  ].filter(Boolean).join('  ·  ');

  const expItems = experiences.filter(e => e.inPdf !== false);
  const projItems = projects.filter(p => p.inPdf !== false);
  const eduItems = education.filter(e => e.inPdf !== false);
  const skillItems = skills.filter(s => s.inPdf !== false);
  const volItems = volunteer.filter(v => v.inPdf !== false);

  return `
#set document(title: "${esc(profile.fullName)} - CV", author: "${esc(profile.fullName)}")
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
  lang: "${lang}",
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
    #text(size: 19pt, weight: "bold", tracking: 0.2pt, font: "Outfit")[${esc(profile.shortName)}] \\
    #v(1pt)
    #text(fill: primary, weight: "semibold", size: 9.5pt)[${esc(profile.tagline ? profile.tagline[lang] : '')}] #text(fill: text-muted, size: 9pt)[· ${esc(pdfLocationNoAge(lang))}]
  ],
  align(right + bottom)[
    #set text(size: 8.3pt, fill: text-body)
    ${contactLine1} \\
    ${contactLine2}
  ]
)

#v(2pt)

${texts.length ? `
${h1(lang === 'es' ? 'Perfil' : 'Summary')}
#set text(size: 8.7pt, fill: text-body)
${texts.map(item => esc(item.text[lang])).join('\n\n')}` : ''}

${expItems.length ? `
${h1(lang === 'es' ? 'Experiencia Profesional' : 'Work Experience')}
${expItems.map((exp, idx) => `
${idx > 0 ? '#v(4pt)' : ''}
${rowGrid(
  `*${esc(exp.role[lang])}* — #text(weight: "medium")[${esc(t(exp.company, lang))}]${exp.location ? ` #text(fill: text-muted, size: 8.3pt)[· ${esc(exp.location[lang])}]` : ''}`,
  exp.date[lang]
)}
#v(-2pt)
#text(size: 8.6pt, fill: text-body)[${esc(exp.description[lang])}]
${exp.highlights?.length
  ? `#v(-2pt)\n#list(tight: true, spacing: 2.5pt, indent: 4pt, body-indent: 4pt,\n  ${exp.highlights.map(h => `[#text(size: 8.5pt, fill: text-body)[${esc(h[lang])}]]`).join(',\n  ')}\n)`
  : ''}
`).join('\n')}` : ''}

${projItems.length ? `
${h1(lang === 'es' ? 'Proyectos' : 'Projects')}
${projItems.map((p, idx) => {
  const displayUrl = p.url ? p.url.replace(/^https?:\/\/(www\.)?/, '') : '';
  return `
${idx > 0 ? '#v(3.5pt)' : ''}
${rowGrid(
  `*${esc(p.name)}*${p.url ? ` #text(fill: primary, size: 8.2pt)[#link("${p.url}")[(${esc(displayUrl)})]]` : ''}${p.tech?.length ? ` #text(size: 8pt, fill: text-muted)[— ${esc(p.tech.join(', '))}]` : ''}`,
  p.date ? p.date[lang] : ''
)}
#v(-2pt)
#text(size: 8.5pt, fill: text-body)[${esc(p.description[lang])}]
`;
}).join('\n')}` : ''}

${eduItems.length ? `
${h1(lang === 'es' ? 'Formación' : 'Education')}
${eduItems.map((ed, idx) => `
${idx > 0 ? '#v(2.5pt)' : ''}
${rowGrid(
  `*${esc(ed.degree[lang])}* — ${esc(ed.institution)}${ed.location ? ` #text(fill: text-muted, size: 8.2pt)[· ${esc(ed.location[lang])}]` : ''}`,
  ed.date[lang]
)}
${ed.description ? `#v(-2pt)\n#text(size: 8.4pt, fill: text-body)[${esc(ed.description[lang])}]` : ''}
${ed.notes ? `\n#text(size: 8.2pt, fill: text-muted)[${esc(ed.notes[lang])}]` : ''}
`).join('\n')}` : ''}

${skillItems.length ? `
${h1(lang === 'es' ? 'Habilidades Técnicas' : 'Technical Skills')}
#set par(leading: 0.45em)
${skillItems.map(group => `#text(size: 8.5pt)[*${esc(group.category[lang])}:* #text(fill: text-body)[${esc(group.items.map(i => t(i, lang)).join(' · '))}]]`).join(' \\\n')}` : ''}

${certifications.length ? `
${h1(lang === 'es' ? 'Certificaciones' : 'Certifications')}
${certifications.map(cert => `- *${esc(cert.name[lang])}* — ${esc(cert.issuer)}${cert.date ? ` (${esc(cert.date[lang])})` : ''}`).join('\n')}` : ''}

${volItems.length ? `
${h1(lang === 'es' ? 'Voluntariado' : 'Volunteering')}
${volItems.map(v => `
${rowGrid(
  `*${esc(v.role[lang])}* — ${esc(v.organization)}${v.location ? ` #text(fill: text-muted, size: 8.2pt)[· ${esc(v.location[lang])}]` : ''}`,
  v.date[lang]
)}
${(v.pdfSummary || v.description) ? `#v(-2pt)\n#text(size: 8.4pt, fill: text-body)[${esc((v.pdfSummary || v.description)![lang])}]` : ''}
`).join('\n')}` : ''}

${achievements.length ? `
${h1(lang === 'es' ? 'Logros y Premios' : 'Achievements & Awards')}
${achievements.map(a => `- *${esc(a.title[lang])}*${a.issuer ? ` — ${esc(a.issuer)}` : ''}${a.date ? ` (${esc(a.date[lang])})` : ''}`).join('\n')}` : ''}

${publications.length ? `
${h1(lang === 'es' ? 'Publicaciones' : 'Publications')}
${publications.map(pub => `- *${esc(pub.title[lang])}*${pub.publisher ? ` — ${esc(pub.publisher)}` : ''}${pub.date ? ` (${esc(pub.date[lang])})` : ''}`).join('\n')}` : ''}

${languageSkills.length ? `
${h1(lang === 'es' ? 'Idiomas' : 'Languages')}
#text(size: 8.5pt)[${languageSkills.map(l => `*${esc(l.name[lang])}:* #text(fill: text-body)[${formatLanguageLevel(l, lang)}]`).join('   ·   ')}]` : ''}

${references.length ? `
${h1(lang === 'es' ? 'Referencias' : 'References')}
${references.map(ref => `- *${esc(ref.name)}* — ${esc(ref.role[lang])}, ${esc(ref.company)}`).join('\n')}` : ''}
`;
}

// ─── Compile both variants for ES and EN ──────────────────────────────────────

const typstBin = process.env.TYPST_BIN || 'typst';
const fontsPath = join(__dirname, '..', 'src', 'assets', 'fonts');

const variants = [
  { suffix: '', build: buildOriginalTypst, label: 'Original design' },
  { suffix: '-1p', build: buildCompactTypst, label: '1-page ATS' },
] as const;

for (const lang of langs) {
  for (const variant of variants) {
    const baseName = `cv-${lang}${variant.suffix}`;
    const outputPath = join(__dirname, '..', `${baseName}.typ`);
    const pdfOutputPath = join(__dirname, '..', 'public', `${baseName}.pdf`);

    writeFileSync(outputPath, variant.build(lang));
    console.log(`Typst source written to ${outputPath} (${variant.label})`);

    try {
      execSync(`"${typstBin}" compile --font-path "${fontsPath}" "${outputPath}" "${pdfOutputPath}"`, { stdio: 'inherit' });
      console.log(`PDF successfully generated: ${pdfOutputPath}`);
    } catch {
      console.error(`Error compiling Typst file: ${outputPath}`);
      process.exitCode = 1;
    }
  }
}
