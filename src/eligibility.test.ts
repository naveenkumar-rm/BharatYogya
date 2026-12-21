import { describe, expect, it } from 'vitest'
import { calculateAge, evaluateEligibility } from './eligibility'
import type { CandidateProfile, JobPosting } from './types'

const candidate: CandidateProfile = {
  dateOfBirth: '2003-06-15',
  nationality: 'Indian',
  gender: 'Prefer not to say',
  homeState: 'Tamil Nadu',
  domicileState: 'Tamil Nadu',
  preferredState: 'All India',
  reservationCategory: 'OBC-NCL',
  disability: false,
  exServiceman: false,
  qualification: 'UG',
  degreeSpecialisation: 'B.Com Computer Applications',
  marks: 65,
  experienceYears: 0,
  heightCm: 188,
  spectacles: true,
  preferredJobTypes: [],
}

const job: JobPosting = {
  id: 'test',
  title: 'Test Graduate Post',
  organisation: 'Test Organisation',
  department: 'Test Department',
  state: 'All India',
  jurisdiction: 'Central',
  category: 'Administration',
  qualification: ['UG'],
  minimumAge: 18,
  maximumAge: 30,
  ageCutoff: '2026-08-01',
  relaxations: { 'OBC-NCL': 3 },
  minimumMarks: 60,
  domicileRequired: false,
  domicileStates: [],
  closingDate: '2026-12-31',
  salary: 'Not verified',
  status: 'Open',
  officialUrl: 'https://example.com',
  notificationUrl: 'https://example.com',
  notificationVersion: 'Not announced',
  lastVerified: '2026-12-21',
  verified: true,
  physicalRequired: false,
  exam: 'Test',
  description: 'Test recruitment',
}

describe('eligibility engine', () => {
  it('calculates age on the notification cutoff date', () => {
    expect(calculateAge('2003-06-15', '2026-08-01')).toBe(23)
  })

  it('applies category-specific age relaxation', () => {
    const result = evaluateEligibility({ ...candidate, dateOfBirth: '1996-01-01' }, job)
    expect(result.status).not.toBe('not_eligible')
  })

  it('does not reject when a missing value can require verification', () => {
    const result = evaluateEligibility({ ...candidate, marks: null }, job)
    expect(result.additional).toContain('Minimum marks could not be verified')
  })

  it('rejects qualification below the required level', () => {
    const result = evaluateEligibility({ ...candidate, qualification: '12th' }, job)
    expect(result.status).toBe('not_eligible')
  })

  it('clearly marks unverified recruitment criteria', () => {
    const result = evaluateEligibility(candidate, { ...job, verified: false })
    expect(result.status).toBe('unverified')
  })
})
