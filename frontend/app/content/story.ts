import type { TagTone } from '~/utils/sheet'

/**
 * The owner's story, in their own words: told whole on its own page (/mi-historia)
 * and summarised on About as a builder's log. Each entry is an age or a year with
 * its tag, the owner's paragraphs, what it left behind (spec rows) and, when it
 * shipped something, the window of that work. Excerpts and pull quotes are the
 * owner's own sentences (the generator checked them against the paragraphs).
 *
 * The Spanish text is the owner's final version (2026-12-07), kept word for word:
 * change it only when the owner does. The English is a faithful translation of it.
 * The spec rows hold facts the owner confirmed or the site already publishes.
 * Never add a fact that is not true; never add years-of-experience claims
 * (PRODUCT.md › Evidence on Hand).
 */
type Localized = Record<'es' | 'en', string>
type LocalizedRows = Record<'es' | 'en', { k: string, v: string[] }[]>

export interface StoryChapter {
  /** The large mark beside the entry: an age or a year. */
  mark: string | Localized
  /** Set under an age ("años"). */
  unit?: Localized
  /** What the entry is about, on the brandboard tag; the tones run from outline (the start) to tally (now). */
  tag: Localized
  tone: TagTone
  title: Localized
  /** The owner's paragraphs. */
  body: Record<'es' | 'en', string[]>
  /** What the entry left behind: places, courses, repositories, shipped work. */
  spec: LocalizedRows
  /** One or two of the owner's sentences, word for word, for the summary on About. */
  excerpt: Localized
  /** One of the owner's sentences set as a pull quote on the story page, after paragraph `after`. */
  quote?: { after: number } & Localized
  /** The window of the work the entry shipped (a recording in /public/media), with its caption on the story page. */
  window?: { media: string, label: string, status: Localized, caption?: Localized }
}

/** The story page's headline and dek, and the day the owner signed the text off. */
export const STORY_ARTICLE = {
  headline: { es: 'Del ordenador de mi tía a construir de forma segura.', en: 'From my aunt’s computer to building securely.' } as Localized,
  dek: {
    es: 'Contada por mí: de trastear con todo lo que encontraba por casa al hacking, la FP, unas prácticas en el Ayuntamiento de Eivissa y lo que hoy construyo por mi cuenta.',
    en: 'In my own words: from tinkering with everything I could find at home to hacking, vocational school, an internship at Ibiza Town Council and what I build on my own today.',
  } as Localized,
  published: '2026-12-07',
}

/** The owner's sign-off, set after the last entry. */
export const STORY_SIGN: Localized = { es: 'Mi vida.', en: 'My life.' }

const YEARS: Localized = { es: 'años', en: 'years old' }
const LIVE: Localized = { es: 'En producción', en: 'In production' }

