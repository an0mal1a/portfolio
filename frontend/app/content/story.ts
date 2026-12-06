/**
 * The owner's story on About, one chapter per year, in first person.
 *
 * DRAFT: every chapter below is assembled only from facts already published on the
 * site (credentials.ts, the case studies and their dates in the database). The owner
 * is writing the real text: replace `intro` and each chapter's `title` and `body`
 * here, in both languages. Never add a fact that is not true; never add
 * years-of-experience claims (PRODUCT.md › Evidence on Hand).
 */
type Localized = Record<'es' | 'en', string>

export interface StoryChapter {
  /** The year, shown large beside the chapter. */
  year: string
  title: Localized
  body: Localized
}

/** Optional opening paragraph in the owner's words; hidden while empty. */
export const STORY_INTRO: Localized = { es: '', en: '' }

export const STORY: StoryChapter[] = [
  {
    year: '2022',
    title: { es: 'Empecé por las máquinas.', en: 'I started with the machines.' },
    body: {
      es: 'Entro en el Grado Medio en Sistemas Microinformáticos y Redes del IES Sa Colomina: montar y mantener equipos, sistemas operativos y redes. Ahí aprendo que debajo de cada aplicación hay una máquina, y alguien que la mantiene.',
      en: 'I start the vocational degree in microcomputer systems and networks at IES Sa Colomina: building and maintaining computers, operating systems and networks. That is where I learn that under every application there is a machine, and someone who looks after it.',
    },
  },
  {
    year: '2023',
    title: { es: 'Primero, cómo se protege.', en: 'First, how to protect it.' },
    body: {
      es: 'En febrero saco mi primer certificado, sobre cómo protegerse en la red, y en marzo aprendo Python. Tres semanas después subo a GitHub un escáner de puertos, el repositorio público más antiguo que conservo. Ese año empiezo SecurEntry, un gestor de contraseñas, y en octubre Nightmare Framework, un framework de C2 para laboratorios de pentesting.',
      en: 'In February I earn my first certificate, on staying safe online, and in March I learn Python. Three weeks later I push a port scanner to GitHub, the oldest public repository I still keep. That year I start SecurEntry, a password manager, and in October Nightmare Framework, a C2 framework for pentesting labs.',
    },
  },
  {
    year: '2024',
    title: { es: 'Aprender cómo se rompe.', en: 'Learning how it breaks.' },
    body: {
      es: 'Termino Introducción al Hacking de Hack4u: el OWASP Top 10 explotado a mano, escalada de privilegios y máquinas resueltas de principio a fin. Es lo que más cambió mi forma de programar. De febrero a junio hago las prácticas en el Ayuntamiento de Eivissa: sus sistemas, el portal municipal y una auditoría de seguridad de sus equipos Windows.',
      en: 'I complete Hack4u\'s Introduction to Hacking: the OWASP Top 10 exploited by hand, privilege escalation and machines solved end to end. It is what changed how I write code the most. From February to June I intern at Ibiza Town Council: its systems, the municipal portal and a security audit of its Windows machines.',
    },
  },
  {
    year: '2025',
    title: { es: 'Dentro de una inmobiliaria.', en: 'Inside an estate agency.' },
    body: {
      es: 'Vivo el día a día de una inmobiliaria: demasiadas pestañas, datos repetidos y tareas a mano. En mayo empiezo Vestta, el CRM que le faltaba. En octubre publico la web de Vestta y la de NextLevelApps.',
      en: 'I live the day-to-day of an estate agency: too many tabs, duplicated data and manual chores. In May I start Vestta, the CRM it was missing. In October I publish the Vestta website and NextLevelApps\'.',
    },
  },
  {
    year: '2026',
    title: { es: 'En producción.', en: 'In production.' },
    body: {
      es: 'Aprendo Rust y, menos de un mes después, abro mi primer repositorio en él; hoy la API de esta web está escrita en Rust. Publico la web de Tierras de Ibiza, conectada con Vestta, y la de Post Producciones, y La Casa de Susana está en camino.',
      en: 'I learn Rust and, less than a month later, open my first repository in it; today the API behind this site is written in Rust. I publish the Tierras de Ibiza website, connected to Vestta, and Post Producciones\', and La Casa de Susana is on its way.',
    },
  },
]
