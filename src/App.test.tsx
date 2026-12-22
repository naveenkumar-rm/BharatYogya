// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'
import { selectLanguage } from './i18n'

describe('simple user journey', () => {
  beforeEach(async () => {
    localStorage.clear()
    await selectLanguage('en')
    window.history.replaceState(null, '', '/BharatYogya/')
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })
  afterEach(() => { cleanup(); vi.restoreAllMocks() })

  it('changes the visible interface using the native language selector', async () => {
    render(<App />)
    fireEvent.change(screen.getByLabelText('Language'), { target: { value: 'ta' } })
    expect(await screen.findByText('முகப்பு')).toBeTruthy()
    expect(document.documentElement.lang).toBe('ta')
  })

  it('carries quick form values into the three-step checker', () => {
    render(<App />)
    const form = screen.getByLabelText('Date of birth').closest('form')!
    fireEvent.change(within(form).getByLabelText('Date of birth'), { target: { value: '2003-02-19' } })
    fireEvent.change(within(form).getByLabelText('Qualification'), { target: { value: 'UG' } })
    fireEvent.change(within(form).getByLabelText('Home state'), { target: { value: 'Tamil Nadu' } })
    fireEvent.submit(form)
    expect((screen.getByLabelText('Date of birth') as HTMLInputElement).value).toBe('2003-02-19')
    expect((screen.getByLabelText('Home state') as HTMLSelectElement).value).toBe('Tamil Nadu')
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect((screen.getByLabelText('Qualification') as HTMLSelectElement).value).toBe('UG')
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    fireEvent.click(screen.getByRole('button', { name: 'View results' }))
    expect(screen.getByText('Recruitments checked')).toBeTruthy()
    expect(screen.getByText('Needs verification')).toBeTruthy()
  })

  it('saves a recruitment and opens the saved jobs page', () => {
    render(<App />)
    const save=screen.getAllByRole('button',{name:'Save job'})[0]
    fireEvent.click(save)
    expect(screen.getAllByRole('button',{name:'Saved'}).length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole('link',{name:'Saved jobs'}))
    expect(screen.getByRole('heading',{name:'Saved jobs',level:1})).toBeTruthy()
    expect(screen.getByRole('button',{name:'Saved'})).toBeTruthy()
  })

  it('opens a state-specific static route', () => {
    window.history.replaceState(null, '', '/BharatYogya/states/tamil-nadu/')
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Tamil Nadu', level: 1 })).toBeTruthy()
  })
})
