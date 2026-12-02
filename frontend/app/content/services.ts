import type { ProjectType } from '#shared/types/api'

export type ServiceId = 'web-design' | 'custom-software' | 'custom-crm' | 'ai-automation'
type Locale = 'es' | 'en'

/** Where the work happens and for which local businesses (owner-confirmed zones). */
export interface ServiceLocal {
  title: string
  /** Self-contained answer: who, where, how long, what comes after. */
  lead: string
  /** Zones covered in person. */
  zones: string[]
  zonesLabel: string
  sectors: { title: string, body: string, proof?: string[] }[]
}

export interface ServiceContent {
  id: ServiceId
  projectTypes: ProjectType[]
  /** Projects of another type that also prove this service. */
  alsoSlugs?: string[]
  /** Short name used in the home index and nav. */
  name: string
  /** One sentence for the home index row. */
  pitch: string
  /** Mono list of what is included. */
  includes: string[]
  /** What the service delivers, one short claim each (no prices, no results). */
  deliverables: { title: string, body: string }[]
  seo: { title: string, description: string }
  h1: string
  lead: string
  /** Who this is for, in their words. `more` links the landing that goes deeper. */
  forWhom: { title: string, body: string, more?: { to: ServiceId, label: string } }[]
  /** How the work goes, step by step. */
  steps: { title: string, body: string }[]
  faq: { q: string, a: string }[]
  workTitle: string
  /** Project to lead the landing with, when it has an image. */
  heroSlug?: string
  local?: ServiceLocal
}

/** Municipalities of Ibiza plus Formentera, where the owner meets clients in person. */
export const ZONES = ['Eivissa', 'Sant Antoni de Portmany', 'Santa Eulària des Riu', 'Sant Josep de sa Talaia', 'Sant Joan de Labritja', 'Formentera']

