import { describe, expect, it } from 'vitest'
import { jobs, states, sourceDirectories } from './data'
import { evaluateEligibility } from './eligibility'
import type { CandidateProfile } from './types'
describe('recruitment catalogue', () => {
  it('covers all 36 states and union territories', () => {
    expect(states).toHaveLength(36)
    expect(jobs.length).toBeGreaterThan(500)
    for (const state of states) expect(jobs.filter(job => job.state === state).length).toBeGreaterThanOrEqual(10)
  })
  it('has unique stable IDs and preserves existing links', () => {
    expect(new Set(jobs.map(job => job.id)).size).toBe(jobs.length)
    for(const id of ['ssc-cgl-2026','ibps-po-2026','tnpsc-group-i','rrb-ntpc','rrb-alp']) expect(jobs.some(job => job.id === id)).toBe(true)
  })
  it('does not invent deadlines or confirmed openings', () => {
    for(const job of jobs.filter(job => job.catalogue)) {
      expect(job.verified).toBe(false)
      expect(job.status).toBe('Not announced')
      expect(job.closingDate).toBe('')
      expect(job.ageCutoff).toBe('')
      expect(job.officialUrl.startsWith('https://')).toBe(true)
      const result = evaluateEligibility({} as CandidateProfile,job)
      expect(result.status).toBe('unverified')
      expect(result.satisfied).toEqual([])
      expect(result.unsatisfied).toEqual([])
    }
    expect(sourceDirectories.length).toBeGreaterThan(2)
  })
})
