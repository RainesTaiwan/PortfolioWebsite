// Writes public/sitemap.xml and public/robots.txt from the routes and content/leetcode/*.json.
// Runs automatically before `npm run build` (prebuild). Change SITE when the domain changes.
const fs = require('fs')
const path = require('path')

const SITE = 'https://gentle-mushroom-00c01fd00.5.azurestaticapps.net'
const root = path.join(__dirname, '..')
const nums = fs
  .readdirSync(path.join(root, 'content/leetcode'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.replace('.json', ''))
  .sort((a, b) => a - b)
const today = new Date().toISOString().slice(0, 10)
const paths = ['/', '/journey', '/leetcode', '/pitfalls', ...nums.map((n) => `/leetcode/${n}`)]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), xml)
fs.writeFileSync(path.join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`sitemap.xml: ${paths.length} URLs`)
