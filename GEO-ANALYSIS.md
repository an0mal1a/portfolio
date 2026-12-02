# GEO / búsqueda con IA: impablo.dev (2 de diciembre de 2026)

Segunda pasada, dos semanas después del lanzamiento (24 de noviembre). Esta vez hay datos medidos: Google Search Console (18 nov – 1 dic), Bing Webmaster Tools, DataForSEO (volúmenes, SERP de Ibiza, backlinks y respuestas de ChatGPT) e inspección de URLs en GSC. Los cambios de código de esta pasada están en la build local y **todavía no están desplegados**.

## Puntuación de preparación GEO: 75/100

| Criterio | Peso | Nota | Por qué |
| --- | --- | --- | --- |
| Citabilidad | 25 % | 20 | Las landings abren con un bloque que responde quién, qué y dónde. `/crm-a-medida` define "Un CRM a medida es…" en la primera frase. La landing de diseño web añade datos citables confirmados por el propietario: 2 a 4 semanas, mantenimiento mensual y reuniones en persona en Ibiza y Formentera. |
| Estructura | 20 % | 18 | Hay un único H1 por página; en la home ya no se duplica el texto. Las preguntas del FAQ son `h3`: 8 en diseño web y 5 en CRM. Los entregables y los pasos van en listas. |
| Multimodal | 15 % | 12 | Grabaciones reales de pantalla (Vestta, Tierras de Ibiza, La Casa de Susana, Post Producciones), capturas y datos en vivo. |
| Autoridad y marca | 20 % | 7 | El freno real. Hay 1 backlink, nofollow y desde un dominio `.shop` con spam score 25. Ninguna web de cliente enlaza al sitio. No hay ficha de Google Business Profile ni reseñas, y no hay menciones en Reddit, YouTube ni Wikipedia. |
| Accesibilidad técnica | 20 % | 18 | SSR completo, robots abierto, sitemap con ES/EN, canonical y hreflang correctos, y 33 de 34 URLs indexadas. Resta puntos que `http://` redirija con **307** en vez de 301. |

## Plataformas (medido)

| Plataforma | Qué se midió | Resultado |
| --- | --- | --- |
| Google orgánico | GSC, 18 nov – 1 dic | 283 impresiones, 1 clic, posición media 50,3. "diseño web ibiza": 27 impresiones, posición 81,5. "crm a medida": 8 impresiones, posición 57,4, en la página de software, porque no había landing propia. |
| Google AI Overviews | SERP de "diseño web ibiza" desde Ibiza (DataForSEO) | Cita geckostudio.es, sergivazquezweb.com, Sortlist y nextstepmedia.es. impablo.dev no aparece; es lo esperable en la posición 80. |
| ChatGPT | DataForSEO, pregunta "¿Qué diseñador web o desarrollador recomiendas en Ibiza…?" | Recomienda negocios con ficha en Maps y reseñas: Inmedia Studios (32 reseñas), Gecko Studio (32) y Aldanux (**solo 6 reseñas**). impablo.dev no aparece. |
| Bing / Copilot | Bing Webmaster Tools | 15 páginas en el índice, 2 impresiones en 6 días, sin consultas registradas y sin errores de rastreo. |
| Perplexity | — | No medido. |

Conclusión: el contenido y la técnica ya no son el cuello de botella. Google y ChatGPT recomiendan entidades con **ficha local y reseñas** y con **enlaces desde otros sitios**, y ahí el sitio está a cero. Que Aldanux aparezca con 6 reseñas indica que unas pocas reseñas reales bastan para entrar.

## Acceso de rastreadores IA (`/robots.txt`)

`User-agent: *` con `Allow: /`, sin reglas por bot. Cada bot que respeta robots.txt tiene acceso a lo que le corresponde:

| Bot | Para qué sirve | Estado |
| --- | --- | --- |
| Googlebot | Google Search, AI Overviews y AI Mode | Permitido |
| OAI-SearchBot | Citas en ChatGPT Search | Permitido |
| Claude-SearchBot | Citas en las búsquedas de Claude | Permitido |
| PerplexityBot | Perplexity | Permitido |
| Applebot | Siri, Spotlight y Safari | Permitido |
| Bingbot | Bing y Copilot | Permitido |
| GPTBot | Entrenamiento de OpenAI | Permitido |
| ClaudeBot | Entrenamiento de Anthropic | Permitido |
| Google-Extended | Entrenamiento y grounding de Gemini/Vertex (no afecta a Google Search) | Permitido |
| CCBot | Common Crawl (entrenamiento) | Permitido |
| Applebot-Extended | Entrenamiento de Apple Intelligence (no afecta a Siri ni Spotlight) | Permitido |

Si no quieres que el sitio se use para entrenar modelos, puedes bloquear solo los bots de entrenamiento: `GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot` y `Applebot-Extended`. Así no pierdes visibilidad en buscadores.

## llms.txt

`frontend/public/llms.txt` está actualizado. Incluye los datos clave (zonas, plazos, mantenimiento y cómo se presupuesta), la landing nueva de CRM en ES y EN, y los casos conectados con Vestta. Google ha confirmado que no lo usa para posicionar. Se mantiene por si lo leen otros sistemas, sin esperar ningún efecto.

## Menciones de marca

- **Hay:** GitHub, LinkedIn, X y Hack The Box, enlazados con `sameAs` en Person y, desde esta pasada, también en ProfessionalService.
- **No hay:** ficha de Google Business Profile, reseñas, directorios (Sortlist, Páginas Amarillas), menciones en Reddit o YouTube, ni enlaces desde las webs de clientes.
- **Competencia** (Domain Rank de DataForSEO): geckostudio.es 57, agencianaos.com 45, sergivazquezweb.com 38, ibizaweb.eu 36 e impablo.dev sin rango. Las webs de tus clientes sí tienen rango: tierrasdeibiza.com 13, lacasadesusana.com 10 y vestta.io 4. Hoy ninguna enlaza a impablo.dev.

