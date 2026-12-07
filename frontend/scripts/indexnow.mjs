// Tells the IndexNow search engines (Bing, Yandex, Seznam, Naver...) that pages changed,
// so they recrawl them now instead of on their next visit. Google does not take part:
// it reads the sitemap. Run it after a deploy is live:
//
//   npm run indexnow                               every URL in the live sitemap
//   npm run indexnow -- /mi-historia /en/my-story  only these paths
//
// The key is the name of the only 32-hex-character .txt file in public/, served at the
// site's root: that file proves the host is ours. To rotate it, replace the file.
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const SITE = (process.env.SITE_URL ?? 'https://impablo.dev').replace(/\/$/, '')
const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const keyFile = readdirSync(publicDir).find(f => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('No IndexNow key file in public/')
const key = keyFile.slice(0, -4)

async function text(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'impablo.dev indexnow script' } })
  if (!res.ok) throw new Error(`${url}: ${res.status}`)
  return res.text()
}
const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())

// The key must be live before the engines can check it.
if ((await text(`${SITE}/${keyFile}`)).trim() !== key) throw new Error(`${SITE}/${keyFile} does not serve the key`)

let urls = process.argv.slice(2).map(p => (p.startsWith('http') ? p : `${SITE}${p.startsWith('/') ? '' : '/'}${p}`))
if (!urls.length) {
  const index = await text(`${SITE}/sitemap_index.xml`)
  const maps = locs(index)
  urls = (await Promise.all(maps.map(async m => locs(await text(m))))).flat()
}
urls = [...new Set(urls)]

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${keyFile}`, urlList: urls }),
})
// 200 and 202 both mean accepted; 403 is a key the engines could not verify.
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`)
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text())
  process.exit(1)
}
