/**
 * The spec-sheet language (the owner's brandboard on the stage): tags in the
 * brand colours, rows of mono labels and values. See the tag utilities in main.css.
 */
export type TagTone = 'tally' | 'ultra' | 'oxide' | 'paper' | 'line'

/** Literal class names, so Tailwind finds them in the source. */
export const TAG_CLASS: Record<TagTone, string> = {
  tally: 'tag-tally',
  ultra: 'tag-ultra',
  oxide: 'tag-oxide',
  paper: 'tag-paper',
  line: 'tag-line',
}

/** One row of a spec sheet: a short label and one value or several. */
export interface SpecRow { k: string, v: string | readonly string[] }