## Citabilidad por pasajes

- **Bien:**
  - El `lead` de cada landing.
  - El bloque "Diseñador web en Ibiza y Formentera" (unas 70 palabras: quién, zonas, en persona, plazo y mantenimiento).
  - La definición de CRM a medida.
  - Las respuestas del FAQ: autocontenidas y con dato (plazo, cómo se presupuesta, redirecciones 301 al rehacer una web).
- **Mejorable:** `/proyectos/nextlevelapps-web` está "Rastreada: actualmente sin indexar". El caso es corto y Google no lo ve distinto de la portada del proyecto. Necesita texto propio: qué problema había, qué se hizo y qué cambió. Solo puede escribirlo el propietario.

## Renderizado en servidor

Todo el contenido indexable llega en el HTML del servidor: landings, sectores, zonas, FAQ, casos y datos estructurados. Comprobado sobre la build de producción con `curl`. Solo el estado en vivo del laboratorio se pinta en el cliente, y es intencionado.

## Los 5 cambios de mayor impacto (fuera del código)

1. **Google Business Profile como negocio de área de servicio.**
   - Dirección oculta, zona Ibiza + Formentera, categoría principal "Diseñador de sitios web", web `https://impablo.dev` y los servicios de la web.
   - Pide reseña a los 3 clientes reales.
   - Es lo que alimenta el pack local y las recomendaciones de ChatGPT.
2. **Crédito con enlace en las webs de clientes que controlas**:
   - tierrasdeibiza.com, postproducciones.com y lacasadesusana.com (cuando se publique) → `/diseno-web-ibiza`.
   - vestta.io y brisaops.com → `/crm-a-medida` o `/desarrollo-software-a-medida`.
   - Basta con un "Diseño y desarrollo: Pablo Diez" en el pie, `dofollow`.
3. **Corregir la redirección `http://` → `https://`, que hoy es un 307 temporal.**
   - El cuerpo "Temporary Redirect" indica que la responde Traefik (Coolify).
   - Activa "Always Use HTTPS" en Cloudflare (responde 301 en el borde) o marca la redirección como permanente en Coolify.
   - La de `www` → apex ya es 301.
4. **Directorios con autoridad en el sector:** Sortlist, que ya aparece citado en el AI Overview de "diseño web ibiza", y Páginas Amarillas. En todos, con el mismo nombre, la misma zona y el mismo enlace que en GBP.
5. **Indexación tras el despliegue:**
   - Pedir indexación en GSC de `/crm-a-medida`, `/en/custom-crm`, `/diseno-web-ibiza` y `/en/web-design-ibiza`.
   - Enviar esas URLs a Bing por su API (cupo de 100 al día).
   - Reescribir el caso de NextLevelApps.

## Datos estructurados

Ya presentes:
- Person, WebSite y WebPage.
- ProfessionalService/LocalBusiness con:
  - `areaServed`: Ibiza, los cinco municipios, Formentera y España;
  - `hasOfferCatalog` con los 4 servicios y sus URLs;
  - `sameAs` e idiomas.
- Service + BreadcrumbList en cada landing; en diseño web, `areaServed` incluye los municipios.
- CreativeWork + BreadcrumbList en cada caso de estudio.
- FAQPage solo donde el FAQ es visible: diseño web con 8 preguntas, CRM con 5.
- ProfilePage en "Sobre mí" y ContactPage en "Contacto".

Pendiente:
- Cuando exista la ficha de Google, añadir su URL de Maps al `sameAs` del negocio.
- `telephone` solo si decides publicarlo.
- **No añadir `aggregateRating`** con reseñas propias. Google no muestra reseñas autodeclaradas de un LocalBusiness, y no hay reseñas que mostrar.

## Cambios aplicados en esta pasada (pendientes de desplegar)

- **Landing nueva `/crm-a-medida` (`/en/custom-crm`)** para la consulta "crm a medida" (~40/mes), que hoy cae en la página de software:
  - definición, para quién es, qué incluye (con base en Vestta) y proceso;
  - 5 preguntas frecuentes y Vestta como prueba.
- **`/diseno-web-ibiza`:**
  - El título y la descripción cubren "diseñador web ibiza".
  - Sección nueva "Diseñador web en Ibiza y Formentera", con las zonas en las que hay reuniones en persona y cuatro sectores de la isla. Inmobiliarias y productoras enlazan a sus casos.
  - El FAQ pasa de 5 a 8 preguntas: plazos, precio, rehacer una web sin perder Google, mantenimiento y reuniones en persona.
  - La versión inglesa lleva los mismos cambios.
- **Home:** el H1 ya no repite el texto dos veces en el DOM. Se usa `aria-label` para los lectores de pantalla.
- **Casos de estudio:**
  - Título de búsqueda descriptivo; por ejemplo, "Vestta: CRM inmobiliario a medida con IA" en vez de "Vestta CRM · SaaS".
  - La ficha enlaza al servicio que demuestra.
- **Pie de página:** enlaza las 4 landings, incluido CRM a medida.
- **Software a medida:** enlace contextual a CRM a medida.
- **"Sobre mí":** el título apunta a "programador freelance en Ibiza".
- **ProfessionalService:** zonas, catálogo de servicios y `sameAs`.
- **Documentación:** `llms.txt`, `AGENTS.md` y `PRODUCT.md` actualizados con el mapa de palabras clave y los datos confirmados.
