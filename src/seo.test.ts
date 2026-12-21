import { readFile } from 'node:fs/promises'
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
})
