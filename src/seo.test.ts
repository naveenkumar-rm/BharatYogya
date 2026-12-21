import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('SEO and crawler configuration', () => {
  it('uses no hash-only routes in the source sitemap', async () => {
    const sitemap = await readFile('public/sitemap.xml', 'utf8')
    expect(sitemap).toContain('https://naveenkumar-rm.github.io/BharatYogya/eligibility/')
    expect(sitemap).not.toContain('#/')
  })

  it('references the correct sitemap in robots.txt', async () => {
    const robots = await readFile('public/robots.txt', 'utf8')
    expect(robots).toContain('https://naveenkumar-rm.github.io/BharatYogya/sitemap.xml')
  })

  it('contains a static generation script with public route generation', async () => {
    const script = await readFile('scripts/prepare-static.mjs', 'utf8')
    expect(script).toContain('states/')
    expect(script).toContain('eligibility')
  })
  it('keeps crawlable fallback content inside the React mount on all generated pages', async () => {
    const fixture = await mkdtemp(join(tmpdir(), 'bharatyogya-seo-'))
    try {
      await mkdir(join(fixture, 'scripts'))
      await mkdir(join(fixture, 'dist'))
      await writeFile(join(fixture, 'scripts', 'prepare-static.mjs'), await readFile('scripts/prepare-static.mjs', 'utf8'))
      await writeFile(join(fixture, 'dist', 'index.html'), await readFile('index.html', 'utf8'))
      execFileSync(process.execPath, [join(fixture, 'scripts', 'prepare-static.mjs')])

      for (const route of ['', 'eligibility', 'states/tamil-nadu']) {
        const html = await readFile(join(fixture, 'dist', route, 'index.html'), 'utf8')
        expect(html).toMatch(/<div id="root"><main><h1>.*<\/h1>.*<\/main><\/div>/)
        expect(html).not.toMatch(/<\/main>\s*<div id="root">/)
        expect(html.match(/<meta property="og:title"/g)).toHaveLength(1)
        expect(html.match(/<meta property="og:description"/g)).toHaveLength(1)
        expect(html.match(/<meta property="og:url"/g)).toHaveLength(1)
        expect(html.match(/<meta name="twitter:card"/g)).toHaveLength(1)
        expect(html).toContain('rel="canonical"')
      }
    } finally {
      await rm(fixture, { recursive: true, force: true })
    }
  })
})
