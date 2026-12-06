/**
 * The tools on About, grouped, each with where it is used when that can be
 * shown. `here` marks what runs this very site (see AGENTS.md › Frontend stack
 * and the backends): keep it true to the repository.
 */
type Localized = Record<'es' | 'en', string>

export type ToolGroupIcon = 'interface' | 'server' | 'data' | 'ai' | 'infra' | 'security'

export interface ToolItem {
  name: string | Localized
  /** Where it is used, when there is a place to point at. */
  note?: Localized
  /** Runs this site. */
  here?: boolean
}

export interface ToolGroup {
  icon: ToolGroupIcon
  name: Localized
  items: ToolItem[]
}

export const TOOL_GROUPS: ToolGroup[] = [
  {
    icon: 'interface',
    name: { es: 'Interfaz', en: 'Interface' },
    items: [
      { name: 'Nuxt', note: { es: 'Esta web y la de Tierras de Ibiza', en: 'This site and Tierras de Ibiza\'s' }, here: true },
      { name: 'Vue', here: true },
      { name: 'TypeScript', here: true },
      { name: 'Tailwind CSS', here: true },
    ],
  },
  {
    icon: 'server',
    name: { es: 'Servidor', en: 'Server' },
    items: [
      { name: 'Rust (Axum)', note: { es: 'La API de esta web', en: 'This site\'s API' }, here: true },
      { name: 'Python (FastAPI)', note: { es: 'El servicio que sincroniza GitHub', en: 'The service that syncs GitHub' }, here: true },
      { name: 'C / C++' },
    ],
  },
  {
    icon: 'data',
    name: { es: 'Datos', en: 'Data' },
    items: [
      { name: 'PostgreSQL', note: { es: 'Proyectos, clientes y GitHub de esta web', en: 'This site\'s projects, clients and GitHub data' }, here: true },
      { name: 'Redis' },
    ],
  },
  {
    icon: 'ai',
    name: { es: 'IA', en: 'AI' },
    items: [
      { name: { es: 'Modelos de lenguaje', en: 'Language models' }, note: { es: 'En Vestta: redactan y proponen, decide una persona', en: 'In Vestta: they draft and suggest, a person decides' } },
      { name: 'WhatsApp Business API', note: { es: 'El agente de WhatsApp de Vestta', en: 'Vestta\'s WhatsApp agent' } },
      { name: { es: 'Flujos con SSE', en: 'SSE workflows' }, note: { es: 'El progreso en directo de las sincronizaciones', en: 'The live progress of the syncs' }, here: true },
    ],
  },
  {
    icon: 'infra',
    name: { es: 'Infraestructura', en: 'Infrastructure' },
    items: [
      { name: 'Docker', here: true },
      { name: 'Coolify', note: { es: 'El despliegue de esta web', en: 'This site\'s deployment' }, here: true },
      { name: { es: 'Despliegue continuo', en: 'Continuous deployment' } },
    ],
  },
  {
    icon: 'security',
    name: { es: 'Seguridad', en: 'Security' },
    items: [
      { name: 'Pentesting', note: { es: 'Introducción al Hacking, Hack4u', en: 'Introduction to Hacking, Hack4u' } },
      { name: 'Red teaming', note: { es: 'Nightmare Framework, un C2 propio', en: 'Nightmare Framework, my own C2' } },
      { name: { es: 'Revisión de código', en: 'Code review' } },
    ],
  },
]
