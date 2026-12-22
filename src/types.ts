export type EligibilityStatus =
  | 'eligible'
  | 'conditional'
  | 'not_eligible'
  | 'additional_info'
  | 'unverified'

export interface CandidateProfile {
  dateOfBirth: string
  nationality: 'Indian' | 'Other'
  gender: 'Female' | 'Male' | 'Prefer not to say'
  homeState: string
  domicileState: string
  preferredState: string
  reservationCategory: 'General' | 'SC' | 'ST' | 'OBC-NCL' | 'EWS'
  stateReservationCategory?: 'General' | 'BC' | 'BCM' | 'MBC-DNC' | 'SC' | 'SCA' | 'ST' | 'Other' | ''
  centralCertificateConfirmed?: boolean
  professionalQualifications?: string
  tamilKnowledge?: 'Yes' | 'No' | 'Unknown'
  disability: boolean
  exServiceman: boolean
  qualification: '10th' | '12th' | 'ITI' | 'Diploma' | 'UG' | 'PG' | 'Doctorate'
  degreeSpecialisation: string
  marks: number | null
  experienceYears: number
  heightCm: number | null
  spectacles: boolean | null
  preferredJobTypes: string[]
}

export interface JobPosting {
  id: string
  title: string
  organisation: string
  department: string
  state: string
  jurisdiction: 'Central' | 'State' | 'Union Territory' | 'Public Sector'
  category: string
  qualification: string[]
  minimumAge: number
  maximumAge: number
  ageCutoff: string
  relaxations: Partial<Record<CandidateProfile['reservationCategory'], number>>
  minimumMarks: number
  domicileRequired: boolean
  domicileStates: string[]
  closingDate: string
  salary: string
  status: 'Open' | 'Upcoming' | 'Closed' | 'Not announced'
  catalogue?: boolean
  noticeVerified?: boolean
  opensAt?: string
  closesAt?: string
  examDate?: string
  vacancies?: number
  postCode?: string
  requiredEducationText?: string
  screeningRules?: { minAge: number; cutoff: string; generalUpperExclusive?: number; stateReservedUpperExclusive?: number; additional: string[] }
  documentChecklist?: string[]
  typicalEducation?: string[]
  officialUrl: string
  notificationUrl: string
  notificationVersion: string
  lastVerified: string
  verified: boolean
  physicalRequired: boolean
  heightCm?: number
  exam: string
  description: string
}