export const STORY: StoryChapter[] = [
  {
    mark: '6',
    unit: YEARS,
    tag: { es: 'Ordenadores', en: 'Computers' },
    tone: 'line',
    title: { es: 'Mi primer ordenador.', en: 'My first computer.' },
    body: {
      es: [
        'Me llamo Pablo Diez. Desde muy pequeño tuve una figura paterna que me introdujo en el mundo de la tecnología. Desde que tengo uso de razón he trasteado con componentes, ordenadores o cualquier aparato electrónico que encontraba por casa. A día de hoy estoy seguro de que habré roto una infinidad de dispositivos en casa, pero también sé que mis padres no lo veían como «el niño rompiendo cosas»: lo veían como alguien que estaba experimentando y aprendiendo.',
        'A los 6 años experimenté con mi primer ordenador. Era de mi tía, que decía que ya no funcionaba; yo no quise creérmelo y conseguí hacerlo funcionar. Como «premio» por haberlo arreglado, me lo regalaron. No era gran cosa: un Windows, exactamente un Windows XP.',
        'Desde ese momento empecé a adentrarme en el mundo de internet, que, como todo, tiene su parte buena y su parte mala. Yo solo era un niño, e hice lo que haría cualquier niño con un ordenador: disfrutar.',
        'Con el tiempo aprendí lo que era «buscarme la vida» para solucionar cosas que la gente de mi alrededor no sabía contestarme. Avanzaba rápido para ser un niño: descubrí que podía encontrar la solución a cualquier problema con un par de búsquedas, porque, por aquel entonces, los problemas con los que me topaba ya los había resuelto alguien y los había publicado en algún foro.',
        'Con los años me di cuenta de que la solución a los problemas con los que me topaba ya no era tan fácil de encontrar, y eso me hizo entender que podía ser yo quien fuese la «salvación» de otra persona.',
      ],
      en: [
        'My name is Pablo Diez. From a very young age I had a father figure who introduced me to the world of technology. For as long as I can remember I have tinkered with components, computers or any electronic device I could find around the house. To this day I am sure I must have broken countless devices at home, but I also know my parents never saw it as “the kid breaking things”: they saw someone who was experimenting and learning.',
        'At 6 I experimented with my first computer. It was my aunt’s, and she said it no longer worked; I refused to believe it and got it running. As a “reward” for fixing it, they gave it to me. It was nothing special: a Windows machine, Windows XP to be exact.',
        'From that moment I started finding my way into the internet, which, like everything, has its good side and its bad side. I was just a kid, and I did what any kid with a computer would do: enjoy it.',
        'Over time I learnt what it meant to “figure things out on my own” to solve things the people around me couldn’t answer. I moved fast for a kid: I found I could solve any problem with a couple of searches, because back then the problems I ran into had already been solved by someone and posted on some forum.',
        'Over the years I realised the solutions to the problems I ran into were no longer so easy to find, and that made me see that I could be someone else’s “lifeline”.',
      ],
    },
    spec: {
      es: [{ k: 'Primer equipo', v: ['Windows XP, el ordenador de mi tía'] }, { k: 'Aprendí', v: ['Buscando en foros'] }],
      en: [{ k: 'First machine', v: ['Windows XP, my aunt’s computer'] }, { k: 'Learnt', v: ['Searching forums'] }],
    },
    excerpt: { es: 'Era de mi tía, que decía que ya no funcionaba; yo no quise creérmelo y conseguí hacerlo funcionar. Como «premio» por haberlo arreglado, me lo regalaron.', en: 'It was my aunt’s, and she said it no longer worked; I refused to believe it and got it running. As a “reward” for fixing it, they gave it to me.' },
    quote: { after: 2, es: 'Podía ser yo quien fuese la «salvación» de otra persona.', en: 'I could be someone else’s “lifeline”.' },
  },
  {
    mark: '11',
    unit: YEARS,
    tag: { es: 'Móviles', en: 'Phones' },
    tone: 'line',
    title: { es: 'Del ordenador al móvil.', en: 'From computers to phones.' },
    body: {
      es: [
        'A los 11 años di el salto a los móviles y los smartwatches, algo que entonces me parecía súper complejo y delicado. Como cualquiera, empecé siguiendo al pie de la letra vídeos de YouTube.',
        'Hasta los 15 años esas fueron mis dos principales habilidades. Tenía un repertorio de herramientas de todo tipo, desde microdestornilladores hasta pulseras antiestáticas (totalmente necesarias para los ordenadores antiguos, por cierto).',
      ],
      en: [
        'At 11 I made the jump to phones and smartwatches, which back then seemed super complex and delicate to me. Like anyone, I started by following YouTube videos to the letter.',
        'Until I was 15, those were my two main skills. I had a collection of tools of every kind, from precision screwdrivers to anti-static wristbands (absolutely essential for old computers, by the way).',
      ],
    },
    spec: {
      es: [{ k: 'Reparo', v: ['Móviles', 'Smartwatches', 'Ordenadores'] }, { k: 'Para', v: ['Amigos', 'Familia', 'Gente de Ibiza que llega por el boca a boca'] }],
      en: [{ k: 'Repairs', v: ['Phones', 'Smartwatches', 'Computers'] }, { k: 'For', v: ['Friends', 'Family', 'People in Ibiza who hear by word of mouth'] }],
    },
    excerpt: { es: 'A los 11 años di el salto a los móviles y los smartwatches, algo que entonces me parecía súper complejo y delicado. Como cualquiera, empecé siguiendo al pie de la letra vídeos de YouTube.', en: 'At 11 I made the jump to phones and smartwatches, which back then seemed super complex and delicate to me. Like anyone, I started by following YouTube videos to the letter.' },
  },
  {
    mark: '15',
    unit: YEARS,
    tag: { es: 'Hacking', en: 'Hacking' },
    tone: 'paper',
    title: { es: 'El camino del hacking.', en: 'The hacking path.' },
    body: {
      es: [
        'Los 15 fueron el punto en el que, como muchos jóvenes, te preguntas qué hacer con tu vida. En realidad no me atraía dedicarme a reparar ordenadores o móviles y, después de pensarlo mucho, al acabar 4.º de la ESO decidí ir por el camino del hacking.',
        'Al principio, aprender hacking se me iba un poco de las manos: no encontraba buen material ni contenido de calidad actualizado. Hasta que di con el canal de S4vitar (Marcelo Vázquez), que por entonces no tenía ninguna plataforma de cursos: solo su canal de YouTube y sus directos.',
      ],
      en: [
        'Fifteen was the point where, like many young people, you ask yourself what to do with your life. Repairing computers or phones didn’t really appeal to me as a career and, after a lot of thought, when I finished secondary school I decided to go down the hacking path.',
        'At first, learning hacking got a bit out of hand: I couldn’t find good material or quality, up-to-date content. Until I came across the channel of S4vitar (Marcelo Vázquez), who back then had no course platform at all: just his YouTube channel and his live streams.',
      ],
    },
    spec: {
      es: [{ k: 'Decido', v: ['Hacking, al acabar 4.º de la ESO'] }, { k: 'Aprendo con', v: ['El canal de S4vitar'] }],
      en: [{ k: 'Decided', v: ['Hacking, after secondary school'] }, { k: 'Learnt with', v: ['S4vitar’s channel'] }],
    },
    excerpt: { es: 'En realidad no me atraía dedicarme a reparar ordenadores o móviles y, después de pensarlo mucho, al acabar 4.º de la ESO decidí ir por el camino del hacking.', en: 'Repairing computers or phones didn’t really appeal to me as a career and, after a lot of thought, when I finished secondary school I decided to go down the hacking path.' },
  },
  {
    mark: '2023',
    tag: { es: 'Programación', en: 'Programming' },
    tone: 'paper',
    title: { es: 'La pared de la programación.', en: 'The programming wall.' },
    body: {
      es: [
        'En el camino de aprender hacking me topé con una pared bastante alta: la programación. Para ser un buen destructor, la mejor base era ser un buen constructor: llegar a saber cómo está hecho algo para identificar sus posibles puntos de entrada.',
        'Nate Gentile era (y es) un creador al que seguía desde hacía tiempo, y no mucho antes había creado Mastermind (mastermind.ac), su academia. Mastermind ocupa un lugar sagrado en mis recuerdos: dejando un poco de lado el hacking (todavía no tenía nivel para los CTF), me adentré en la programación con su curso de Python, súper completo, detallado, con ejercicios en cada capítulo y muy interactivo.',
        'Ese curso coincidió con el inicio del Grado Medio en Sistemas Microinformáticos y Redes, en el IES Sa Colomina, que empecé al acabar 4.º. El grado se me hizo muy sencillo; tanto, que pedí hacer la prueba de acceso a grado superior, pero me dijeron que hasta los 19 no podía. Así que aproveché las horas a mi manera: como la clase me resultaba sencilla, mientras tanto yo iba avanzando con el curso de Python.',
        'Al acabar el curso empecé a juntar aficiones, programación y ciberseguridad, y creé un escáner de puertos, servicios y vulnerabilidades que no necesitaba el binario de Nmap. Encontré un repositorio desactualizado llamado «nmap_vscan», lo pasé a Python 3, lo arreglé y lo publiqué en PyPI para poder usarlo en mi escáner.',
        'Con las bases de programación asentadas, me metí de lleno en el mundo del hacking, desde Metasploitable hasta Hack The Box. Pero, como te imaginarás, no fue de un salto: pasé por el curso de S4vitar en Mastermind, por su contenido público en YouTube y sus directos, y por su propia plataforma, Hack4u.',
      ],
      en: [
        'On the way to learning hacking I hit a pretty high wall: programming. To be a good destroyer, the best foundation was being a good builder: getting to know how something is made in order to spot its possible entry points.',
        'Nate Gentile was (and still is) a creator I had followed for a long time, and not long before he had founded Mastermind (mastermind.ac), his academy. Mastermind holds a sacred place in my memories: setting hacking aside for a while (I wasn’t at CTF level yet), I got into programming with its Python course, super complete, detailed, with exercises in every chapter and very interactive.',
        'That course coincided with the start of my vocational degree in Microcomputer Systems and Networks at IES Sa Colomina, which I began after finishing secondary school. The degree felt very easy to me; so easy that I asked to sit the entrance exam for the higher-level degree, but they told me I couldn’t until I was 19. So I made use of the hours my own way: since the classes were easy for me, I kept working through the Python course in the meantime.',
        'When I finished the course I started combining my hobbies, programming and cybersecurity, and built a port, service and vulnerability scanner that didn’t need the Nmap binary. I found an outdated repository called “nmap_vscan”, ported it to Python 3, fixed it and published it on PyPI so I could use it in my scanner.',
        'With the programming basics in place, I threw myself fully into hacking, from Metasploitable to Hack The Box. But, as you can imagine, it didn’t happen in one leap: I went through S4vitar’s course on Mastermind, his public content on YouTube and his live streams, and his own platform, Hack4u.',
      ],
    },
    spec: {
      es: [{ k: 'Grado', v: ['Sistemas Microinformáticos y Redes, IES Sa Colomina'] }, { k: 'Cursos', v: ['Python', 'Hacking ético, con Mastermind'] }, { k: 'Publico', v: ['Escáner de puertos', 'nmap_vscan en PyPI', 'SecurEntry'] }],
      en: [{ k: 'Degree', v: ['Microcomputer Systems and Networks, IES Sa Colomina'] }, { k: 'Courses', v: ['Python', 'Ethical hacking, with Mastermind'] }, { k: 'Published', v: ['Port scanner', 'nmap_vscan on PyPI', 'SecurEntry'] }],
    },
    excerpt: { es: 'En el camino de aprender hacking me topé con una pared bastante alta: la programación. Para ser un buen destructor, la mejor base era ser un buen constructor: llegar a saber cómo está hecho algo para identificar sus posibles puntos de entrada.', en: 'On the way to learning hacking I hit a pretty high wall: programming. To be a good destroyer, the best foundation was being a good builder: getting to know how something is made in order to spot its possible entry points.' },
    quote: { after: 2, es: 'Para ser un buen destructor, la mejor base era ser un buen constructor.', en: 'To be a good destroyer, the best foundation was being a good builder.' },
  },
  {
    mark: '2024',
    tag: { es: 'Prácticas', en: 'Internship' },
    tone: 'ultra',
    title: { es: 'Un profesor más.', en: 'Another teacher in the class.' },
    body: {
      es: [
        'En el segundo año del grado llegó un punto en el que era como un profesor más en la clase: un apoyo cercano para mis compañeros. Lo que de pequeño buscaba en los foros, ahora lo daba yo en persona.',
        'Las prácticas también las hice adelantadas. Mi profesor fue el único del instituto al que le permitieron algo así, y me dejó hacerlas a la par que el curso: de febrero a junio de 2024, por la mañana hacía media jornada de prácticas en el Ayuntamiento de Eivissa y, de 15:30 a 21:30, estaba en el instituto. En el Ayuntamiento me encargué del mantenimiento de sus sistemas, mejoré páginas del portal municipal y llegué a hacer una auditoría de seguridad de sus equipos Windows: por primera vez, lo que había aprendido atacando máquinas de laboratorio servía para proteger un sistema real.',
        'Con el tiempo acabé dándome cuenta de que prefería construir de forma segura antes que dedicarme a «destruir».',
      ],
      en: [
        'In the second year of the degree I reached a point where I was like another teacher in the class: someone close my classmates could lean on. What I used to look for in forums as a kid, I was now giving in person.',
        'I also did my internship early. My teacher was the only one at the school who was allowed to do something like this, and let me do it alongside the course: from February to June 2024, I spent the mornings on a half-day internship at Ibiza Town Council and, from 3:30 to 9:30 pm, I was at school. At the Town Council I looked after their systems, improved pages of the municipal portal and even carried out a security audit of their Windows machines: for the first time, what I had learnt attacking lab machines was helping protect a real system.',
        'Over time I came to realise that I preferred building securely to devoting myself to “destroying”.',
      ],
    },
    spec: {
      es: [{ k: 'Prácticas', v: ['Ayuntamiento de Eivissa, de febrero a junio'] }, { k: 'Auditoría', v: ['Dos dominios Windows'] }, { k: 'Certificado', v: ['Introducción al Hacking, Hack4u'] }, { k: 'Título', v: ['Grado Medio en Sistemas Microinformáticos y Redes'] }],
      en: [{ k: 'Internship', v: ['Ibiza Town Council, February to June'] }, { k: 'Audit', v: ['Two Windows domains'] }, { k: 'Certificate', v: ['Introduction to Hacking, Hack4u'] }, { k: 'Degree', v: ['Microcomputer Systems and Networks'] }],
    },
    excerpt: { es: 'En el segundo año del grado llegó un punto en el que era como un profesor más en la clase: un apoyo cercano para mis compañeros. Lo que de pequeño buscaba en los foros, ahora lo daba yo en persona.', en: 'In the second year of the degree I reached a point where I was like another teacher in the class: someone close my classmates could lean on. What I used to look for in forums as a kid, I was now giving in person.' },
    quote: { after: 0, es: 'Prefería construir de forma segura antes que dedicarme a «destruir».', en: 'I preferred building securely to devoting myself to “destroying”.' },
  },
  {
    mark: '2025',
    tag: { es: 'Producto', en: 'Product' },
    tone: 'oxide',
    title: { es: 'Construir de verdad.', en: 'Building for real.' },
    body: {
      es: [
        'La ocasión de hacerlo de verdad llegó cuando me tocó vivir el día a día de una inmobiliaria: demasiadas pestañas abiertas, datos repetidos y tareas que se hacían a mano porque ninguna herramienta terminaba de hablar con las demás. En mayo de 2025 empecé Vestta, el CRM que le faltaba, y hoy es una plataforma para agencias inmobiliarias que reúne clientes, propiedades, oportunidades, documentos y WhatsApp en un mismo sitio.',
      ],
      en: [
        'The chance to do it for real came when I found myself living the day-to-day of an estate agency: too many open tabs, duplicated data and tasks done by hand because no tool really talked to the others. In May 2025 I started Vestta, the CRM it was missing, and today it is a platform for estate agencies that brings clients, properties, opportunities, documents and WhatsApp together in one place.',
      ],
    },
    spec: {
      es: [{ k: 'Antes', v: ['Proyectos propios para empezar un negocio'] }, { k: 'Empiezo', v: ['Vestta CRM, en mayo'] }, { k: 'Publico', v: ['vestta.io', 'NextLevelApps'] }],
      en: [{ k: 'Before', v: ['My own projects to start a business'] }, { k: 'Started', v: ['Vestta CRM, in May'] }, { k: 'Published', v: ['vestta.io', 'NextLevelApps'] }],
    },
    excerpt: { es: 'La ocasión de hacerlo de verdad llegó cuando me tocó vivir el día a día de una inmobiliaria: demasiadas pestañas abiertas, datos repetidos y tareas que se hacían a mano porque ninguna herramienta terminaba de hablar con las demás.', en: 'The chance to do it for real came when I found myself living the day-to-day of an estate agency: too many open tabs, duplicated data and tasks done by hand because no tool really talked to the others.' },
    window: { media: 'vestta-tour', label: 'Vestta CRM', status: { es: 'En uso', en: 'In use' }, caption: { es: 'Vestta, el CRM para inmobiliarias que empecé en mayo de 2025, en uso.', en: 'Vestta, the CRM for estate agencies I started in May 2025, in use.' } },
  },
  {
    mark: { es: 'Hoy', en: 'Today' },
    tag: { es: 'Ahora', en: 'Now' },
    tone: 'tally',
    title: { es: 'Seguir escribiéndola.', en: 'Still writing it.' },
    body: {
      es: [
        'A día de hoy he hecho innumerables proyectos: gestores de contraseñas con interfaz gráfica en Python y PySimpleGUI (que en su momento era totalmente libre de usar), como SecurEntry; crackers de Wi-Fi; Nightmare Framework, un framework ofensivo en C (un RAT); páginas web, CRM... Entre las webs, las de Tierras de Ibiza, Post Producciones y NextLevelApps, y la de La Casa de Susana en camino. Y sigo aprendiendo: en 2026 aprendí Rust, y hoy la API de mi propia web está escrita en él.',
        'Y aunque a los 15 no me atraía dedicarme a reparar, hoy también arreglo ordenadores y móviles para otros, e imprimo piezas en 3D.',
        'He disfrutado cada paso y cada decisión de mi camino, porque me han llevado a ser la persona que soy hoy: con más ganas de aprender, de seguir avanzando y, sobre todo, con muchas ganas de volver a leer esta historia y seguir escribiéndola.',
      ],
      en: [
        'To date I have built countless projects: password managers with a graphical interface in Python and PySimpleGUI (which back then was completely free to use), like SecurEntry; Wi-Fi crackers; Nightmare Framework, an offensive framework in C (a RAT); websites, CRMs… Among the websites, those for Tierras de Ibiza, Post Producciones and NextLevelApps, with La Casa de Susana on its way. And I keep learning: in 2026 I learnt Rust, and today the API behind my own website is written in it.',
        'And although at 15 repairing didn’t appeal to me as a career, today I also fix computers and phones for others, and 3D print parts.',
        'I have enjoyed every step and every decision along the way, because they have made me the person I am today: keener to learn, to keep moving forward and, above all, keen to read this story again and keep writing it.',
      ],
    },
    spec: {
      es: [{ k: 'Trabajo', v: ['Por cuenta propia, como autónomo'] }, { k: 'Publico', v: ['Tierras de Ibiza', 'Post Producciones', 'Esta web'] }, { k: 'En camino', v: ['La Casa de Susana'] }, { k: 'Aprendo', v: ['Rust'] }],
      en: [{ k: 'Work', v: ['Self-employed, on my own account'] }, { k: 'Published', v: ['Tierras de Ibiza', 'Post Producciones', 'This site'] }, { k: 'On its way', v: ['La Casa de Susana'] }, { k: 'Learning', v: ['Rust'] }],
    },
    excerpt: { es: 'Y sigo aprendiendo: en 2026 aprendí Rust, y hoy la API de mi propia web está escrita en él.', en: 'And I keep learning: in 2026 I learnt Rust, and today the API behind my own website is written in it.' },
    window: { media: 'tierras', label: 'tierrasdeibiza.com', status: LIVE, caption: { es: 'Tierras de Ibiza, una de las webs que he hecho, en producción.', en: 'Tierras de Ibiza, one of the websites I have built, in production.' } },
  },
]
