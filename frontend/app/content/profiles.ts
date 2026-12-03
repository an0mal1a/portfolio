/** Public profiles: footer column and Person `sameAs`. */
export const PROFILES = [
  { name: 'GitHub', url: 'https://github.com/an0mal1a' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/an0mal1a/' },
  // Channel ID UCmcUA6bn-UPbB0fNMW4PGWA if the handle ever changes again. Never `@an0mal1a`:
  // that is someone else's channel.
  { name: 'YouTube', url: 'https://www.youtube.com/@impablodev' },
  { name: 'Instagram', url: 'https://www.instagram.com/impablo.dev/' },
  { name: 'Facebook', url: 'https://www.facebook.com/an0m4l1a/' },
  { name: 'X (Twitter)', url: 'https://x.com/_an0mal1a' },
  { name: 'Hack The Box', url: 'https://profile.hackthebox.com/profile/019e11dd-a424-728a-97b0-7ec6b590b344' },
] as const

/**
 * The Google Business Profile (verified 2026-12-02), by its CID: the business `sameAs` and `hasMap`.
 * Keep its name, zones and website identical to the site (see AGENTS.md › Routing, i18n and SEO).
 */
export const GOOGLE_BUSINESS_MAPS = 'https://maps.google.com/?cid=12510758620625845599'

/** The phone published on the Business Profile: the contact block on every page and the business `telephone`. */
export const PHONE = { display: '+34 679 78 57 46', href: 'tel:+34679785746' } as const
