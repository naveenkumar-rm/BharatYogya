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
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) || !/^\d{4}-\d{2}-\d{2}$/.test(cutoffDate)) return null
  const birth = new Date(`${dateOfBirth}T00:00:00Z`)
  const cutoff = new Date(`${cutoffDate}T00:00:00Z`)
  if (Number.isNaN(birth.getTime()) || Number.isNaN(cutoff.getTime()) || birth.toISOString().slice(0,10) !== dateOfBirth || cutoff.toISOString().slice(0,10) !== cutoffDate || birth > cutoff) return null
  if (Number.isNaN(birth.getTime()) || Number.isNaN(cutoff.getTime())) return null

  let age = cutoff.getUTCFullYear() - birth.getUTCFullYear()
  const monthDiff = cutoff.getUTCMonth() - birth.getUTCMonth()
  if (monthDiff < 0 || (monthDiff === 0 && cutoff.getUTCDate() < birth.getUTCDate())) age--
  return age
}

export function evaluateEligibility(candidate: CandidateProfile, job: JobPosting): EligibilityResult {
  if (job.screeningRules && job.noticeVerified) {
    const rule = job.screeningRules
    const age = calculateAge(candidate.dateOfBirth,rule.cutoff)
    const satisfied:string[] = [], unsatisfied:string[] = [], additional=[...rule.additional]
    const stateCategory = candidate.stateReservationCategory
    if (age === null) additional.push('Enter a valid birth date before the notification cutoff.')
    else if (age < rule.minAge) unsatisfied.push(`Age ${age} is below the minimum of ${rule.minAge} on ${rule.cutoff}.`)
    else {
      satisfied.push(`Minimum age met: ${age} on ${rule.cutoff}.`)
      const upper = stateCategory === 'General' ? rule.generalUpperExclusive : stateCategory && ['BC','BCM','MBC-DNC','SC','SCA','ST'].includes(stateCategory) && candidate.domicileState === job.state ? rule.stateReservedUpperExclusive : undefined
      if (upper !== undefined) {
        if (age < upper) satisfied.push('Age is within the selected category’s ordinary upper limit.')
        else additional.push('Age exceeds the ordinary limit for the selected category; verify any special concessions before applying.')
      } else additional.push('State category-specific upper age limit needs confirmation; Central OBC-NCL does not establish state reservation.')
    }
    if (job.requiredEducationText) additional.push('Required: ' + job.requiredEducationText)
    return {status:unsatisfied.length ? 'not_eligible' : age === null ? 'additional_info' : 'conditional',satisfied,unsatisfied,additional,relaxation:0,explanation:'Partial screening against the published notice. This is not a final eligibility determination.'}
  }
  if (!job.verified) return { status: 'unverified', satisfied: [], unsatisfied: [], additional: ['Review the current official notification for age, education, category, experience and other criteria.'], relaxation: 0, explanation: 'Eligibility rules have not been fully reviewed; no final determination is available.' }
  const satisfied: string[] = []
  const unsatisfied: string[] = []
  const additional: string[] = []
  const age = calculateAge(candidate.dateOfBirth, job.ageCutoff)
  const centralOBC = candidate.reservationCategory === 'OBC-NCL' && !candidate.centralCertificateConfirmed
  const relaxation = centralOBC ? 0 : job.relaxations[candidate.reservationCategory] ?? 0
  if (centralOBC && job.relaxations['OBC-NCL']) additional.push('Confirm a valid Central OBC non-creamy-layer certificate before using age relaxation.');

  if (age === null) additional.push('Date of birth is required')
  else {
    const effectiveMaximum = job.maximumAge + relaxation
    if (age < job.minimumAge) unsatisfied.push(`Age ${age} is below the minimum age of ${job.minimumAge}`)
    else if (age > effectiveMaximum && centralOBC && age <= effectiveMaximum + (job.relaxations['OBC-NCL'] ?? 0)) additional.push('Age would require the unconfirmed Central OBC concession.')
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
  if (age === null && additional.length) status = 'additional_info'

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
