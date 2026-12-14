# Registro semanal del blog — Ópticas Jarmar

Bitácora de la revisión semanal (`blog-agent/revision-semanal.md`). Cada domingo se agrega una entrada **al inicio**.
Las hipótesis se arrastran hasta confirmarse o descartarse.

---

## Semana del 2026-12-07 al 2026-12-13 (revisión corrida el lunes 2026-12-14)

> Primera revisión registrada. Las revisiones programadas del 2026-11-29, 2026-12-06 y 2026-12-13 no corrieron (la
> sesión de la rutina del domingo no tenía permiso de push ni acceso a la API de GitHub). Esta entrada cubre la semana
> 7–13 dic y deja una nota corta de las semanas que quedaron sin revisar.

**Publicado:** 3 posts (Tuxtla 2 · Tijuana 1 · General 0) de 3 planeados: #11 conjuntivitis-ojo-rojo-tuxtla (lun 7),
#12 daltonismo-como-se-detecta-tijuana (mié 9), #13 orzuelo-y-chalazion-tuxtla (vie 11). Faltaron: ninguno.
Fuera de la semana: #14 salud-visual-despues-de-los-60-tijuana (lun 14, ya publicado).
Semanas sin revisar (23 nov–6 dic): se publicaron todos los días planeados (#5 a #10); sin huecos desde el 2026-11-13.
Temas saltados del backlog: ninguno (registro.md no anota saltos). Deploys: "Verificar deploy" en `success` para los
4 commits de posts (7, 9, 11 y 14 dic). Validador: el check `check` de CI pasó en los PR #36–#39.

**Datos de Search Console:** no. `revisionSemanal.searchConsole.sheetId` = null. No hay conclusiones de SEO esta semana.

**Auditoría GEO (WebSearch, 2026-12-14; proxy desde EE.UU., no es ChatGPT/Perplexity):** el sitio no aparece en 0 de 5.
1. "orzuelo y chalazión diferencia Tuxtla Gutiérrez" → no. Aparecen guías clínicas del IMSS (imss.gob.mx), MSD/Merck
   Manuals, Cigna, CUN. Tienen: fuente oficial mexicana (IMSS), definiciones directas, tablas de diagnóstico diferencial.
2. "cómo se detecta el daltonismo Tijuana" → no. NEI (en español), Mayo Clinic, AllAboutVision, MedlinePlus, AARP. La
   intención local se ignora; ganan páginas dedicadas solo a "pruebas de detección".
3. "conjuntivitis ojo rojo cuándo ir al especialista Tuxtla" → no. CDC, Mayo Clinic, Doctoralia México, NEI, MSD, UNAM Global.
4. "examen de la vista para adultos mayores Tijuana" → no. Zeta Tijuana (nota local de exámenes y cataratas), AARP,
   Cigna, NEI, LensCrafters, AllAboutVision. Lo local lo gana un medio de Tijuana, no una óptica.
5. "dónde adaptar lentes esclerales en México queratocono" → no. Dominan los listados de Doctoralia México por ciudad,
   un artículo de la Revista Mexicana de Oftalmología (SciELO) y Mayo Clinic.
Extra (prioridad 1 del brief): "lentes esclerales Tijuana" → no. Doctoralia (perfil de oftalmóloga en Tijuana),
Top Doctors, AllAboutVision, NEI. La herramienta no respeta `site:`, así que no permite comprobar indexación.
Sin semanas anteriores con qué comparar: esta es la línea base GEO.

### Qué estuvo bien
- Cadencia cumplida al 100 % desde la activación (14 de 14 días planeados) y deploys verificados en `success`.
- Los posts de la semana cumplen el formato completo: 1,400–1,500 palabras, 7–8 H2 en pregunta, FAQ de 4–5, tabla,
  4–6 fuentes externas, definición directa en el primer párrafo con Ópticas Jarmar, la ciudad y el enlace al servicio.
- Respuestas de FAQ de 2–3 oraciones (≈30–40 palabras): dentro de lo que pide el manual.

### Qué estuvo mal
- **Enlazado interno estancado:** los 9 posts sin enlaces desde otros posts del 2026-11-25 seguían siendo exactamente
  los mismos el 2026-12-14, aunque se publicaron 8 posts más. El Paso 7 siempre enlazaba desde posts recientes, nunca
  hacia huérfanos. 4 de los 9 eran del clúster de esclerales/queratocono (prioridad 1 del brief).
- **Sin General desde el #9 (2 dic):** 5 posts de ciudad seguidos; cada nota del registro dice "o un General" y el
  agente siempre elige ciudad. Los General son los que enlazan a las dos ciudades.
- **0 posts del clúster prioridad 1** (esclerales/queratocono) desde que arrancó el agente (14 de 14 en salud visual
  general). Es razonable porque el clúster ya tiene ~17 posts, pero esos posts son del formato viejo.
- **FAQ sin JSON-LD en posts clave:** 3 posts de esclerales tenían FAQ en negritas o con otro título
  ("9. Preguntas frecuentes", "Preguntas que seguro traes en la cabeza", "Preguntas frecuentes sobre el cuidado"), así que
  no generaban `FAQPage`. Corregidos 2 esta semana; queda `como-poner-quitar-limpiar-lentes-esclerales`.
- **Fuentes solo de EE.UU.:** 13 de 14 posts del agente citan NEI/CDC/Mayo/MSD/MedlinePlus y ninguna fuente oficial
  mexicana (IMSS, Secretaría de Salud), y en la auditoría GEO una guía del IMSS sí aparece. Es una sola consulta: se
  vigila, no se cambia la regla todavía.
- Estructura muy repetida entre posts (6 H2 en pregunta + sección "Revisión en Ópticas Jarmar <ciudad>" + FAQ). No es
  un problema aún, pero hay riesgo de "plantilla".

### Qué mejoró de verdad (con evidencia)
- Nada demostrable todavía: sin Search Console y sin auditorías GEO anteriores con qué comparar.

### Hipótesis anteriores
- Los posts con definición directa en la primera oración y FAQ de 1–3 oraciones serán los primeros en aparecer como
  respuesta en buscadores con IA → **sin datos aún** (0 de 5 en la primera auditoría; en temas de salud general
  ganan NIH, Mayo, MSD e IMSS). Se vuelve a revisar el 2026-12-28.
- Nueva, para revisar con Search Console: los temas de salud visual general (conjuntivitis, daltonismo, orzuelo) compiten
  contra sitios institucionales y quizá no traigan tráfico; los de intención local/comercial o del clúster de
  esclerales podrían rendir más. — Métrica: impresiones y clics por URL. — Revisar en cuanto haya hoja de Search Console.

### Cambios de esta semana
1. **Refresco de 2 posts del clúster de esclerales** (`lentes-esclerales-para-queratocono`,
   `me-diagnosticaron-queratocono-ahora-que`; `updatedDate` 2026-12-14, sin tocar fecha, slug ni afirmaciones):
   enlaces en el texto hacia 4 huérfanos (`especialista-queratocono-tijuana`, `queratocono-chiapas-lentes-esclerales-tuxtla`,
   `ectasia-despues-de-lasik-lentes-esclerales-tijuana`, `el-queratocono-se-cura-mitos-y-realidades`) y su FAQ pasa a
   `## Preguntas frecuentes` con `###`, para que genere el `FAQPage` JSON-LD con el mismo texto.
   — Hipótesis: con enlaces desde los posts más enlazados del clúster y FAQ estructurada, los posts de fondo de
   embudo se rastrean y citan más. — Métrica: huérfanos en `metricas.mjs` (9 → 5 hoy), y auditoría GEO de
   "especialista en queratocono Tijuana" y "lentes esclerales Tuxtla". — Revisar el 2026-12-28.
2. **Regla de enlazado en `estrategia.md`:** al editar posts existentes en el Paso 7, mirar primero los huérfanos y
   los posts con 0–1 enlaces recibidos de `metricas.mjs` y enlazar hacia ellos cuando haya relación de tema.
   — Hipótesis: los huérfanos restantes (5) bajan a 0–2 sin enlaces forzados. — Métrica: "Posts sin enlaces desde
   otros posts" en `metricas.mjs`. — Revisar el 2027-01-04.
3. **Regla firme del General en `estrategia.md`:** con 4 posts de ciudad seguidos desde el último General, el siguiente
   es General (el próximo, el mié 2026-12-16, ya toca: van 5). — Hipótesis: 1 General cada ~5 posts mantiene enlazadas
   las páginas de servicio de las dos ciudades. — Métrica: proporción de General en `registro.md` y enlaces que
   reciben los General. — Revisar el 2027-01-04.

### Recomendaciones para el equipo
- **Conectar Search Console** a una hoja de Google Sheets y pegar su ID en `config.json` →
  `revisionSemanal.searchConsole.sheetId`. Sin eso la revisión no puede decir si algo mejoró el SEO. Revisar también ahí
  la cobertura de indexación de las páginas de esclerales, que no salieron en ninguna búsqueda de prueba.
- **Arreglar la rutina del domingo:** darle a su sesión el repo con permiso de push, o no vuelve a correr sola.
- **Doctoralia y directorios** dominan "dónde adaptar lentes esclerales" y "lentes esclerales Tijuana". Valorar si
  conviene un perfil verificado de los optometristas en esos directorios (decisión de negocio, fuera del blog).
- **Refrescar el clúster de esclerales al formato actual** (keyword, `tldr`, FAQ con `###`, `sources`): ~17 posts de
  prioridad 1 están en el formato viejo. A 1–2 por semana tarda meses; decidir si se hace un bloque aparte.
- Considerar fuentes oficiales mexicanas (guías de práctica clínica del IMSS, Secretaría de Salud) junto a las de
  EE.UU.; se decide con más datos de GEO.

---

## Línea base (antes de la primera revisión, 2026-11-26)

**Publicado al 2026-11-26:** 66 posts (Tuxtla 21 · Tijuana 22 · General 23, campo `ciudad`). Primer post: 2026-07-01.
- Antes de la campaña 1 (2026-07-01 a 2026-09-03): 30 posts (General 22 · Tijuana 5 · Tuxtla 3).
- Campaña 1 (2026-10-09 a 2026-11-05, diaria; `blog-agent/archivo/`): 30 posts (Tuxtla 15 · Tijuana 15).
- Agente blog-agent (desde 2026-11-13, lunes/miércoles/viernes; `blog-agent/registro.md`): 6 posts
  (Tuxtla 3 · Tijuana 2 · General 1), sin días de publicación faltantes del 13 al 25 de noviembre.

**Datos de Search Console:** no conectados todavía (ver recomendación).
**Auditoría GEO:** sin línea base aún; la primera revisión la levanta.

### Contexto que conviene recordar
- Del 2026-11-06 al 2026-11-12 no se publicó: hueco entre el cierre de la campaña 1 y la activación del agente
  (`reglas.aplicarDesde` = 2026-11-13).
- Solo los 6 posts del agente cumplen las reglas actuales (FAQ, `tldr`, `keyword`, tabla, 900+ palabras). Los 60
  anteriores no tienen sección `## Preguntas frecuentes` ni `keyword` en el frontmatter, y muchos tienen menos de
  900 palabras (salida de `metricas.mjs`).
- 9 posts sin enlaces desde otros posts (`metricas.mjs`, 2026-11-25): miopia-en-ninos-tijuana-lentes-graduacion,
  armazones-para-lentes-tuxtla-como-elegir-jarmar-eyewear, ectasia-despues-de-lasik-lentes-esclerales-tijuana,
  lentes-fotocromaticos-tuxtla, queratocono-chiapas-lentes-esclerales-tuxtla, especialista-queratocono-tijuana,
  el-queratocono-se-cura-mitos-y-realidades, optica-en-tuxtla-donde-comprar-lentes, historia-de-opticas-jarmar-60-anos.
- Temas saltados en la campaña 1 (`archivo/registro-campana-1.md`): examen con seguro de visión en Tijuana
  (canibaliza `usa-tu-seguro-de-vision-en-jarmar`, saltado 5 veces); temas de sucursales y de Tapachula, San
  Cristóbal y Comitán (sin datos locales verificables); Jarmar en tu Empresa Tijuana (sin datos verificables de
  cobertura local). Siguen pendientes en el backlog actual los de sucursales de Tuxtla y Jarmar en tu Empresa.
- El blog tiene muchos pares Tuxtla/Tijuana del mismo tema (astigmatismo, ojo seco, progresivos, diabetes, lentes de
  sol graduados): vigilar canibalización entre ellos cuando haya datos de Search Console.

### Hipótesis iniciales (revisar con datos)
- Los posts con definición directa en la primera oración y FAQ de 1–3 oraciones serán los primeros en aparecer
  como respuesta en buscadores con IA. — Métrica: auditoría GEO. — Revisar en 3 semanas.

### Recomendaciones para el equipo
- **Conectar Search Console a una hoja de Google Sheets** para que la revisión mida SEO real (impresiones, clics,
  CTR, posición, consultas). Pegar el ID de la hoja en `config.json` → `revisionSemanal.searchConsole.sheetId`.
