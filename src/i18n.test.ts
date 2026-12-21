// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import i18n, { languageOptions, selectLanguage, translatedLanguages } from './i18n'

describe('language switching', () => {
  beforeEach(async () => { localStorage.clear(); await selectLanguage('en') })

  it('changes real UI text in Tamil, Hindi and Telugu', async () => {
    const english = i18n.t('ui.dob')
    for (const code of ['ta', 'hi', 'te']) {
      await selectLanguage(code)
      expect(i18n.t('ui.dob')).not.toBe(english)
      expect(i18n.t('nav.home')).not.toBe('Home')
    }
  })
  it('selects every language and clearly identifies English-only fallback', async () => {
    expect(languageOptions).toHaveLength(30)
    for (const [code] of languageOptions) {
      await selectLanguage(code)
      expect(i18n.language).toBe(code)
      expect(localStorage.getItem('bharatyogya-language')).toBe(code)
      expect(document.documentElement.lang).toBe(code)
      expect(i18n.t('nav.home') === 'Home').toBe(code === 'en' || !translatedLanguages.has(code))
    }
  })
  it('switches direction and back', async () => {
    await selectLanguage('ur')
    expect(document.documentElement.dir).toBe('rtl')
    await selectLanguage('ta')
    expect(document.documentElement.dir).toBe('ltr')
  })
  it('rejects unsupported codes', async () => {
    await selectLanguage('not-a-language')
    expect(i18n.language).toBe('en')
  })
})
