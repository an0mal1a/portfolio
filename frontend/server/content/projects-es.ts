import type { ProjectTranslation } from './projects-en'

/**
 * Spanish case text newer than the copy in the database. Production seeds the database from
 * `portfolio.sql` only when it is empty, so a rewrite ships here and wins over the database.
 * Once the live database (and `portfolio.sql`) carry the same text, drop the entry.
 * Change the English translation in projects-en.ts together with it.
 */
export const PROJECTS_ES: Record<string, ProjectTranslation> = {
  'nextlevelapps-web': {
    tagline: 'La web del estudio que monté con otro desarrollador para buscar clientes en Ibiza, y lo que aprendí cuando no llegaron.',
    content_html: '<div><p><em>nota personal / primer proyecto en equipo</em></p>'
      + '<h2>Dos desarrolladores buscando clientes en Ibiza</h2>'
      + '<p>NextLevelApps fue la primera vez que trabajé en equipo con un amigo desarrollador: él se encargaba del frontend y yo del backend. La idea era ofrecer webs y aplicaciones a negocios de Ibiza y conseguir los primeros clientes escribiéndoles directamente por correo.</p>'
      + '<p>Antes de escribir a nadie necesitábamos un sitio al que enviarles: una web que explicara qué hacíamos sin palabras grandes. Servicios, proyectos, equipo y contacto, con una jerarquía clara para que quien llegara por primera vez entendiera en qué podíamos ayudarle.</p>'
      + '<h2>La web</h2>'
      + '<p>La planteamos como la presentación de un estudio pequeño, no como un catálogo infinito: una portada que orienta, páginas propias para servicios y proyectos, y la parte legal integrada sin que parezca otro producto.</p>'
      + '<ul><li>Componentes reutilizables, para no mantener cinco versiones de cada botón.</li><li>Rutas independientes para servicios, proyectos, equipo y páginas legales.</li><li>Diseño responsive desde el primer bloque, no arreglado al final.</li><li>Animaciones pequeñas y analítica ligera para saber si la página cumplía.</li></ul>'
      + '<p>Está hecha con Vue 3, Vite y Tailwind, pensada para crecer cuando llegara el siguiente servicio o proyecto.</p>'
      + '<h2>Por qué no siguió</h2>'
      + '<p>Los correos en frío no trajeron clientes. Visto con perspectiva, un estudio sin trabajos publicados ni nadie que lo recomendara era difícil de elegir, por cuidada que estuviera la web. Además, ninguno de los dos estaba dado de alta para facturar, así que no habríamos podido aceptar un encargo sin resolver eso antes. Al final lo dejamos.</p>'
      + '<blockquote>Una web bien hecha no trae clientes por sí sola: la confianza se gana fuera de ella.</blockquote>'
      + '<h2>Lo que me llevé</h2>'
      + '<p>Aprendí a repartir el trabajo con otra persona, a acordar cómo construir antes de empezar y que conseguir clientes es un oficio aparte. Por eso hoy trabajo como autónomo con mi propio nombre, enseño trabajos reales y me reúno en persona con los negocios de la isla.</p></div>',
  },
}
