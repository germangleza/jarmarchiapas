import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site } from "../../site.config.mjs";

export const GET: APIRoute = async () => {
  const posts = (
    await getCollection("blog", ({ data }) => !data.draft)
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const body = `# ${site.org.legalName}

> ${site.description}

## Páginas principales

- [Inicio](${site.url}/): Hub nacional de Ópticas Jarmar — Clínica Óptica Boutique con presencia en Chiapas y Tijuana.
- [Chiapas — Tuxtla Gutiérrez](${site.url}/tuxtla/): Sucursales Plaza Cedros y Plaza Crystal. Diagnóstico médico, lentes graduados, Jarmar Eyewear, lentes esclerales.
- [Chiapas — Sucursal Arboledas](${site.url}/tuxtla/arboledas/): Óptica Jarmar en Plaza Cedros, Col. Arboledas, Tuxtla Gutiérrez. Sede clínica con Centro Visual y contactología especializada. Ubicación, horario, teléfono y WhatsApp.
- [Chiapas — Sucursal Plaza Crystal](${site.url}/tuxtla/plaza-crystal/): Óptica Jarmar dentro de Plaza Crystal, Tuxtla Gutiérrez. Desde 1996. Examen de la vista, lentes y boutique Jarmar Eyewear. Ubicación, horario, teléfono y WhatsApp.
- [Tijuana — Baja California](${site.url}/tijuana/): Sucursal Zona Urbana Río. Clínica Óptica Boutique de referencia en Tijuana.
- [Nuestra Historia](${site.url}/historia/): 60 años de historia, de Tuxtla Gutiérrez (1966) a Tijuana. Tres generaciones cuidando la visión de México.

## Examen de la vista

- [Examen de la vista](${site.url}/examen-de-la-vista/): Consulta con optometrista (30 a 45 minutos): graduación y revisión de la salud de los ojos, con resultados explicados sin tecnicismos. Cada cuánto revisarse y dónde agendar en Tuxtla Gutiérrez o Tijuana.
- [Examen de la vista en Tuxtla Gutiérrez](${site.url}/tuxtla/examen-de-la-vista/): Examen de la vista con optometrista en Plaza Crystal y Plaza Cedros (Col. Arboledas), Tuxtla Gutiérrez, Chiapas. Cómo es la consulta paso a paso. Agenda por WhatsApp.
- [Examen de la vista en Tijuana](${site.url}/tijuana/examen-de-la-vista/): Examen de la vista con optometrista en Zona Urbana Río, Tijuana, cerca de la garita; atención en español e inglés. Cómo es la consulta paso a paso. Agenda por WhatsApp.
- [Estudio de la vista](${site.url}/estudio-de-la-vista/): Lista de pruebas del examen visual completo (agudeza visual, refracción, presión ocular, salud ocular). Versiones para [Tuxtla](${site.url}/tuxtla/estudio-de-la-vista/) y [Tijuana](${site.url}/tijuana/estudio-de-la-vista/).

## Optometristas

- [Opt. Jorge Aranda Tello](${site.url}/jorgearanda/): Optometría y Contactología Especializada. Sucursales Chiapas y Tijuana.
- [Opt. Aarón Linares](${site.url}/aaronlinares/): Optometría y Contactología Especializada. Sucursal Tijuana.
- [Opt. Héctor Pineda](${site.url}/hectorpineda/): Optometría y Contactología Especializada. Sucursales Chiapas.

## Blog
${posts
  .map(
    (p) =>
      `- [${p.data.title}](${site.url}/blog/${p.id}/): ${p.data.tldr ?? p.data.description}`
  )
  .join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
