/**
 * The links in the owner's story (/mi-historia): the repositories, platforms,
 * people and projects it names. Each one is attached to the owner's own words,
 * exactly as they appear in the text (story.ts), at their first appearance; the
 * words themselves never change. A repository previews its live GitHub data, a
 * project its case study, a site one plain line.
 *
 * Every address was checked by hand (2026-12-08). Lines about other people and
 * platforms stay plain and factual; never add claims about them.
 */
type Localized = Record<'es' | 'en', string>

export type StoryLink =
  /** One of the owner's repositories on GitHub (`an0mal1a/<repo>`), previewed with live data. */
  | { kind: 'repo', text: Localized, repo: string }
  /** A case study on this site, previewed with its image and tagline. */
  | { kind: 'project', text: Localized, slug: string }
  /** Anything else: a platform, a channel, a package. */
  | { kind: 'site', text: Localized, href: string, title: string, line: Localized }

const same = (s: string): Localized => ({ es: s, en: s })

export const STORY_LINKS: StoryLink[] = [
  {
    kind: 'site',
    text: same('S4vitar'),
    href: 'https://www.youtube.com/@s4vitar',
    title: 'S4vitar',
    line: { es: 'El canal de YouTube de Marcelo Vázquez: hacking ético, máquinas resueltas y directos.', en: 'Marcelo Vázquez’s YouTube channel: ethical hacking, machine walkthroughs and live streams.' },
  },
  {
    kind: 'site',
    text: same('Nate Gentile'),
    href: 'https://www.youtube.com/@NateGentile7',
    title: 'Nate Gentile',
    line: { es: 'Creador de contenido sobre tecnología y fundador de Mastermind.', en: 'Tech content creator and founder of Mastermind.' },
  },
  {
    kind: 'site',
    text: same('Mastermind'),
    href: 'https://mastermind.ac',
    title: 'Mastermind',
    line: { es: 'La academia online de Nate Gentile: programación, hacking y más.', en: 'Nate Gentile’s online academy: programming, hacking and more.' },
  },
  {
    kind: 'repo',
    text: { es: 'escáner de puertos, servicios y vulnerabilidades', en: 'port, service and vulnerability scanner' },
    repo: 'PORT_SCANNER',
  },
  { kind: 'repo', text: same('nmap_vscan'), repo: 'nmap_vscan' },
  {
    kind: 'site',
    text: same('PyPI'),
    href: 'https://pypi.org/project/nmap-vscan-fix/',
    title: 'nmap_vscan_fix',
    line: { es: 'El paquete en el índice de paquetes de Python (PyPI).', en: 'The package on the Python Package Index (PyPI).' },
  },
  {
    kind: 'site',
    text: same('Metasploitable'),
    href: 'https://docs.rapid7.com/metasploit/metasploitable-2/',
    title: 'Metasploitable',
    line: { es: 'Una máquina virtual vulnerable a propósito, para practicar.', en: 'A deliberately vulnerable virtual machine to practise on.' },
  },
  {
    kind: 'site',
    text: same('Hack The Box'),
    href: 'https://www.hackthebox.com',
    title: 'Hack The Box',
    line: { es: 'Plataforma de máquinas y retos para practicar hacking.', en: 'A platform of machines and challenges to practise hacking.' },
  },
  {
    kind: 'site',
    text: same('Hack4u'),
    href: 'https://hack4u.io',
    title: 'Hack4u',
    line: { es: 'La plataforma de cursos de S4vitar.', en: 'S4vitar’s course platform.' },
  },
  { kind: 'project', text: same('Vestta'), slug: 'vestta' },
  {
    kind: 'site',
    text: same('PySimpleGUI'),
    href: 'https://github.com/PySimpleGUI/PySimpleGUI',
    title: 'PySimpleGUI',
    line: { es: 'Una librería de Python para crear interfaces gráficas.', en: 'A Python library for building graphical interfaces.' },
  },
  { kind: 'repo', text: same('SecurEntry'), repo: 'SecurEntry' },
  { kind: 'project', text: same('Nightmare Framework'), slug: 'nightmare-framework' },
  { kind: 'project', text: same('Tierras de Ibiza'), slug: 'tierradeibiza-web' },
  { kind: 'project', text: same('Post Producciones'), slug: 'postproducciones-web' },
  { kind: 'project', text: same('NextLevelApps'), slug: 'nextlevelapps-web' },
  { kind: 'repo', text: { es: 'la API de mi propia web', en: 'the API behind my own website' }, repo: 'portfolio' },
]

export const GITHUB_OWNER = 'an0mal1a'

/** A run of the story's text, linked or not. */
export interface StoryPiece { text: string, link?: number }

/**
 * Splits each paragraph into runs, linking each entry of STORY_LINKS at its first
 * appearance in the story (in reading order). `link` is the entry's index.
 */
export function linkStory(chapters: string[][], lang: 'es' | 'en'): StoryPiece[][][] {
  const ranges = chapters.map(c => c.map(() => [] as { start: number, end: number, link: number }[]))
  STORY_LINKS.forEach((l, link) => {
    const needle = l.text[lang]
    for (let c = 0; c < chapters.length; c++) {
      const paras = chapters[c]!
      for (let p = 0; p < paras.length; p++) {
        const start = paras[p]!.indexOf(needle)
        if (start < 0) continue
        const taken = ranges[c]![p]!.some(r => start < r.end && start + needle.length > r.start)
        if (taken) continue
        ranges[c]![p]!.push({ start, end: start + needle.length, link })
        return
      }
    }
    if (import.meta.dev) console.warn(`[story-links] "${needle}" is not in the ${lang} story`)
  })
  return chapters.map((paras, c) => paras.map((text, p) => {
    const out: StoryPiece[] = []
    let at = 0
    for (const r of ranges[c]![p]!.sort((a, b) => a.start - b.start)) {
      if (r.start > at) out.push({ text: text.slice(at, r.start) })
      out.push({ text: text.slice(r.start, r.end), link: r.link })
      at = r.end
    }
    if (at < text.length) out.push({ text: text.slice(at) })
    return out
  }))
}
