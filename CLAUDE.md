# CLAUDE.md — Ópticas Jarmar

Sitio en **Astro** (estático, deploy en Vercel). Dominio de producción: **https://www.jarmar.com** (canónico **con www**; el apex redirige 301).

## Contexto para contenido

**Antes de escribir o modificar contenido, lee [`client-brief.md`](./client-brief.md)** — ahí están el negocio, la audiencia, el posicionamiento, las keywords objetivo, los temas sí/no y las restricciones de salud (guardrails de claims). Los datos administrativos del cliente están en [`cliente.json`](./cliente.json).

Es un sitio de **vertical salud**: no dar diagnósticos, no prometer resultados, no inventar precios ni promociones, y siempre invitar a consulta presencial.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| **Config del cliente** (nombre, URL, marca, colores, fuentes, guardrails) | `site.config.mjs` |
| Config de Astro | `astro.config.mjs` |
| **Posts del blog** | `src/content/blog/*.md` — un archivo por post (flujo en `blog-agent/`) |
| Schema del frontmatter de los posts | `src/content.config.ts` |
| **Imágenes de los posts** | `public/blog/<slug>.jpg` — mismo nombre que el `.md`, se enlaza sola (ver `public/blog/README.md`) |
| Layout base (head, nav, footer, analítica, schema Organization) | `src/layouts/BaseLayout.astro` |
| Layout de post | `src/layouts/BlogPostLayout.astro` |
| Páginas | `src/pages/` |
| Estilos globales | `src/styles/global.css` |
| Sitemap y llms.txt (dinámicos) | `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts` |
| Redirects 301 | `vercel.json` |
| **Landing Óptica 360 · Generación 2027** (`/optica360`) | Página `src/pages/optica360.astro` (`/aceleracion` redirige 301). Sin formularios: todos los CTA primarios van a `/diagnostico360` (conservando los UTM) y el secundario al calendario. Links, flag de testimonios (ocultos hasta tener reales) y FAQ (+ su `FAQPage` JSON-LD) en el frontmatter de la página |

| **Diagnóstico 360** (`/diagnostico360`) | Página `src/pages/diagnostico360.astro` (`/diagnosticoaceleracion` redirige 301). Preguntas, dimensiones, niveles, textos, recomendaciones y fuentes de leads en `src/config/diagnostico/` (editar ahí, no en la lógica). Scoring, tracking, envío y flujo en `src/lib/diagnostico/`. Leads a su propio formulario de Formspree (`https://formspree.io/f/xbggapow`); `PUBLIC_DIAGNOSTICO_FORM_ENDPOINT` lo sobrescribe. Un registro por etapa (iniciado, completado) con el mismo `lead_id`. WhatsApp y calendario de la lectura en `src/config/diagnostico/contacto.ts` |

## Estructura de páginas

Los servicios viven en **3 niveles**:

- **Genérica** (sin ciudad): `/lentes-esclerales`, `/estudio-de-la-vista`, `/examen-de-la-vista`, `/lentes-graduados`, `/lentes-de-contacto`, `/lentes-de-sol`, `/lentes-luz-azul`, `/examen-ninos`
- **Tuxtla (Chiapas)**: `/tuxtla/<servicio>`
- **Tijuana**: `/tijuana/<servicio>`
- **Inglés** (Tijuana / cross-border): `/en/tijuana/<service>`

Cada nivel tiene canonical propio — **no** canonicalizar las de ciudad hacia la genérica, y evitar texto duplicado entre ellas.

Otras: `/` (hub nacional), `/tuxtla/`, `/tijuana/`, `/historia/` (+ `/en/history/`), `/blog/`, `/optica-movil/` (B2B), perfiles de optometristas (`/jorgearanda/`, `/aaronlinares/`, `/hectorpineda/`).

⚠️ **Nota de arquitectura:** `/`, `/tuxtla/`, `/tijuana/`, `/en/tijuana/`, `/tijuana/examen`, `/optica-movil` y los perfiles son **páginas standalone** — tienen su propio `<head>` y **no usan `BaseLayout`**. Un cambio global (analítica, meta, schema) hay que replicarlo en cada una.

## Blog (motor blog-agent)

El blog lo publica un agente automático **3 veces por semana** (lunes, miércoles y viernes) con el motor
`blog-agent/`:

| Archivo | Qué es |
|---|---|
| `blog-agent/MANUAL.md` | Flujo del agente (igual en todos los sitios de Maguey; no editar por cliente) |
| `blog-agent/estrategia.md` | Lo específico de Jarmar: cómo elegir tema, frontmatter, enlaces, datos reales, firma, portada |
| `blog-agent/config.json` | Activo/dormido, cadencia, modo de publicación y reglas del validador |
| `blog-agent/check-blog.mjs` | Validador SEO/GEO (`npm run blog:check -- <slug>`) |
| `blog-agent/backlog.md`, `registro.md`, `archivo/` | Temas pendientes y lo publicado |
| `blog-agent/fotos/catalogo.md`, `portada.mjs` | Fotos reales para portadas y el script que las recorta |
| `.github/workflows/blog-check.yml` | CI: build + validador en cada PR que toque el blog |
| `.github/workflows/verificar-deploy.yml` | Después de cada push a main: espera a Vercel y comprueba que los posts nuevos respondan 200 y estén en `llms.txt` |

Para crear un post a mano, sigue `blog-agent/estrategia.md` (frontmatter con `keyword`, `tldr`, `sources`,
`ciudad`, `servicios`; sección `## Preguntas frecuentes` con `###`, que genera el `FAQPage` JSON-LD solo) y valida
con `npm run build && npm run blog:check -- <slug>`. Autor y firma: siempre **Equipo Ópticas Jarmar**.

`ciudad` + `servicios` generan solos las tarjetas al final del post y el bloque "Guías…" en `/<ciudad>/<servicio>/`,
la página genérica y el hub (`src/lib/blog-relaciones.ts`, componentes `PostRelaciones` y `GuiasCiudad`). El
sitemap, `llms.txt` (usa el `tldr`) y el ping de IndexNow se actualizan solos en el build/deploy.

## Comandos

```bash
npm run dev      # desarrollo
npm run build    # build a dist/ — correr antes de cada commit
npm run preview  # previsualizar el build
npm run blog:check -- <slug>   # validar un post (sin slug: auditoría de todo el blog)
```

## Convenciones

- **Scripts en `<head>` de páginas standalone**: usar `is:inline`, si no Astro los compila como módulo y rompe los globales (p. ej. `gtag`).
- **Imágenes**: nombres en kebab-case, sin espacios ni acentos. Al renombrar, agregar el 301 en `vercel.json`.
- **URLs absolutas**: siempre `https://www.jarmar.com` (con www).
- **CTA de cita**: en páginas de servicio y sucursal, cada sección de contenido (no hero ni CTA final) cierra con `<CtaCita ciudad="tuxtla|tijuana|general" servicio="…" />` (`src/components/CtaCita.astro`, botón a WhatsApp; `lang="en"` en `/en/`). Al crear una sección nueva, agrégalo antes del `</div>` del container.
- **Schema**: si se agrega una FAQ visible, agregar también su `FAQPage` JSON-LD con **texto idéntico**.
