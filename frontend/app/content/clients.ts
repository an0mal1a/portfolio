import { LOGO_BY_SLUG, type ClientLogo } from './showcase'

/**
 * Clients with recorded work get a stage on About: their logo over a still of the
 * site, which lights up and plays on hover. Keyed by the client's name in the
 * database; everyone else is a row.
 */
export const CLIENT_STAGES: Readonly<Record<string, { logo: ClientLogo, media: string }>> = {
  'Post Producciones': { logo: LOGO_BY_SLUG['postproducciones-web']!, media: 'post' },
  'Tierras de Ibiza': { logo: LOGO_BY_SLUG['tierradeibiza-web']!, media: 'tierras' },
  'La Casa de Susana': { logo: LOGO_BY_SLUG['lacasadesusana-web']!, media: 'susana' },
}

export const HIDDEN_CLIENT_NAMES: ReadonlySet<string> = new Set([
  'Limpiezas Alcober',
  'Alcober Services',
])

/** Marks for the rows below the stages. */
export const ROW_LOGOS: Readonly<Record<string, ClientLogo>> = {}

/**
 * The clients at the foot of the home stage, each mark leading to its case study.
 * `scale` evens out their optical size: Post's mark is wide, the other two are tall.
 */
export const STAGE_CLIENTS: readonly { name: string, slug: string, logo: ClientLogo, scale: number }[] = [
  { name: 'Post Producciones', slug: 'postproducciones-web', logo: LOGO_BY_SLUG['postproducciones-web']!, scale: 0.92 },
  { name: 'Tierras de Ibiza', slug: 'tierradeibiza-web', logo: LOGO_BY_SLUG['tierradeibiza-web']!, scale: 1.16 },
  { name: 'La Casa de Susana', slug: 'lacasadesusana-web', logo: LOGO_BY_SLUG['lacasadesusana-web']!, scale: 1.16 },
]
