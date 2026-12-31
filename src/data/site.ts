import type { SocialIcon } from './types';

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIcon;
}

/**
 * Configuración del sitio (independiente del idioma).
 * ⚠️ Datos provisionales: reemplázalos por los datos reales de Catalina Gil
 * antes de publicar. También actualiza `site` en `astro.config.mjs` con el
 * dominio definitivo.
 */
export const siteConfig = {
  /** Dominio público (placeholder). */
  url: 'https://catalinagil.com',
  /** Correo de contacto (placeholder). */
  email: 'contacto@catalinagil.com',
  /**
   * Enlace de agenda (Google Calendar, Cal.com, Calendly…).
   * Si está vacío, se usa PUBLIC_CALENDAR_URL de las variables de entorno.
   */
  calendarUrl: '',
  /**
   * Foto profesional de Catalina Gil (optimizada desde Catalina.png, 960×1047).
   * Si se deja vacía, la sección "Sobre mí" muestra el monograma CG.
   */
  photo: '/images/catalina-gil.webp',
  /**
   * Redes sociales que aparecerán en la página de contacto. Ejemplo:
   * { label: 'LinkedIn', url: 'https://www.linkedin.com/in/…', icon: 'linkedin' }
   */
  socials: [] as SocialLink[],
};
