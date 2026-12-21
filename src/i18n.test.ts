// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import i18n, { applyLanguageDocumentSettings, languageOptions, isRtlLanguage, reviewedLanguages } from './i18n'

describe('language switching', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('switches from English to Tamil', async () => {
    await i18n.changeLanguage('ta')
    expect(i18n.t('nav.home')).toBe('முகப்பு')
  })

  it('switches through every configured language', async () => {
    for (const [code] of languageOptions) {
      await i18n.changeLanguage(code)
      expect(i18n.language).toBe(code)
      expect(i18n.exists('nav.home')).toBe(true)
    }
  })

  it('persists and reapplies document language direction', async () => {
    await i18n.changeLanguage('ur')
    localStorage.setItem('bharatyogya-language', 'ur')
    applyLanguageDocumentSettings('ur')
    expect(document.documentElement.lang).toBe('ur')
    expect(document.documentElement.dir).toBe('rtl')
    expect(isRtlLanguage('ur')).toBe(true)
  })

  it('clearly distinguishes reviewed and fallback languages', () => {
    expect(reviewedLanguages.has('en')).toBe(true)
    expect(reviewedLanguages.has('hi')).toBe(true)
    expect(reviewedLanguages.has('ta')).toBe(true)
    expect(reviewedLanguages.has('te')).toBe(false)
  })
})
