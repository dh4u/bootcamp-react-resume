const {mkdirSync, writeFileSync} = require('node:fs');
const {site} = require('../src/site.json');

// Each site exports one public page. Section anchors share its canonical URL.
mkdirSync('out', {recursive: true});
writeFileSync(
  'out/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}</loc></url>
</urlset>
`,
);
writeFileSync('out/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
