# AGENT.md — Guía del proyecto web de Catalina Gil

Manual para agentes de IA y desarrolladores que mantengan o amplíen este sitio. El objetivo es preservar la coherencia técnica, editorial y visual sin añadir complejidad innecesaria.

## 1. Principios

1. **Estático y ligero:** Astro genera HTML estático. Sin React, Vue ni frameworks de cliente. Todo el JS del navegador es TypeScript vanilla pequeño y justificado (`src/scripts/site.ts` y el script del formulario).
2. **CSS propio, no Tailwind:** los estilos viven en `src/styles/global.css` con tokens en `:root`. Mantén las clases existentes y añade nuevas siguiendo la misma convención.
3. **Mismo stack que michaeljamaica.com:** Astro + fuentes woff2 autoalojadas + Cloudflare Pages + Function para el formulario con Turnstile, honeypot y fallback `mailto:`.
4. **Contenido centralizado y bilingüe:** nunca escribas copy directamente en componentes o páginas. Todo texto va en `src/data/es.ts` y `src/data/en.ts`, tipados por `SiteCopy` (`src/data/types.ts`). Ambos idiomas deben tener la misma estructura (los campos opcionales como `titleAfter` pueden omitirse en uno si aplica, pero procura mantener paridad).
5. **Sin datos inventados:** no añadas años de experiencia, clientes, testimonios, certificaciones ni precios que Catalina no haya confirmado. Si faltan datos, usa copy genérico profesional y anótalo en `site.ts` / README. El correo y el dominio actuales son placeholders.

## 2. Paleta y tipografía obligatorias

Tema claro con morados. No introduzcas colores fuera de los tokens (salvo estados de formulario).

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg` | `#f7f5fc` | Fondo base |
| `--surface` | `#ffffff` | Tarjetas y superficies |
| `--surface-soft` | `#f1ecfb` | Fondo de secciones alternas |
| `--ink` / `--ink-soft` | `#1f1633` / `#3b2f55` | Texto principal |
| `--muted` | `#6b5e86` | Texto secundario |
| `--primary` / `--primary-hover` | `#6d28d9` / `#5b21b6` | CTAs, enlaces, acentos |
| `--violet` / `--purple` | `#7c3aed` / `#a855f7` | Degradados y gráficos |
| `--lavender` / `--lilac` | `#c4b5fd` / `#ede9fe` | Fondos de iconos, badges, marcadores |
| `--plum-900` / `--plum-950` | `#2e1065` / `#1b0b33` | Secciones oscuras, footer (`#120822`) |
| `--accent` | `#d946ef` | Solo detalles puntuales |

- **Titulares:** `var(--font-display)` = Fraunces (variable, con itálica para `.hero-marker` / `.text-marker`).
- **Cuerpo/UI:** `var(--font-body)` = Outfit.
- **Fuentes:** `public/fonts/*.woff2` (subset latin), precargadas en `BaseLayout.astro`. No uses Google Fonts por CDN.
- **Contraste:** mantén AA (≥ 4.5:1 en texto normal). Texto morado primario sobre blanco/lila y blanco sobre `--primary` cumplen.

## 3. Estructura y responsabilidades

