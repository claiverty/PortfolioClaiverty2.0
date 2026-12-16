import { copy, projects } from '../content';

export const segments = window.location.pathname.split('/').filter(Boolean);
export const lang = segments[0] === 'en' ? 'en' : 'pt';
export const t = copy[lang];
export const slug = segments[lang === 'en' ? 2 : 1];
export const project = projects.find((item) => item.id === slug);
export const home = lang === 'en' ? '/en' : '/';
export const route = (id: string, language = lang) => language === 'en' ? `/en/projects/${id}` : `/projetos/${id}`;
export const otherLang = lang === 'en' ? 'pt' : 'en';
export const otherUrl = project ? route(project.id, otherLang) : otherLang === 'en' ? '/en' : '/';
