# Lo que te toca para posicionar impablo.dev

**Actualizado el 3 de diciembre de 2026.** Fuentes:
- Search Console (18 nov – 2 dic), cruzado por consulta y página;
- volúmenes de DataForSEO (España);
- tu ficha de Google, abierta en Chrome.

> **Resumen.** Cada búsqueda ya cae en la página correcta, pero en las posiciones 60–85. Eso ya no se arregla con más texto en la web: Google todavía no se fía del dominio. Ahora lo mueven tres cosas: **la ficha de Google completa, las reseñas y los enlaces desde otros sitios.** La ficha ya está casi completa. Lo que queda es sobre todo reseñas y enlaces.

---

## ✅ Hecho

| Qué | Quién |
| --- | --- |
| Ficha de Google: zona de servicio, descripción con "desarrollador web", servicios, web con parámetros, horario de 9:30 a 21:00 y logo | Tú |
| Primera publicación en la ficha (Tierras de Ibiza) | Tú |
| Enlace de reseñas enviado a Tierras de Ibiza y Post Producciones | Tú |
| Indexación pedida en Search Console | Tú |
| `http://` → `https://` con **301** (Cloudflare). Comprobado | Tú |
| Bing Places, importado de Google | Tú |
| Apple Business Connect: alta enviada y logo | Tú |
| YouTube: logo, descripción y enlace del canal | Tú |
| Crédito con enlace en postproducciones.com, tierrasdeibiza.com y vestta.io | Yo |
| Web publicada (`0bfc5df`): teléfono, ficha de Google y perfiles en los datos estructurados, textos por búsqueda, NextLevelApps reescrito y self-debrid → GitHub. El despliegue dejó la web 44 s sin servicio | Yo |

---

## 1. Pendiente en la ficha de Google

> **Revisada en Maps el 3 de diciembre (sin iniciar sesión).** Se ven bien la publicación de Tierras, la web, el teléfono, el horario, 10 fotos y los 4 vídeos. Fallan dos cosas: la cabecera y la zona de servicio.

- [x] **Portada (urgente):** ahora la cabecera de la ficha es el primer fotograma del vídeo de Vestta, recortado justo en las fotos de un piso. Quien te busca ve algo que parece una inmobiliaria.
  - La foto `10-portada-google-bing.jpg` ya está subida, pero como foto normal.
  - Márcala como **foto de portada**: *Editar perfil → Fotos → Portada*.
  - Google puede tardar unos días en cambiar la cabecera, y aun así decide él qué foto enseña.
  - Tu banner `09-portada-custom.png` no sirve como portada: Google la recorta a 16:9 y se perdería el texto. En cambio, mide exactamente lo que pide LinkedIn (1584×396): úsalo allí como banner.
- [x] **Zona de servicio:** Maps sigue marcando **solo Formentera**; Ibiza no aparece.
  - Mira en el editor si el cambio está "en revisión".
  - Si ya está aprobado y sigue igual, pon los municipios uno a uno: Eivissa, Sant Josep de sa Talaia, Sant Antoni de Portmany, Santa Eulària des Riu, Sant Joan de Labritja y Formentera.
- [x] **Foto de Post Producciones:** la que subí es un fotograma de su película (una mujer con una pipeta). Fuera de contexto parece la foto de un laboratorio.
  - Cámbiala por `05b-trabajo-post-producciones-web.jpg`, una captura en la que se ve la web.
- [ ] **Reseñas:** cuando lleguen, responde a cada una en unos días.
  - Si alguien de Vestta puede dejar otra, mejor: con 3–5 reseñas entras en el pack de Maps.
  - No ofrezcas nada a cambio ni escribas el texto por ellos.
- [x] **Publicaciones:** una con cada proyecto nuevo o, como mínimo, una al mes.
- [ ] **Fotos reales** (tú trabajando, una reunión, una web en un móvil real): cuando las tengas. Mejor en horizontal y de 1600×1040 o más, así sirven también para Apple.

---

## 2. Bing y Apple

### Bing Places

- **El UTM no se puede cambiar:** el teléfono importado no pasa la validación de Bing. Déjalo así.
  - Umami seguirá distinguiendo esas visitas: aunque el parámetro diga `google`, la procedencia que registra es bing.com.
  - Si algún día quieres arreglarlo, prueba a escribir el teléfono como `+34679785746` (sin espacios) y guarda los dos cambios a la vez.
