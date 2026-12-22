import type { JobPosting } from './types'
const tnNotice = 'https://www.tnpsc.gov.in/document/english/CTS%20-Non%20Interview-II%20English.pdf'
const tnPortal = 'https://www.tnpsc.gov.in/English/Notification1.aspx'
const reviewedOn = '2026-12-22'
type TNPost = [string,string,string,string,number,string,string,string]
const tnPosts: TNPost[] = [
  [
    "3740",
    "Assistant Accounts Officer",
    "Tamil Nadu Power Distribution Corporation",
    "Accounts & Finance",
    3,
    "₹56,300–1,78,000",
    "Degree plus CA or CMA final qualification",
    "UG"
  ],
  [
    "3270",
    "Assistant Engineer (Civil)",
    "Tamil Nadu Water Supply and Drainage Board",
    "Engineering",
    39,
    "Level 20",
    "Recognised civil engineering degree",
    "UG"
  ],
  [
    "3275",
    "Assistant Engineer (Mechanical)",
    "Tamil Nadu Water Supply and Drainage Board",
    "Engineering",
    10,
    "Level 20",
    "Recognised mechanical engineering degree",
    "UG"
  ],
  [
    "3857",
    "Assistant Hydro Geologist",
    "Tamil Nadu Water Supply and Drainage Board",
    "Science & Research",
    5,
    "Level 20",
    "B.Sc. Geology as main subject",
    "UG"
  ],
  [
    "3859",
    "Assistant Engineer (Civil)",
    "Greater Chennai Corporation",
    "Engineering",
    96,
    "Level 20",
    "Civil engineering degree or recognised equivalent",
    "UG"
  ],
  [
    "3861",
    "Assistant Engineer (Electrical)",
    "Greater Chennai Corporation",
    "Engineering",
    15,
    "Level 20",
    "Electrical engineering degree or recognised equivalent",
    "UG"
  ],
  [
    "3860",
    "Assistant Engineer (Mechanical)",
    "Greater Chennai Corporation",
    "Engineering",
    11,
    "Level 20",
    "Mechanical engineering degree or recognised equivalent",
    "UG"
  ],
  [
    "3268",
    "Assistant Engineer (Mechanical)",
    "Tamil Nadu Power Distribution Corporation",
    "Engineering",
    206,
    "₹39,800–1,26,500",
    "Mechanical engineering degree or equivalent; Tamil knowledge",
    "UG"
  ],
  [
    "3267",
    "Assistant Engineer (Civil)",
    "Tamil Nadu Power Distribution Corporation",
    "Engineering",
    108,
    "₹39,800–1,26,500",
    "Civil engineering degree or equivalent; Tamil knowledge",
    "UG"
  ],
  [
    "3266",
    "Assistant Engineer (Electrical)",
    "Tamil Nadu Power Distribution Corporation",
    "Engineering",
    539,
    "₹39,800–1,26,500",
    "Electrical and electronics engineering degree or equivalent; Tamil knowledge",
    "UG"
  ],
  [
    "3797",
    "Deputy Manager (Fisheries)",
    "Tamil Nadu Fisheries Development Corporation",
    "Agriculture",
    11,
    "Level 17 (EPF)",
    "B.F.Sc.; specified related M.Sc. qualifications considered only if B.F.Sc. applicants unavailable",
    "UG,PG"
  ],
  [
    "3855",
    "Assistant Engineer (Electrical)",
    "Tamil Nadu Small Industries Development Corporation",
    "Engineering",
    1,
    "Level 17 (EPF)",
    "Electrical and electronics engineering degree; electrical inspectorate C certificate condition",
    "UG"
  ],
  [
    "3273",
    "Assistant Engineer (Civil)",
    "Tamil Nadu Adi Dravidar Housing and Development Corporation",
    "Engineering",
    26,
    "Level 16 (EPF)",
    "Civil engineering bachelor's degree",
    "UG"
  ],
  [
    "3383",
    "Technical Executive (Mechanical)",
    "Tamil Nadu Cements Corporation",
    "Engineering",
    3,
    "Level 15 (EPF)",
    "Refer to section 4.2 for the precise technical qualification",
    "UG"
  ],
  [
    "3604",
    "Executive (P&A)",
    "Tamil Nadu Cements Corporation",
    "Administration",
    1,
    "Level 15 (EPF)",
    "Recognised MSW, MBA, MA Sociology or personnel management and industrial relations master's",
    "PG"
  ],
  [
    "3849",
    "Tester (Chemical)",
    "Tamil Nadu Power Distribution Corporation",
    "Technical",
    92,
    "₹21,100–67,100",
    "B.Sc. Chemistry or equivalent; Tamil knowledge",
    "UG"
  ]
]
export const reviewedNotices: JobPosting[] = tnPosts.map(([postCode,title,department,category,vacancies,salary,requiredEducationText,education]) => ({
  id:'tnpsc-14-2026-' + postCode, title, organisation:'Tamil Nadu Public Service Commission', department, state:'Tamil Nadu', jurisdiction:'State', category,
  qualification:[], typicalEducation:education.split(','), minimumAge:21, maximumAge:34, ageCutoff:'2026-07-01', relaxations:{}, minimumMarks:0, domicileRequired:false, domicileStates:[],
  closingDate:'2027-01-06', opensAt:'2026-12-08T00:00:00+05:30', closesAt:'2027-01-06T23:59:59+05:30', vacancies, salary, status:'Open', officialUrl:tnPortal, notificationUrl:tnNotice,
  notificationVersion:'TNPSC 14/2026, 04 Dec 2026', lastVerified:reviewedOn, noticeVerified:true, verified:false, physicalRequired:true, exam:'TNPSC CTS Non-Interview II', postCode, requiredEducationText,
  description:'Published post under notification 14/2026. Vacancies and dates may be revised; confirm the current notice. Screening is partial.',
  screeningRules:{minAge:21,cutoff:'2026-07-01',generalUpperExclusive:35, ...(!['3266','3267','3268'].includes(postCode) ? {stateReservedUpperExclusive:60}:{}),additional:['Verify exact qualification and its completion date (04 Dec 2026).','Check category certificate, Tamil knowledge, vision standards, special age exceptions and other conditions in the notice.']},
  documentChecklist:['SSLC / HSC or diploma proof','Degree/provisional degree and consolidated marksheet','Professional certificate if specified','Community/PwBD/ex-serviceman certificate if claiming a concession','Equivalence order if applicable','Other documents prescribed in notification 14/2026']
}))
const upscPortal='https://www.upsc.gov.in/exam-notification/'
for (const [id,title,education] of [['cds','Combined Defence Services Examination (I), 2027','UG'],['nda','National Defence Academy and Naval Academy Examination (I), 2027','12th']]) {
  reviewedNotices.push({ id:'upsc-2027-i-'+id,title,organisation:'Union Public Service Commission',department:'Defence services',state:'All India',jurisdiction:'Central',category:'Police & Defence',
    qualification:[],typicalEducation:[education],minimumAge:0,maximumAge:0,ageCutoff:'',relaxations:{},minimumMarks:0,domicileRequired:false,domicileStates:[],closingDate:'2026-12-22',opensAt:'2026-12-02T00:00:00+05:30',closesAt:'2026-12-22T18:00:00+05:30',examDate:'2027-04-11',salary:'See notification',status:'Open',officialUrl:upscPortal,notificationUrl:upscPortal,notificationVersion:'02 Dec 2026',lastVerified:reviewedOn,noticeVerified:true,verified:false,physicalRequired:true,exam:title,description:'Official exam notification and dates reviewed. Academy-specific education, birth-date, marital and medical requirements must be checked in the official PDF.' })
}