const es: Record<ServiceId, ServiceContent> = {
  'web-design': {
    id: 'web-design',
    projectTypes: ['web'],
    heroSlug: 'tierradeibiza-web',
    name: 'Diseño web en Ibiza',
    pitch: 'Webs rápidas y claras que explican lo que haces y convierten visitas en contactos.',
    includes: ['Diseño a medida', 'Nuxt / Vue', 'SEO local', 'Formularios y reservas', 'ES / EN'],
    deliverables: [
      { title: 'Diseño a medida', body: 'Sin plantillas ni constructores: la estructura sale de tu negocio y de lo que buscan tus clientes, y el diseño, de tu marca.' },
      { title: 'Rápida en el móvil', body: 'Páginas renderizadas en servidor, imágenes optimizadas y el mínimo JavaScript, para que cargue rápido también con datos móviles.' },
      { title: 'SEO local desde el primer día', body: 'Títulos, descripciones, datos estructurados y alta en Google Search Console, con cada servicio en su propia página.' },
      { title: 'Formularios que llegan', body: 'Contacto, presupuestos o reservas que llegan a tu email o a tu sistema, con protección contra spam.' },
      { title: 'Español e inglés de verdad', body: 'Cada idioma con sus propias URLs y textos escritos para su público, no traducidos a máquina.' },
    ],
    seo: {
      title: 'Diseño web en Ibiza · Diseñador web a medida | Pablo Diez',
      description: 'Diseñador web en Ibiza y Formentera: diseño y desarrollo de páginas web a medida, rápidas y en español e inglés, publicadas en 2 a 4 semanas y pensadas para traer clientes desde Google.',
    },
    h1: 'Diseño web en Ibiza, hecho a medida y pensado para traer clientes.',
    lead: 'Diseño y programo la página web de tu negocio desde cero: sin plantillas ni constructores, rápida en el móvil, en español e inglés y preparada para que te encuentren en Google cuando alguien busca lo que haces en la isla.',
    forWhom: [
      { title: 'Negocios locales que quieren dejar de depender del boca a boca', body: 'Una web que explica bien qué ofreces, dónde estás y cómo contactarte, y que aparece cuando te buscan en Ibiza.' },
      { title: 'Empresas internacionales con clientes en la isla', body: 'Webs bilingües de verdad, con cada idioma escrito para su público y no traducido a máquina.' },
      { title: 'Webs que ya tienes pero no funcionan', body: 'Lentas, imposibles de editar o invisibles en Google. Empezamos por medir qué falla y lo rehacemos con criterio.' },
    ],
    steps: [
      { title: 'Conversación', body: 'Entiendo tu negocio, a quién quieres llegar y qué debe pasar cuando alguien entra en la web.' },
      { title: 'Estructura y diseño', body: 'Defino las páginas según lo que busca tu cliente en Google y diseño una identidad visual propia para ellas.' },
      { title: 'Desarrollo', body: 'Programo la web con Nuxt: carga rápida, accesible, con formularios que llegan y datos estructurados para buscadores.' },
      { title: 'Publicación y medición', body: 'Publico, conecto Google Search Console y reviso que se indexe y que los contactos lleguen.' },
    ],
    faq: [
      { q: '¿Cuánto tarda en estar lista una web?', a: 'Una web corporativa normal está publicada en 2 a 4 semanas desde la primera conversación. Si lleva catálogo conectado a un CRM, reservas o integraciones, el plazo exacto va en la propuesta por escrito antes de empezar.' },
      { q: '¿Cuánto cuesta una web en Ibiza?', a: 'Depende del alcance: páginas, idiomas, formularios e integraciones. Después de una primera conversación te envío una propuesta por escrito con qué incluye, en qué plazo y cuánto cuesta, antes de empezar nada.' },
      { q: '¿Usas WordPress o plantillas?', a: 'No. Programo cada web a medida con Nuxt (Vue). Así la web carga rápido, no arrastra plugins que mantener y el diseño es solo tuyo.' },
      { q: '¿La web estará en español e inglés?', a: 'Si tu público lo necesita, sí. Cada idioma tiene sus propias URLs y textos pensados para quien lo lee, que es también lo que Google premia.' },
      { q: '¿Me ayudas a aparecer en Google en Ibiza?', a: 'La web sale preparada para SEO local: estructura por servicios, datos estructurados, velocidad y textos que responden a lo que se busca. El posicionamiento lleva tiempo y depende también de tu ficha de Google y de tu competencia; te explico qué puedo controlar y qué no.' },
      { q: 'Ya tengo una web. ¿La puedes rehacer sin perder lo que tengo en Google?', a: 'Sí. Antes de cambiar nada reviso qué páginas te traen visitas y redirijo cada dirección antigua a su página nueva, para que Google y quien tenga guardado un enlace lleguen al sitio correcto.' },
      { q: '¿Y cuando la web ya está publicada?', a: 'Sigo contigo: ofrezco mantenimiento mensual y cambios bajo demanda cuando tu negocio los necesite. Hablas siempre con quien programó la web.' },
      { q: '¿Nos podemos ver en persona?', a: 'Sí. Vivo en Ibiza, así que con negocios de toda la isla y de Formentera nos reunimos en persona. Con empresas de fuera trabajo en remoto.' },
    ],
    workTitle: 'Webs que he diseñado y programado',
    local: {
      title: 'Diseñador web en Ibiza y Formentera.',
      lead: 'Soy Pablo Diez, diseñador y desarrollador web independiente con base en Ibiza. Trabajo con negocios de toda la isla y de Formentera, y nos reunimos en persona. Una web corporativa normal está publicada en 2 a 4 semanas desde la primera conversación, y después sigo con mantenimiento mensual o con los cambios que necesites.',
      zonesLabel: 'Zonas en las que nos vemos en persona',
      zones: ZONES,
      sectors: [
        { title: 'Inmobiliarias', body: 'Catálogo de propiedades que se actualiza solo desde tu CRM, fichas rápidas en el móvil y formularios que crean el contacto sin copiar nada a mano.', proof: ['lacasadesusana-web', 'tierradeibiza-web'] },
        { title: 'Productoras, estudios y servicios profesionales', body: 'Una web que separa a cada tipo de cliente y le lleva directo a lo que busca, como las marcas y los actores en la de Post Producciones.', proof: ['postproducciones-web'] },
        { title: 'Hostelería y restauración', body: 'Carta, horarios, ubicación y reservas claros en el móvil y en español e inglés, para que te elijan quienes viven en la isla y quienes la visitan.' },
        { title: 'Villas, alquiler vacacional y turismo', body: 'Webs bilingües con consultas y reservas directas, para que cada reserva no tenga que pasar por una plataforma y su comisión.' },
      ],
    },
  },
  'custom-software': {
    id: 'custom-software',
    projectTypes: ['saas', 'tool'],
    name: 'Software a medida',
    pitch: 'CRMs, paneles y plataformas que se adaptan a cómo trabaja tu equipo, no al revés.',
    includes: ['CRM a medida', 'Paneles internos', 'APIs', 'PostgreSQL', 'Rust / Python'],
    deliverables: [
      { title: 'Modelo de datos primero', body: 'Antes de las pantallas, defino qué datos hay, quién puede verlos y cómo se relacionan. Es lo que hace que el sistema aguante.' },
      { title: 'CRM y paneles a medida', body: 'Clientes, operaciones, agenda o inventario organizados como trabaja tu equipo, no como dicta una herramienta genérica.' },
      { title: 'APIs e integraciones', body: 'Conecto tu sistema con las herramientas que ya usas: email, WhatsApp, pasarelas de pago o servicios externos.' },
      { title: 'Permisos y seguridad', body: 'Roles y accesos definidos en el servidor, validación de cada dato y límites de peticiones en cada punto público.' },
      { title: 'Puesta en producción', body: 'Despliegue con Docker y entrega continua, con mantenimiento mensual y cambios y mejoras cuando el negocio los pida.' },
    ],
    seo: {
      title: 'Desarrollo de software a medida | CRM y plataformas a medida',
      description: 'Desarrollo de software a medida desde Ibiza: CRMs, paneles internos, APIs y plataformas SaaS construidas de principio a fin, con la seguridad pensada desde el diseño.',
    },
    h1: 'Desarrollo de software a medida para que tu negocio funcione como tú trabajas.',
    lead: 'Cuando las hojas de cálculo y las herramientas genéricas se quedan cortas, construyo el sistema que necesitas: un CRM, un panel de operaciones o una plataforma completa, de la base de datos a la interfaz.',
    forWhom: [
      { title: 'Equipos que trabajan con diez herramientas que no se hablan', body: 'Centralizo datos, procesos y permisos en un solo sistema hecho para tu flujo de trabajo.' },
      { title: 'Empresas que necesitan un CRM a medida', body: 'Clientes, oportunidades, documentos y comunicaciones modelados como los usa tu equipo, no como los impone un SaaS genérico.', more: { to: 'custom-crm', label: 'CRM a medida' } },
      { title: 'Fundadores con un producto que construir', body: 'De la idea a una primera versión en producción, con una arquitectura que aguante cuando el producto crezca.' },
    ],
    steps: [
      { title: 'Entender el proceso', body: 'Antes de programar, mapeo cómo trabaja tu equipo hoy y dónde se pierde tiempo o información.' },
      { title: 'Modelo de datos y arquitectura', body: 'Diseño la base de datos, los permisos y las integraciones. Es la parte que decide si el sistema escala.' },
      { title: 'Versiones cortas', body: 'Entrego por módulos que puedes usar pronto, en lugar de esperar meses a un sistema entero.' },
      { title: 'Producción', body: 'Despliegue con Docker, copias de seguridad, monitorización y la seguridad revisada antes de abrirlo al uso real.' },
    ],
    faq: [
      { q: '¿Por qué software a medida y no una herramienta existente?', a: 'Si una herramienta existente encaja, te lo diré. El software a medida compensa cuando tu proceso es tu ventaja, cuando pagas varias herramientas que no se integran o cuando necesitas control total sobre tus datos.' },
      { q: '¿Con qué tecnologías trabajas?', a: 'Nuxt y Vue en la interfaz; Rust (Axum) y Python (FastAPI) en el servidor; PostgreSQL y Redis para los datos; Docker para desplegar. Elijo según el problema, no por moda.' },
      { q: '¿El código es mío?', a: 'Lo acordamos por escrito antes de empezar. Lo habitual en un desarrollo a medida es que el cliente tenga el código y la infraestructura a su nombre.' },
    ],
    workTitle: 'Plataformas y herramientas que he construido',
  },
  'custom-crm': {
    id: 'custom-crm',
    projectTypes: [],
    alsoSlugs: ['vestta', 'lacasadesusana-web', 'tierradeibiza-web'],
    heroSlug: 'vestta',
    name: 'CRM a medida',
    pitch: 'Un CRM con tus clientes, tus procesos y tus integraciones, en lugar de adaptarte a uno genérico.',
    includes: ['Modelo de datos propio', 'Permisos por empresa', 'Web y WhatsApp', 'PostgreSQL', 'IA con límites'],
    deliverables: [
      { title: 'Tu proceso, no una plantilla', body: 'Clientes, oportunidades, propiedades, pedidos o lo que mueva tu negocio: las fichas, etapas y relaciones salen de cómo trabajas.' },
      { title: 'Conectado a tu web', body: 'Cada formulario crea el contacto en el CRM y tu catálogo puede publicarse desde él, como en las webs de La Casa de Susana y Tierras de Ibiza.' },
      { title: 'WhatsApp y automatizaciones', body: 'Automatizaciones y un agente de IA por WhatsApp que redacta y propone, pero solo ejecuta lo que el sistema permite y lo deja registrado.' },
      { title: 'Permisos y seguridad', body: 'Permisos por empresa, sesiones protegidas, segundo factor y cada operación trazable.' },
      { title: 'Mantenimiento y nuevos módulos', body: 'Mantenimiento mensual y nuevas funciones por módulos, cuando el negocio las pida.' },
    ],
    seo: {
      title: 'CRM a medida para empresas | Desarrollo de CRM · Pablo Diez',
      description: 'Desarrollo de CRM a medida: clientes, oportunidades, documentos, web y WhatsApp en un solo sistema hecho como trabaja tu equipo. Lo he construido para inmobiliarias con Vestta.',
    },
    h1: 'CRM a medida, hecho como trabaja tu equipo.',
    lead: 'Un CRM a medida es un sistema de gestión de clientes construido para los procesos de tu empresa, en lugar de adaptar tu forma de trabajar a un software genérico. Lo diseño y lo programo de principio a fin: base de datos, permisos, pantallas e integraciones con tu web, tu correo o WhatsApp.',
    forWhom: [
      { title: 'Equipos comerciales que viven en hojas de cálculo', body: 'Clientes, oportunidades y seguimiento en un solo sitio, con el historial de cada contacto a la vista de quien lo necesita.' },
      { title: 'Empresas con un CRM genérico que no encaja', body: 'Campos que nadie usa, etapas que no son las tuyas y una cuota por usuario que crece con el equipo.' },
      { title: 'Sectores con un proceso propio', body: 'Inmobiliarias, servicios u operaciones en las que la forma de trabajar es la ventaja y ninguna herramienta estándar la recoge.' },
    ],
    steps: [
      { title: 'Mapear tu proceso', body: 'Veo cómo entra hoy un cliente, quién lo atiende y dónde se pierde información o tiempo.' },
      { title: 'Modelo de datos y permisos', body: 'Diseño las fichas, las relaciones y quién puede ver o cambiar cada cosa. Es lo que hace que el CRM aguante.' },
      { title: 'Primer módulo en uso', body: 'Entrego por módulos, empezando por el que más tiempo ahorra, para que tu equipo lo use cuanto antes.' },
      { title: 'Integraciones y producción', body: 'Conecto la web, el correo o WhatsApp, despliego con copias de seguridad y reviso la seguridad antes del uso real.' },
    ],
    faq: [
      { q: '¿Qué es un CRM a medida?', a: 'Es un sistema de gestión de clientes programado para tu empresa: guarda tus clientes, oportunidades y comunicaciones con los campos, etapas y permisos que usa tu equipo, y se conecta con tus herramientas, en lugar de obligarte a trabajar como dicta un software genérico.' },
      { q: '¿Cuándo compensa frente a HubSpot, Salesforce u otro CRM genérico?', a: 'Cuando tu proceso no cabe en sus campos y etapas, cuando pagas varias herramientas que no se hablan o cuando la cuota por usuario crece más deprisa que el valor que te da. Si un CRM existente encaja, te lo diré.' },
      { q: '¿Cuánto cuesta un CRM a medida?', a: 'Depende de los módulos y las integraciones. Después de una primera conversación te envío una propuesta por escrito con alcance, plazos y precio, y entrego por módulos para que lo uses pronto.' },
      { q: '¿Se puede conectar con mi web y con WhatsApp?', a: 'Sí. Vestta, el CRM inmobiliario que he construido, recibe los contactos de las webs de La Casa de Susana y Tierras de Ibiza, publica el catálogo de La Casa de Susana y tiene un agente de WhatsApp con límites claros.' },
      { q: '¿Has hecho algún CRM a medida?', a: 'Sí: Vestta, un CRM inmobiliario multiempresa con propiedades, clientes, oportunidades, agenda, documentos, captación automática de anuncios y emparejamiento de compradores con el inventario. Ya está en uso, sigue creciendo y su historia está en el caso de estudio.' },
    ],
    workTitle: 'El CRM que ya está en uso',
  },
  'ai-automation': {
    id: 'ai-automation',
    projectTypes: ['automation'],
    alsoSlugs: ['vestta'],
    name: 'Automatización con IA',
    pitch: 'Bots y flujos con IA que hacen el trabajo repetitivo por WhatsApp, correo o tu propio sistema.',
    includes: ['WhatsApp Business API', 'LLMs', 'Integraciones', 'Flujos y avisos'],
    deliverables: [
      { title: 'Bots de WhatsApp', body: 'Asistentes sobre la WhatsApp Business API para turnos, solicitudes o atención, conectados a tus datos reales.' },
      { title: 'IA con límites claros', body: 'El modelo de lenguaje clasifica, resume o redacta dentro de reglas definidas; las decisiones importantes siguen siendo de una persona.' },
      { title: 'Integraciones sin copiar a mano', body: 'Flujos que mueven datos entre email, hojas de cálculo, tu CRM o cualquier sistema con API.' },
      { title: 'Avisos y registro', body: 'Notificaciones cuando algo necesita atención y un registro de lo que ha hecho cada automatización.' },
    ],
    seo: {
      title: 'Automatización con IA para empresas | Bots y flujos a medida',
      description: 'Automatización con IA para negocios: bots de WhatsApp, flujos con modelos de lenguaje e integraciones que eliminan trabajo repetitivo. Desarrollo a medida desde Ibiza.',
    },
    h1: 'Automatización con IA que quita trabajo repetitivo, no que lo añade.',
    lead: 'Conecto modelos de lenguaje con tus herramientas para que las tareas de siempre (turnos, avisos, respuestas, informes) se hagan solas por WhatsApp, por correo o dentro de tu propio sistema, con una persona al mando cuando hace falta.',
    forWhom: [
      { title: 'Equipos que gestionan personal por WhatsApp', body: 'Turnos, horas, incidencias y avisos ordenados sin cambiar la app que tu equipo ya usa.' },
      { title: 'Negocios que responden lo mismo cien veces', body: 'Respuestas y clasificación automáticas con IA, revisables y con límites claros sobre lo que el bot puede hacer.' },
      { title: 'Procesos con datos que se copian a mano', body: 'Integraciones entre tus herramientas para que la información se mueva sola y sin errores.' },
    ],
    steps: [
      { title: 'Elegir qué automatizar', body: 'Buscamos la tarea que más tiempo consume y donde un error cuesta poco. Ahí empieza la automatización.' },
      { title: 'Diseñar el flujo', body: 'Defino qué decide la IA, qué decide una regla fija y cuándo interviene una persona.' },
      { title: 'Construir e integrar', body: 'Programo el flujo y lo conecto con WhatsApp, tu correo o tu base de datos.' },
      { title: 'Medir y ajustar', body: 'Registro cada acción para poder revisar resultados y corregir el comportamiento con datos reales.' },
    ],
    faq: [
      { q: '¿La IA puede equivocarse?', a: 'Sí, y por eso diseño cada flujo con límites: la IA propone o clasifica, las acciones sensibles pasan por reglas o por una persona, y todo queda registrado para revisarlo.' },
      { q: '¿Qué pasa con los datos de mis clientes?', a: 'Envío a los modelos solo lo necesario, guardo los datos en tu infraestructura y documento qué proveedor procesa qué. Vengo de la seguridad: es lo primero que reviso.' },
      { q: '¿Funciona con WhatsApp?', a: 'Sí, con la API oficial de WhatsApp Business. Ya he construido un sistema de gestión de plantilla que funciona íntegramente por WhatsApp.' },
    ],
    workTitle: 'La automatización, dentro de un producto real',
  },
}

