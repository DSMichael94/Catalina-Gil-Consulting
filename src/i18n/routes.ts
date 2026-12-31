import type { Lang } from '../data/types';

export type PageKey = 'home' | 'contact' | 'privacy' | 'terms' | 'notFound';

/** Rutas localizadas de cada página. */
export const routes: Record<Exclude<PageKey, 'notFound'>, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  privacy: { es: '/legal/privacidad/', en: '/en/legal/privacy/' },
  terms: { es: '/legal/terminos/', en: '/en/legal/terms/' },
};

export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const getPath = (page: PageKey, lang: Lang): string => {
  if (page === 'notFound') {
    return lang === 'es' ? '/404/' : '/en/404/';
  }
  return routes[page][lang];
};

/** Ruta equivalente en el otro idioma (para el selector de idioma y hreflang). */
export const getAltPath = (page: PageKey, lang: Lang): string => {
  if (page === 'notFound') {
    return lang === 'es' ? '/en/' : '/';
  }
  return routes[page][otherLang(lang)];
};

/** Enlace a una sección de la home en el idioma indicado. */
export const homeHash = (lang: Lang, hash: string): string =>
  `${routes.home[lang]}#${hash}`;

/** Código BCP-47 para <html lang>, hreflang y JSON-LD. */
export const htmlLang = (lang: Lang): string => (lang === 'es' ? 'es-CO' : 'en');