- [x] **Portada:** la misma que en Google, `10-portada-google-bing.jpg`.

### Apple Business Connect

- [x] **Portada:** `ficha-google/11-portada-apple.jpg` (2400×1500). Es una foto real sin texto, que es lo que pide Apple.
  - Maps la recorta en panorámico desde el centro, y así te corta el pelo.
  - En el editor de Apple, **sube el encuadre** hasta que la franja quede entre la frente y los hombros.
- **Fotos:** nada de momento. Apple solo acepta fotos reales; las subirás cuando las tengas.

---

## 3. Enlaces y directorios (poco a poco)

Usa **los mismos datos en todos**:

| Dato | Valor |
| --- | --- |
| Nombre | Pablo Diez |
| Web | `https://impablo.dev` |
| Teléfono | +34 679 78 57 46 |
| Zona | Ibiza y Formentera |
| Descripción corta | *Desarrollador web y de software en Ibiza. Webs a medida, CRMs y automatizaciones para negocios de Ibiza y Formentera.* |

1. [x] Bing Places
2. [x] Apple Business Connect: falta la portada
3. [x] **Sortlist:** <https://www.sortlist.es>. Ya sale citado en la respuesta de IA de Google para "diseño web ibiza".
4. [ ] **Páginas Amarillas:** <https://www.paginasamarillas.es>
5. [ ] **Malt:** <https://www.malt.es>
6. [ ] **Hotfrog:** <https://www.hotfrog.es>
7. [ ] **Made with Vue.js:** <https://madewithvuejs.com/submit>
8. [ ] **Galerías de diseño:** <https://httpster.net> y <https://bestwebsite.gallery>
9. [ ] **Behance y Dribbble:** un proyecto por cliente, con enlace al caso de estudio.
10. [ ] **Prensa local** (Diario de Ibiza, Periódico de Ibiza, Noudiari), con la historia de Vestta, un CRM hecho en Ibiza. Es el enlace que más vale.

---

## 4. YouTube

Todo está en **[`ficha-google/youtube/`](ficha-google/youtube/)**. Lee primero `LEEME-YOUTUBE.md`, que trae:

- **El banner del canal:** el tuyo, encajado en la zona que YouTube muestra en ordenador, móvil y tele.
- **El texto completo de la descripción del canal.**
- **4 vídeos listos para subir:** Tierras de Ibiza, Post Producciones, Vestta CRM y Vestta.io. Cada uno con su miniatura, título, descripción y etiquetas para copiar y pegar.
- **5 ideas de vídeos con tu voz.** Son los que de verdad traen visitas.

Cuando lo tengas, **pásame la URL del canal** y lo añado a la web.

> **Hecho (3 dic):** canal "Pablo Diez" en **`youtube.com/@impablodev`**, con los 4 vídeos publicados.
> - El identificador antiguo, `@an0mal1a.`, redirige durante unos días y después se libera. No lo uses en ningún sitio.
> - `@an0mal1a`, sin punto, es el canal de otra persona.

---

## 5. Perfiles

- **Instagram:** la bio "Backend developer y ciberseguridad en Ibiza" y el enlace a impablo.dev están bien. Si algún día quieres que coincida con la ficha, sería "Desarrollador web, backend y ciberseguridad en Ibiza". Es opcional.
- **LinkedIn:** usa `09-portada-custom.png` como banner, porque tiene justo su tamaño.

---

## 6. Calendario

| Cuándo | Qué |
| --- | --- |
| **Hoy** | Portadas en Google, Bing y Apple. Banner y descripción del canal de YouTube. |
| **Esta semana** | Subir los 4 vídeos a YouTube. Responder las reseñas que lleguen. Banner de LinkedIn. |
| **Próximas semanas** | Directorios del 3 al 10, poco a poco. Primer vídeo con voz (el de Vestta o el de precios y plazos). |
| **Cada mes** | Una publicación en la ficha. Pedirme una lectura de Search Console. |

---

## 7. Cómo sabremos si funciona

- **Ficha → Rendimiento:** búsquedas que muestran la ficha, llamadas y clics a la web.
- **Search Console:** "diseño web ibiza" debería ir bajando de la posición ~80. Nadie puede garantizar plazos. Con un dominio nuevo, el efecto de las reseñas y los enlaces suele tardar semanas en verse.
- **Umami:**
  - visitas con `utm_campaign=ficha` (Google y Bing);
  - el evento `phone_click` (toques en el teléfono desde la web).
