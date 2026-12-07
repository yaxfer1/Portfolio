export const languages = {
    es: "Español",
    en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

// Only UI chrome strings — CV content lives in src/data/cv-data.ts
export const translations: Record<Lang, Record<string, string>> = {
    es: {
        "header.name": "Javier Fernández Bellot",
        "links.title": "Enlaces",
        "nav.title": "Índice",
        "experience.title": "Experiencia",
        "education.title": "Formación",
        "skills.title": "Habilidades",
        "certifications.title": "Certificaciones",
        "projects.title": "Proyectos",
        "volunteer.title": "Voluntariado",
        "achievements.title": "Logros",
        "publications.title": "Publicaciones",
        "references.title": "Referencias",
        "interests.title": "Conocimientos e Intereses",
        "languages.title": "Idiomas",
        "about.title": "Sobre Mí",
        "download.cv": "Descargar CV",
        "download.cv.full": "CV Completo",
        "download.cv.fullDesc": "Diseño visual con foto",
        "download.cv.compact": "CV 1 Página (ATS)",
        "download.cv.compactDesc": "Compacto, ideal internacional",
    },
    en: {
        "header.name": "Javier Fernández Bellot",
        "links.title": "Links",
        "nav.title": "Index",
        "experience.title": "Experience",
        "education.title": "Education",
        "skills.title": "Skills",
        "certifications.title": "Certifications",
        "projects.title": "Projects",
        "volunteer.title": "Volunteering",
        "achievements.title": "Achievements",
        "publications.title": "Publications",
        "references.title": "References",
        "interests.title": "Knowledge & Interests",
        "languages.title": "Languages",
        "about.title": "About Me",
        "download.cv": "Download CV",
        "download.cv.full": "Full CV",
        "download.cv.fullDesc": "Visual layout with photo",
        "download.cv.compact": "1-Page CV (ATS)",
        "download.cv.compactDesc": "Compact, international format",
    },
};