- `src/layouts/BaseLayout.astro`: `<head>` SEO (title, description, canonical, hreflang, OG/Twitter, JSON-LD), skip link, Header, `<main>`, Footer y script `initSite()`.
- `src/components/`: componentes de sección y compartidos. Las props de idioma son siempre `lang: Lang`; cada componente importa `content[lang]`.
- `src/pages/`: envoltorios finos. Las rutas EN viven bajo `src/pages/en/` para replicar la estructura de URLs (`/en/`, `/en/contact/`, `/en/legal/privacy/`, `/en/legal/terms/`).
- `src/i18n/routes.ts`: fuente de verdad de rutas localizadas; añade aquí las nuevas páginas y sus equivalentes.
- `src/scripts/site.ts`: menú móvil (`<details>`), preferencia de idioma (`localStorage.cg_lang`), reveal con IntersectionObserver y pausa de la animación SMIL del cerebro; respeta `prefers-reduced-motion`.
- `funny_brain.svg` (raíz): animación SMIL del cerebro con lupa (500×500, bucle de 2,83 s, sin scripts). Es **el único elemento visual del hero**: `HeroGraphic.astro` la importa con `?raw`, le quita el `<svg>` externo y la incrusta inline en un `<svg class="hero-brain" viewBox="0 0 500 500" fill="none">` sin tarjeta, fondo, anillos, círculos ni etiquetas alrededor. No la muevas a `public/` sin actualizar el import y `scripts/generate-assets.mjs` (que también la usa para el primer fotograma de la OG).
- `functions/api/contact.ts`: Function de Cloudflare. No depende de librerías del proyecto; usa `fetch` nativo para Turnstile y Resend.
- `scripts/generate-assets.mjs`: regenera `favicon-32.png`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` y `og-default.png` a partir de `public/favicon.svg`. Si cambias la marca o el copy de la OG, actualiza el SVG dentro del script y ejecuta `npm run assets`.

## 4. Convenciones de UI

- Secciones: `<section class="section">` (fondo base) o `section-soft`; alterna fondos para separar bloques. Encabezado estándar: `.eyebrow` + `<h2>` con `.text-marker` en la parte enfatizada.
- Servicios: tarjeta `.service-card` con número, icono `ServiceIcon`, título, resumen y `<details class="service-explainer">` (pregunta + cuerpo + `.service-example`). Mantén el patrón de ejemplo concreto en cada servicio.
- Proceso: lista ordenada `.process-grid` con pasos numerados y barra conectora.
- FAQ: `<details class="faq-item">` (primero abierto por defecto). Sin JS adicional.
- Contacto: `.contact-booking-card` (tarjeta oscura de agenda) + `ContactForm` con campos accesibles, honeypot `.form-hp`, Turnstile condicional y estado `role="status" aria-live="polite"`.
- Animaciones de entrada: atributo `data-reveal` (opcional `style="--reveal-delay: 80ms"`). Sin JS el contenido queda visible; con JS se añade `.has-reveal`.
- Accesibilidad: HTML semántico, `aria-label` en iconos/nav, foco visible (`:focus-visible`), `skip-link`, `prefers-reduced-motion` desactiva animaciones.
- No uses anchos/altos fijos sin `aspect-ratio` o `max-width`; el sitio es mobile-first con breakpoints en 1024, 900, 760 y 560 px.

## 5. i18n

- Añadir una página nueva: crear el componente de página (si aplica), registrar la ruta en `src/i18n/routes.ts`, añadir metadatos y copy en `es.ts`/`en.ts`, y crear ambos envoltorios en `src/pages/` y `src/pages/en/`.
- El selector de idioma del header usa `getAltPath(page, lang)`; en páginas nuevas asegúrate de pasar `page` correcto al layout para que hreflang y el cambio de idioma apunten al equivalente.
- La Function admite `lang: 'es' | 'en'` y adapta asunto/plantilla del correo.
- En `astro.config.mjs` el sitemap usa `i18n` con `defaultLocale: 'es'`; si se añade otro idioma, actualiza también `routes.ts`, `content` y los `hreflang` del layout.

## 6. Formulario y seguridad

- Mantén el honeypot `website` y la comprobación de longitudes en la Function.
- Turnstile se activa si `PUBLIC_TURNSTILE_SITE_KEY` (build) y `TURNSTILE_SECRET_KEY` (function) están definidos; si solo existe el site key, el token se envía pero la Function no lo valida: configura ambos en producción.
- Resend requiere un dominio verificado; `CONTACT_FROM_EMAIL` debe pertenecer a ese dominio. Si faltan variables, la Function devuelve 503 y el cliente abre `mailto:`.
- El cliente debe seguir usando el fallback `mailto:` para 403/404/405/5xx; muestra error solo para 400 u otras respuestas.
- Cabeceras de seguridad y caché en `public/_headers` (Cloudflare Pages). Si añades recursos externos, revisa `Permissions-Policy`/CSP futura.

## 7. Comandos y verificación antes de cerrar un cambio

```bash
npm run check     # 0 errores de tipos
npm run build     # genera dist/ con las 9+ páginas
npm run preview   # wrangler pages dev dist (prueba /api/contact)
```

Checklist rápido:

- [ ] `npm run check` sin errores ni pistas.
- [ ] `npm run build` exitoso e incluye todas las rutas ES/EN.
- [ ] Copy nuevo en ambos idiomas y sin lorem ipsum ni datos inventados.
- [ ] Navegación por teclado y `Escape` cierra el menú móvil.
- [ ] Formulario: envío con Function (configurada) y fallback `mailto:` sin configuración.
- [ ] Revisar visualmente desktop (≥ 1000 px) y móvil (≤ 390 px).
- [ ] No commitear `.env`, `.dev.vars`, `dist/`, `.astro/` ni `.wrangler/`.

## 8. Registro de decisiones

- **Jul-dic 2026:** este proyecto vive en su propio repositorio de GitHub, `https://github.com/DSMichael94/Catalina-Gil-Consulting` (remoto `origin`, rama `main`), y contiene únicamente la web de Catalina Gil. El repositorio de Michael Jamaica (reels con Remotion) se mantiene intacto en GitHub (`main` en `ead9fa5`) y no debe recibir cambios de esta web.
- El visual del hero es únicamente la animación `funny_brain.svg` (cerebro con lupa). Se eliminaron la tarjeta con fondo morado, los anillos, los nodos, las líneas, los chips flotantes y el texto "Perfil integral"; la imagen OG también muestra solo la animación junto al copy.
- Se eligió Astro + CSS propio + Cloudflare Pages para alinearse con el stack de `michaeljamaica.com`; idioma inicial ES/EN con ES como `x-default`.
- Datos de contacto, dominio, foto y agenda son provisionales hasta que Catalina los confirme.
