import type { CandidateProfile, EligibilityStatus, JobPosting } from './types'

export interface EligibilityResult {
  status: EligibilityStatus
  satisfied: string[]
  unsatisfied: string[]
  additional: string[]
  relaxation: number
  explanation: string
}

const qualificationRank: Record<CandidateProfile['qualification'], number> = {
  '10th': 1,
  '12th': 2,
  ITI: 2,
  Diploma: 3,
  UG: 4,
  PG: 5,
  Doctorate: 6,
}

export function calculateAge(dateOfBirth: string, cutoffDate: string) {
  if (!dateOfBirth || !cutoffDate) return null
  const birth = new Date(`${dateOfBirth}T00:00:00`)
  const cutoff = new Date(`${cutoffDate}T00:00:00`)
  if (Number.isNaN(birth.getTime()) || Number.isNaN(cutoff.getTime())) return null

  let age = cutoff.getFullYear() - birth.getFullYear()
  const monthDiff = cutoff.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && cutoff.getDate() < birth.getDate())) age--
  return age
}

export function evaluateEligibility(candidate: CandidateProfile, job: JobPosting): EligibilityResult {
  if (!job.verified) return { status: 'unverified', satisfied: [], unsatisfied: [], additional: ['Review the current official notification for age, education, category, experience and other criteria.'], relaxation: 0, explanation: 'No reviewed notification is available; eligibility cannot be determined.' }
  const satisfied: string[] = []
  const unsatisfied: string[] = []
  const additional: string[] = []
  const age = calculateAge(candidate.dateOfBirth, job.ageCutoff)
  const relaxation = job.relaxations[candidate.reservationCategory] ?? 0

  if (!age) additional.push('Date of birth is required')
  else {
    const effectiveMaximum = job.maximumAge + relaxation
    if (age < job.minimumAge) unsatisfied.push(`Age ${age} is below the minimum age of ${job.minimumAge}`)
    else if (age > effectiveMaximum) unsatisfied.push(`Age ${age} exceeds the maximum age of ${effectiveMaximum} applicable to this profile`)
    else satisfied.push(`Age ${age} is within ${job.minimumAge}-${effectiveMaximum} years`)
  }

  if (candidate.nationality !== 'Indian') unsatisfied.push('Nationality requirements are not satisfied for this recruitment')
  else satisfied.push('Nationality requirement: Indian')

  const candidateRank = qualificationRank[candidate.qualification]
  const accepted = job.qualification.some((q) => candidateRank >= qualificationRank[q as CandidateProfile['qualification']])
  if (!candidate.qualification) additional.push('Highest qualification is required')
  else if (!accepted) unsatisfied.push(`Qualification below the requirement: ${job.qualification.join(' or ')}`)
  else satisfied.push(`Qualification pathway accepted: ${candidate.qualification}`)

  if (candidate.marks === null) additional.push('Minimum marks could not be verified')
  else if (candidate.marks < job.minimumMarks) unsatisfied.push(`Marks ${candidate.marks}% are below ${job.minimumMarks}%`)
  else satisfied.push(`Marks meet the stated minimum of ${job.minimumMarks}%`)

  if (job.domicileRequired) {
    if (!candidate.domicileState) additional.push('Domicile state is required')
    else if (!job.domicileStates.includes(candidate.domicileState)) unsatisfied.push(`Domicile is limited to ${job.domicileStates.join(', ')}`)
    else satisfied.push(`Domicile requirement satisfied for ${candidate.domicileState}`)
  }

  if (job.physicalRequired) {
    if (candidate.heightCm === null) additional.push('Notification-specific height and physical standards must be verified')
    else additional.push('Physical and medical standards require verification against the official notification')
  }

  if (!job.verified) additional.push('Official notification and notification-specific conditions are not fully verified')

  let status: EligibilityStatus
  if (unsatisfied.length) status = 'not_eligible'
  else if (additional.length) status = 'conditional'
  else status = 'eligible'

  if (!job.verified) status = 'unverified'
  if (!age && additional.length) status = 'additional_info'

  const explanation =
    status === 'eligible'
      ? 'Based on the supplied information, the core criteria appear satisfied.'
      : status === 'conditional'
        ? 'Core criteria appear satisfied, but additional or physical criteria need verification.'
        : status === 'not_eligible'
          ? 'One or more supplied criteria do not satisfy the listed requirements.'
          : status === 'additional_info'
            ? 'More candidate information is required before a determination can be made.'
            : 'Official recruitment conditions have not been fully verified.'

  return { status, satisfied, unsatisfied, additional, relaxation, explanation }
}
