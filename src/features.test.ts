import {describe,it,expect} from 'vitest'
import {reviewedNotices} from './notices'
import {calendarReminder,deadlineLabel,recruitmentStatus,parseMarks} from './features'
import {evaluateEligibility,calculateAge} from './eligibility'
import type {CandidateProfile} from './types'
const tn=reviewedNotices.find(job=>job.postCode==='3740')!
describe('reviewed opportunities and privacy tools',()=>{
 it('has 16 TNPSC posts and two UPSC notices with source evidence',()=>{
  expect(reviewedNotices).toHaveLength(18)
  expect(reviewedNotices.filter(j=>j.postCode).reduce((n,j)=>n+(j.vacancies||0),0)).toBe(1166)
  expect(tn.noticeVerified).toBe(true);expect(tn.verified).toBe(false)
 })
 it('expires notices at the actual IST deadline',()=>{
  expect(recruitmentStatus(tn,Date.parse('2026-12-07T00:00:00+05:30'))).toBe('Upcoming')
  expect(recruitmentStatus(tn,Date.parse('2026-12-22T00:00:00+05:30'))).toBe('Open')
  expect(recruitmentStatus(tn,Date.parse('2027-01-07T00:00:00+05:30'))).toBe('Closed')
 })
 it('creates a calendar reminder only for a future published deadline',()=>{
  expect(calendarReminder(tn,Date.parse('2026-12-22'))).toContain('TRIGGER:-P1D')
  expect(calendarReminder(tn,Date.parse('2027-01-08'))).toBeNull()
  expect(deadlineLabel(tn,Date.parse('2027-01-08'))).toContain('closed')
 })
 it('does not confuse a state category with central OBC or grant final eligibility',()=>{
  const result=evaluateEligibility({dateOfBirth:'2003-02-19',qualification:'UG',reservationCategory:'OBC-NCL',domicileState:'Tamil Nadu'} as CandidateProfile,tn)
  expect(result.status).toBe('conditional')
  expect(result.additional.join(' ')).toContain('Central OBC-NCL')
  expect(result.additional.join(' ')).toContain('CA or CMA')
 })
 it('rejects malformed DOBs and impossible percentages',()=>{
  expect(calculateAge('2026-02-30','2026-07-01')).toBeNull()
  expect(parseMarks('Percentage: 65.50%')).toBe(65.5)
  expect(parseMarks('Percentage: 120%')).toBeNull()
 })
})
