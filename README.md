# Catalina Gil — Psicometría y Talento Humano

Sitio web bilingüe (ES/EN) para **Catalina Gil**, psicómetra con experiencia en recursos humanos, reclutamiento IT, orientación vocacional y pruebas psicométricas.

> **Proyecto local independiente.** Este directorio es un repositorio Git local solo para la web de Catalina Gil; no tiene remoto ni está vinculado al repositorio de Michael Jamaica, que permanece intacto en GitHub.

Sigue el mismo enfoque tecnológico que `michaeljamaica.com`: **Astro estático**, CSS propio con tokens, JavaScript vanilla mínimo y despliegue en **Cloudflare Pages** con una Function para el formulario de contacto.

---

## Stack

| Pieza | Tecnología |
| :--- | :--- |
| Framework | [Astro](https://astro.build) 7 (salida estática, sin React en el cliente) |
| Estilos | CSS propio en `src/styles/global.css` (tokens, componentes, responsive) |
| Tipografía | Fraunces + Outfit autoalojadas en `public/fonts` (woff2 variables, `font-display: swap`) |
| Iconografía | SVG inline (`src/components/Icon.astro`, `ServiceIcon.astro`) |
| Interacciones | TypeScript vanilla (`src/scripts/site.ts`, script del formulario) |
| Formulario | Cloudflare Pages Function `POST /api/contact` + Turnstile + Resend + fallback `mailto:` |
| SEO | `@astrojs/sitemap`, canonical, hreflang ES/EN, Open Graph, JSON-LD `ProfessionalService` |
| Hosting | Cloudflare Pages (static + Functions) |
| Analítica | Cloudflare Web Analytics (opcional por variable de entorno) |

Requisitos: **Node.js ≥ 22.23.4** y npm.

---

## Comandos

```bash
npm install          # instalar dependencias
npm run dev          # Astro dev en http://localhost:4321
npm run build        # build de producción → dist/
npm run preview      # build + Cloudflare Pages Functions en local (wrangler)
npm run preview:static  # previsualiza dist/ sin Functions
npm run check        # verificación de tipos (astro check)
npm run assets       # regenera favicon PNG/ICO, iconos PWA y og-default.png
```

> `npm run dev` no ejecuta la Function `/api/contact`. Para probar el envío real
> usa `npm run preview` (Wrangler) con las variables de `.env` / `.dev.vars`.
> Si la Function no está disponible, el formulario abre `mailto:` como respaldo.

---

## Estructura

```text
.
├── astro.config.mjs          # site, trailingSlash, sitemap
├── wrangler.toml             # Cloudflare Pages (dist + functions/)
├── tsconfig.json
├── funny_brain.svg           # animación SMIL (cerebro con lupa) que centra el hero
├── .env.example              # variables de entorno documentadas
├── functions/
│   └── api/contact.ts        # Pages Function: valida, Turnstile, Resend
├── public/
│   ├── fonts/                # Fraunces (normal + italic) y Outfit
│   ├── favicon.svg / .ico / favicon-32.png
│   ├── apple-touch-icon.png, icon-192.png, icon-512.png
│   ├── og-default.png        # imagen Open Graph 1200×630
│   ├── site.webmanifest, robots.txt
│   └── _headers              # cabeceras de seguridad y caché
├── scripts/
│   └── generate-assets.mjs   # genera los PNG/ICO/OG desde favicon.svg
└── src/
    ├── data/
    │   ├── types.ts          # contrato de contenido (SiteCopy, etc.)
    │   ├── es.ts             # contenido en español
    │   ├── en.ts             # contenido en inglés
    │   ├── site.ts           # configuración: email, calendario, foto, redes
    │   └── index.ts
    ├── i18n/routes.ts        # rutas localizadas y helpers hreflang
    ├── layouts/BaseLayout.astro
    ├── components/           # Header, Hero, Services, Process, About, FAQ,
    │                         # ContactForm, ContactPage, LegalPage, Footer, Icon…
    ├── scripts/site.ts       # menú móvil, idioma, reveal on scroll
    ├── styles/global.css     # sistema de diseño morado
    └── pages/
        ├── index.astro               # ES: /
        ├── contacto.astro            # ES: /contacto/
        ├── legal/privacidad.astro    # ES: /legal/privacidad/
        ├── legal/terminos.astro      # ES: /legal/terminos/
        ├── en/index.astro            # EN: /en/
        ├── en/contact.astro          # EN: /en/contact/
        ├── en/legal/privacy.astro    # EN: /en/legal/privacy/
        ├── en/legal/terms.astro      # EN: /en/legal/terms/
        └── 404.astro
```

---

## Editar contenido

Todo el texto vive en `src/data/es.ts` y `src/data/en.ts`, validados contra `SiteCopy` en `src/data/types.ts`. TypeScript exige que ambos idiomas tengan la misma estructura: si añades un servicio o una FAQ en un idioma, debes añadirla en el otro.

- **Servicios:** `services.items[]` (`id`, `number`, `icon`, `title`, `summary`, `question`, `body[]`, `example`). El `id` se usa como ancla (`#reclutamiento-it`) en el footer.
- **Proceso / FAQ / about / contacto / legales:** cada sección tiene su bloque en el diccionario.
- **Configuración global** (`src/data/site.ts`):
  - `email`: correo de contacto (placeholder actual `contacto@catalinagil.com`).
  - `photo`: ruta en `/public` de la foto profesional (ej. `/images/catalina-gil.webp`). Si está vacía se muestra el monograma CG.
  - `calendarUrl`: enlace de agenda (o usar `PUBLIC_CALENDAR_URL`).
  - `socials`: redes que se muestran en la página de contacto (`{ label, url, icon }` con `icon` = `linkedin` | `instagram` | `whatsapp`).
  - `url`: dominio público (actualizar también `site` en `astro.config.mjs` y `public/robots.txt`).

### ⚠️ Datos provisionales a reemplazar antes de publicar

- Correo real, ciudad/país y credenciales exactas de Catalina. (La foto ya está integrada: `public/images/catalina-gil.webp`, optimizada desde `Catalina.png`.)
- Enlaces de redes sociales y de agenda (Google Calendar / Cal.com / Calendly).
- Años de experiencia, empresas o testimonios si se quieren mencionar (hoy el copy no inventa cifras ni clientes).
- Dominio definitivo en `astro.config.mjs`, `src/data/site.ts`, `public/robots.txt` y la imagen OG si cambia la marca.
- Textos legales: revisarlos con un abogado (especialmente tratamiento de datos y confidencialidad de evaluaciones).

---

## Formulario de contacto

El formulario envía `POST /api/contact` con JSON:

```json
{
  "name": "…",
  "email": "…",
  "company": "…",
  "service": "…",
  "message": "…",
  "website": "",
  "lang": "es"
}
```

La Function (`functions/api/contact.ts`):

1. Valida campos (nombre, email, mensaje ≥ 20 caracteres, longitudes máximas).
2. Honeypot `website`: si viene diligenciado responde `{ ok: true }` sin enviar correo.
3. Si `TURNSTILE_SECRET_KEY` existe, valida el token enviado en la cabecera `cf-turnstile-response` contra Turnstile.
4. Si faltan `RESEND_API_KEY`, `CONTACT_TO_EMAIL` o `CONTACT_FROM_EMAIL`, responde **503**.
5. Envía el correo con Resend (`reply_to` = email del remitente) con plantilla HTML + texto plano.

Respuestas del cliente:

| Situación | Comportamiento |
| :--- | :--- |
| `200` | Mensaje de éxito, resetea formulario y Turnstile |
| `403`, `404`, `405`, `5xx` | Abre el cliente de correo (`mailto:`) con el mensaje listo y muestra aviso |
| `400` u otro | Mensaje de error y resetea Turnstile |

### Variables de entorno

Copia `.env.example` a `.env` para desarrollo o `.dev.vars` para Wrangler y completa:

| Variable | Dónde se usa | Descripción |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Function | API key de Resend |
| `CONTACT_TO_EMAIL` | Function | Bandeja que recibe las solicitudes |
| `CONTACT_FROM_EMAIL` | Function | Remitente verificado en Resend (ej. `web@catalinagil.com`) |
| `TURNSTILE_SECRET_KEY` | Function | Secret de Cloudflare Turnstile |
| `PUBLIC_TURNSTILE_SITE_KEY` | Build | Site key pública de Turnstile (se inyecta en el HTML) |
| `PUBLIC_CALENDAR_URL` | Build | Enlace de agenda para los CTAs de conversación |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Build | Token de Cloudflare Web Analytics (opcional) |

> En Cloudflare Pages, define las variables en **Settings → Environment variables** y vuelve a desplegar tras cambiarlas (las `PUBLIC_*` se incrustan en el build).

---

## Deploy en Cloudflare Pages

1. Cuando quieras publicar, crea un repositorio **nuevo** para Catalina Gil (por ejemplo `catalina-gil-web`) y sube este proyecto local como su contenido inicial. Este proyecto no tiene remoto configurado; no reutilices el repositorio de Michael Jamaica.
2. En Cloudflare Pages: **Create a project → Connect to Git**.
3. Configuración de build:
   - **Framework preset:** Astro (o ninguno)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
4. Cloudflare detecta automáticamente `functions/` y publica `/api/contact`.
5. Añade las variables de entorno y configura el dominio personalizado.
6. (Opcional) Activa Web Analytics y pega el token en `PUBLIC_CF_ANALYTICS_TOKEN`.

También puedes desplegar manualmente:

```bash
npm run build
npx wrangler pages deploy dist --project-name catalina-gil-web
```

Para probar con Functions en local:

```bash
cp .env.example .dev.vars   # completa los valores
npm run build
npx wrangler pages dev dist --port 8788
```

---

## SEO e i18n

- Español en `/`, inglés en `/en/`; cada página enlaza su equivalente con `hreflang` (`es-CO`, `en`, `x-default` → ES) y canonical propio.
- `@astrojs/sitemap` genera `sitemap-index.xml` y `sitemap-0.xml`.
- JSON-LD `ProfessionalService` + `Person` en todas las páginas, con `serviceType` y `knowsAbout` derivados del contenido.
- Open Graph/Twitter usan `public/og-default.png`.
- El selector ES/EN del header lleva a la página equivalente y guarda la preferencia en `localStorage` (`cg_lang`).
- Para añadir otro idioma: amplía `Lang`, crea `src/data/<lang>.ts`, registra rutas en `src/i18n/routes.ts` y añade las páginas envoltorio.

---

## Sistema de diseño (resumen)

Tokens en `src/styles/global.css`:

| Rol | Hex |
| :--- | :--- |
| Fondo base / superficie | `#f7f5fc` / `#ffffff` |
| Fondo suave | `#f1ecfb` |
| Tinta / texto secundario | `#1f1633` / `#6b5e86` |
| Morado primario (hover) | `#6d28d9` (`#5b21b6`) |
| Morado luminoso / púrpura | `#7c3aed` / `#a855f7` |
| Lavanda / lila | `#c4b5fd` / `#ede9fe` |
| Ciruela profundo / footer | `#2e1065` / `#120822` |
| Acento puntual | `#d946ef` |

Animaciones: reveal on scroll con IntersectionObserver y la animación SMIL del cerebro en el hero. El reveal se desactiva y la animación SMIL se pausa con `prefers-reduced-motion`.

El hero muestra **únicamente** `funny_brain.svg` (animación SMIL de un cerebro con lupa, 2,83 s en bucle, sin JavaScript): sin fondo morado, tarjeta, anillos, círculos ni etiquetas. `HeroGraphic.astro` lo importa con `?raw` y lo incrusta inline en un `<svg class="hero-brain">`; `src/scripts/site.ts` pausa sus animaciones (`pauseAnimations()`) si el usuario prefiere movimiento reducido. `scripts/generate-assets.mjs` incrusta su primer fotograma en `public/og-default.png`, así que si reemplazas el SVG vuelve a ejecutar `npm run assets`.

---

## Créditos y licencias

- Tipografías: [Fraunces](https://fonts.google.com/specimen/Fraunces) y [Outfit](https://fonts.google.com/specimen/Outfit) (SIL Open Font License 1.1), autoalojadas.
- El proyecto de reels (Remotion) pertenece al repositorio de Michael Jamaica y fue restaurado a su estado original en GitHub (`main` en `ead9fa5`); este repositorio local contiene únicamente la web de Catalina.