const en: Record<ServiceId, ServiceContent> = {
  'web-design': {
    id: 'web-design',
    projectTypes: ['web'],
    heroSlug: 'tierradeibiza-web',
    name: 'Web design in Ibiza',
    pitch: 'Fast, clear websites that explain what you do and turn visits into enquiries.',
    includes: ['Bespoke design', 'Nuxt / Vue', 'Local SEO', 'Forms and bookings', 'ES / EN'],
    deliverables: [
      { title: 'Bespoke design', body: 'No templates or site builders: the structure comes from your business and what your clients search for, the design from your brand.' },
      { title: 'Fast on mobile', body: 'Server-rendered pages, optimised images and minimal JavaScript, so it loads fast even on mobile data.' },
      { title: 'Local SEO from day one', body: 'Titles, descriptions, structured data and Google Search Console set up, with each service on its own page.' },
      { title: 'Forms that arrive', body: 'Contact, quote or booking forms that reach your inbox or your system, with spam protection.' },
      { title: 'Real English and Spanish', body: 'Each language with its own URLs and copy written for its audience, not machine-translated.' },
    ],
    seo: {
      title: 'Web design and development in Ibiza | Pablo Diez',
      description: 'Independent web designer and developer in Ibiza and Formentera: custom, fast, bilingual websites, live in 2 to 4 weeks and built to bring you clients from Google.',
    },
    h1: 'Web design and development in Ibiza, custom-built to bring you clients.',
    lead: 'I design and code your business website from scratch: no templates or page builders, fast on mobile, in English and Spanish, and ready to be found on Google when someone on the island searches for what you do.',
    forWhom: [
      { title: 'Local businesses that want more than word of mouth', body: 'A website that clearly says what you offer, where you are and how to reach you, and shows up when people search in Ibiza.' },
      { title: 'International companies with clients on the island', body: 'Properly bilingual sites, with each language written for its audience rather than machine-translated.' },
      { title: 'Websites you already have that do not work', body: 'Slow, impossible to edit or invisible on Google. We start by measuring what fails, then rebuild it properly.' },
    ],
    steps: [
      { title: 'Conversation', body: 'I learn how your business works, who you want to reach and what should happen when someone lands on the site.' },
      { title: 'Structure and design', body: 'I plan the pages around what your clients search for and design a visual identity of their own.' },
      { title: 'Development', body: 'I build the site with Nuxt: fast, accessible, with forms that arrive and structured data for search engines.' },
      { title: 'Launch and measurement', body: 'I publish, connect Google Search Console and check that pages get indexed and enquiries arrive.' },
    ],
    faq: [
      { q: 'How long does a website take?', a: 'A typical business website is live 2 to 4 weeks after our first conversation. If it needs a catalogue connected to a CRM, bookings or integrations, the exact timeline is in the written proposal before any work starts.' },
      { q: 'How much does a website in Ibiza cost?', a: 'It depends on the scope: pages, languages, forms and integrations. After a first conversation I send you a written proposal with what is included, the timeline and the price, before anything starts.' },
      { q: 'Do you use WordPress or templates?', a: 'No. I code every site with Nuxt (Vue). It loads fast, carries no plugins to maintain, and the design is yours alone.' },
      { q: 'Will the site be in English and Spanish?', a: 'If your audience needs it, yes. Each language gets its own URLs and copy written for its readers, which is also what Google rewards.' },
      { q: 'Will you help me rank on Google in Ibiza?', a: 'The site ships ready for local SEO: one page per service, structured data, speed and copy that answers real searches. Ranking takes time and also depends on your Google Business Profile and your competitors; I will tell you what I can and cannot control.' },
      { q: 'I already have a website. Can you rebuild it without losing my Google rankings?', a: 'Yes. Before changing anything I check which pages bring you visits and redirect every old address to its new page, so Google and anyone with a saved link land in the right place.' },
      { q: 'What happens once the site is live?', a: 'I stay on: I offer monthly maintenance and changes on demand whenever your business needs them. You always talk to the person who built the site.' },
      { q: 'Can we meet in person?', a: 'Yes. I live in Ibiza, so with businesses anywhere on the island and on Formentera we meet in person. With companies elsewhere I work remotely.' },
    ],
    workTitle: 'Websites I have designed and built',
    local: {
      title: 'Web designer and developer in Ibiza and Formentera.',
      lead: 'I am Pablo Diez, an independent web designer and developer based in Ibiza. I work with businesses all over the island and on Formentera, and we meet in person. A typical business website is live 2 to 4 weeks after our first conversation, and afterwards I stay on with monthly maintenance or whatever changes you need.',
      zonesLabel: 'Where we can meet in person',
      zones: ['Ibiza Town (Eivissa)', 'Sant Antoni de Portmany', 'Santa Eulària des Riu', 'Sant Josep de sa Talaia', 'Sant Joan de Labritja', 'Formentera'],
      sectors: [
        { title: 'Estate agencies', body: 'A property catalogue that updates itself from your CRM, fast listings on mobile and forms that create the contact without copying anything by hand.', proof: ['lacasadesusana-web', 'tierradeibiza-web'] },
        { title: 'Production companies, studios and professional services', body: 'A site that sends each kind of client straight to what they came for, like brands and actors on the Post Producciones site.', proof: ['postproducciones-web'] },
        { title: 'Restaurants and hospitality', body: 'Menu, opening hours, location and bookings clear on mobile, in English and Spanish, so both locals and visitors choose you.' },
        { title: 'Villas, holiday rentals and tourism', body: 'Bilingual sites with direct enquiries and bookings, so not every booking has to go through a platform and its commission.' },
      ],
    },
  },
  'custom-software': {
    id: 'custom-software',
    projectTypes: ['saas', 'tool'],
    name: 'Custom software',
    pitch: 'CRMs, dashboards and platforms that fit how your team works, not the other way round.',
    includes: ['Custom CRM', 'Internal dashboards', 'APIs', 'PostgreSQL', 'Rust / Python'],
    deliverables: [
      { title: 'Data model first', body: 'Before any screen, I define what data exists, who can see it and how it connects. That is what makes a system hold up.' },
      { title: 'Custom CRM and dashboards', body: 'Clients, operations, scheduling or inventory organised the way your team works, not the way a generic tool dictates.' },
      { title: 'APIs and integrations', body: 'I connect your system to the tools you already use: email, WhatsApp, payment gateways or external services.' },
      { title: 'Permissions and security', body: 'Roles and access enforced on the server, every input validated and rate limits on every public endpoint.' },
      { title: 'Shipping to production', body: 'Deployed with Docker and continuous delivery, with monthly maintenance and changes and improvements as the business needs them.' },
    ],
    seo: {
      title: 'Custom software development | Bespoke CRMs and platforms',
      description: 'Custom software development from Ibiza: CRMs, internal dashboards, APIs and SaaS platforms built end to end, with security designed in from the start.',
    },
    h1: 'Custom software development so your business runs the way you work.',
    lead: 'When spreadsheets and generic tools fall short, I build the system you need: a CRM, an operations dashboard or a full platform, from the database to the interface.',
    forWhom: [
      { title: 'Teams juggling ten tools that do not talk to each other', body: 'I bring data, processes and permissions into one system built around your workflow.' },
      { title: 'Companies that need a custom CRM', body: 'Clients, deals, documents and messages modelled the way your team uses them, not the way a generic SaaS dictates.', more: { to: 'custom-crm', label: 'Custom CRM' } },
      { title: 'Founders with a product to build', body: 'From idea to a first version in production, on an architecture that holds up as the product grows.' },
    ],
    steps: [
      { title: 'Understand the process', body: 'Before writing code, I map how your team works today and where time or information gets lost.' },
      { title: 'Data model and architecture', body: 'I design the database, permissions and integrations. This is what decides whether the system scales.' },
      { title: 'Short releases', body: 'I deliver module by module so you can use it early, instead of waiting months for a whole system.' },
      { title: 'Production', body: 'Docker deployment, backups, monitoring and a security review before it goes into real use.' },
    ],
    faq: [
      { q: 'Why custom software instead of an existing tool?', a: 'If an existing tool fits, I will say so. Custom software pays off when your process is your edge, when you pay for several tools that do not integrate, or when you need full control of your data.' },
      { q: 'Which technologies do you use?', a: 'Nuxt and Vue for interfaces; Rust (Axum) and Python (FastAPI) on the server; PostgreSQL and Redis for data; Docker to deploy. I choose for the problem, not for fashion.' },
      { q: 'Do I own the code?', a: 'We agree it in writing before starting. In custom development the client usually owns the code and the infrastructure.' },
    ],
    workTitle: 'Platforms and tools I have built',
  },
  'custom-crm': {
    id: 'custom-crm',
    projectTypes: [],
    alsoSlugs: ['vestta', 'lacasadesusana-web', 'tierradeibiza-web'],
    heroSlug: 'vestta',
    name: 'Custom CRM',
    pitch: 'A CRM built around your clients, your processes and your integrations, instead of bending to a generic one.',
    includes: ['Your own data model', 'Per-company permissions', 'Website and WhatsApp', 'PostgreSQL', 'AI with limits'],
    deliverables: [
      { title: 'Your process, not a template', body: 'Clients, deals, properties, orders or whatever drives your business: records, stages and relationships come from how you work.' },
      { title: 'Connected to your website', body: 'Every form creates the contact in the CRM and your catalogue can be published from it, as on the La Casa de Susana and Tierras de Ibiza websites.' },
      { title: 'WhatsApp and automation', body: 'Automations and a WhatsApp AI agent that drafts and proposes, but only carries out what the system allows and logs it.' },
      { title: 'Permissions and security', body: 'Per-company permissions, protected sessions, two-factor authentication and every operation traceable.' },
      { title: 'Maintenance and new modules', body: 'Monthly maintenance and new features module by module, as the business asks for them.' },
    ],
    seo: {
      title: 'Custom CRM development for businesses | Pablo Diez',
      description: 'Custom CRM development: clients, deals, documents, your website and WhatsApp in one system built the way your team works. I built Vestta, a CRM for estate agencies.',
    },
    h1: 'A custom CRM, built the way your team works.',
    lead: 'A custom CRM is a client management system built around your company\'s processes, instead of bending the way you work to fit generic software. I design and build it end to end: database, permissions, screens and integrations with your website, your email or WhatsApp.',
    forWhom: [
      { title: 'Sales teams living in spreadsheets', body: 'Clients, deals and follow-ups in one place, with each contact\'s history visible to whoever needs it.' },
      { title: 'Companies paying for a generic CRM that does not fit', body: 'Fields nobody uses, stages that are not yours and a per-seat fee that grows with the team.' },
      { title: 'Industries with a process of their own', body: 'Estate agencies, services or operations where the way you work is the edge and no standard tool captures it.' },
    ],
    steps: [
      { title: 'Map your process', body: 'I look at how a client comes in today, who handles them and where information or time gets lost.' },
      { title: 'Data model and permissions', body: 'I design the records, relationships and who can see or change what. This is what makes a CRM hold up.' },
      { title: 'First module in use', body: 'I deliver module by module, starting with the one that saves the most time, so your team uses it early.' },
      { title: 'Integrations and production', body: 'I connect your website, email or WhatsApp, deploy with backups and review security before real use.' },
    ],
    faq: [
      { q: 'What is a custom CRM?', a: 'It is a client management system built for your company: it holds your clients, deals and conversations with the fields, stages and permissions your team uses, and connects to your tools, instead of making you work the way generic software dictates.' },
      { q: 'When is it worth it over HubSpot, Salesforce or another off-the-shelf CRM?', a: 'When your process does not fit their fields and stages, when you pay for several tools that do not talk to each other, or when per-seat fees grow faster than the value you get. If an existing CRM fits, I will tell you.' },
      { q: 'How much does a custom CRM cost?', a: 'It depends on the modules and integrations. After a first conversation I send you a written proposal with scope, timeline and price, and I deliver module by module so you can use it early.' },
      { q: 'Can it connect to my website and WhatsApp?', a: 'Yes. Vestta, the real estate CRM I built, receives the enquiries from the La Casa de Susana and Tierras de Ibiza websites, publishes La Casa de Susana\'s catalogue and has a WhatsApp agent with clear limits.' },
      { q: 'Have you built a custom CRM before?', a: 'Yes: Vestta, a multi-company real estate CRM with properties, clients, deals, scheduling, documents, automatic listing capture and buyer-to-inventory matching. It is in real use, still growing, and its story is in the case study.' },
    ],
    workTitle: 'The CRM already in use',
  },
  'ai-automation': {
    id: 'ai-automation',
    projectTypes: ['automation'],
    alsoSlugs: ['vestta'],
    name: 'AI automation',
    pitch: 'AI bots and workflows that take repetitive work off your plate via WhatsApp, email or your own system.',
    includes: ['WhatsApp Business API', 'LLMs', 'Integrations', 'Workflows and alerts'],
    deliverables: [
      { title: 'WhatsApp bots', body: 'Assistants on the WhatsApp Business API for shifts, requests or customer replies, connected to your real data.' },
      { title: 'AI with clear limits', body: 'The language model classifies, summarises or drafts within defined rules; important decisions stay with a person.' },
      { title: 'Integrations, no copy-paste', body: 'Workflows that move data between email, spreadsheets, your CRM or any system with an API.' },
      { title: 'Alerts and a log', body: 'Notifications when something needs attention, and a record of what each automation has done.' },
    ],
    seo: {
      title: 'AI automation for businesses | Custom bots and workflows',
      description: 'AI automation for businesses: WhatsApp bots, language-model workflows and integrations that remove repetitive work. Custom development from Ibiza.',
    },
    h1: 'AI automation that removes repetitive work instead of adding it.',
    lead: 'I connect language models to your tools so the usual tasks (shifts, alerts, replies, reports) happen on their own over WhatsApp, email or inside your own system, with a person in charge when it matters.',
    forWhom: [
      { title: 'Teams managing staff over WhatsApp', body: 'Shifts, hours, incidents and alerts in order, without changing the app your team already uses.' },
      { title: 'Businesses answering the same question a hundred times', body: 'Automatic AI replies and triage, reviewable, with clear limits on what the bot can do.' },
      { title: 'Processes where data is copied by hand', body: 'Integrations between your tools so information moves by itself, without mistakes.' },
    ],
    steps: [
      { title: 'Choose what to automate', body: 'We find the task that eats the most time and where a mistake costs little. Automation starts there.' },
      { title: 'Design the flow', body: 'I define what the AI decides, what a fixed rule decides and when a person steps in.' },
      { title: 'Build and integrate', body: 'I code the flow and connect it to WhatsApp, your email or your database.' },
      { title: 'Measure and adjust', body: 'Every action is logged so results can be reviewed and behaviour corrected with real data.' },
    ],
    faq: [
      { q: 'Can the AI get things wrong?', a: 'Yes, which is why every flow has limits: the AI suggests or classifies, sensitive actions go through rules or a person, and everything is logged for review.' },
      { q: 'What about my customers\' data?', a: 'I send models only what they need, keep data on your infrastructure and document which provider processes what. I come from security: it is the first thing I check.' },
      { q: 'Does it work with WhatsApp?', a: 'Yes, through the official WhatsApp Business API. I have already built a staff-management system that runs entirely over WhatsApp.' },
    ],
    workTitle: 'Automation inside a real product',
  },
}

/**
 * Shipped work shown for each service in the home showcase: a real recording in
 * /public/media and the case study behind it.
 */
export interface ServiceWork { slug: string, name: string, media: string }

const SERVICE_WORK: Record<ServiceId, { slug: string, name: Record<Locale, string>, media: string }[]> = {
  'web-design': [
    { slug: 'tierradeibiza-web', name: { es: 'Tierras de Ibiza', en: 'Tierras de Ibiza' }, media: 'tierras' },
    { slug: 'postproducciones-web', name: { es: 'Post Producciones', en: 'Post Producciones' }, media: 'post' },
    { slug: 'lacasadesusana-web', name: { es: 'La Casa de Susana', en: 'La Casa de Susana' }, media: 'susana' },
    { slug: 'vestta-web', name: { es: 'Vestta.io', en: 'Vestta.io' }, media: 'vestta-web' },
  ],
  'custom-software': [
    { slug: 'vestta', name: { es: 'Vestta CRM', en: 'Vestta CRM' }, media: 'vestta-tour' },
    { slug: 'brisa-saas', name: { es: 'Brisa Operations', en: 'Brisa Operations' }, media: 'brisa' },
  ],
  'custom-crm': [
    { slug: 'vestta', name: { es: 'Vestta CRM', en: 'Vestta CRM' }, media: 'vestta-tour' },
  ],
  'ai-automation': [
    { slug: 'vestta', name: { es: 'El agente de WhatsApp de Vestta', en: 'Vestta\'s WhatsApp agent' }, media: 'vestta-whatsapp' },
  ],
}

export function getServiceWork(id: ServiceId, locale: string): ServiceWork[] {
  const l: Locale = locale === 'en' ? 'en' : 'es'
  return SERVICE_WORK[id].map(w => ({ ...w, name: w.name[l] }))
}

/** The three services of the home shop window. */
export const SERVICE_IDS: ServiceId[] = ['web-design', 'custom-software', 'ai-automation']

/** Every service landing, in the order the footer lists them. */
export const SERVICE_PAGES: ServiceId[] = ['web-design', 'custom-software', 'custom-crm', 'ai-automation']

/** The landing a case study proves, so each case links the service it belongs to. */
const SERVICE_BY_SLUG: Record<string, ServiceId> = { vestta: 'custom-crm' }
const SERVICE_BY_TYPE: Partial<Record<ProjectType, ServiceId>> = { web: 'web-design', saas: 'custom-software', automation: 'ai-automation' }

export function serviceForProject(slug: string, type: ProjectType): ServiceId | undefined {
  return SERVICE_BY_SLUG[slug] ?? SERVICE_BY_TYPE[type]
}

export function getServices(locale: string): Record<ServiceId, ServiceContent> {
  return (locale as Locale) === 'en' ? en : es
}
