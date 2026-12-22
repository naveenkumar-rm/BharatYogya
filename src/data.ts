import type { JobPosting } from './types'
import { reviewedNotices } from './notices.ts'

export const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands',
  'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

export const languages = [
  ['en', 'English'], ['hi', 'हिन्दी'], ['ta', 'தமிழ்'], ['te', 'తెలుగు'],
  ['kn', 'ಕನ್ನಡ'], ['ml', 'മലയാളം'], ['bn', 'বাংলা'], ['mr', 'मराठी'],
  ['gu', 'ગુજરાતી'], ['pa', 'ਪੰਜਾਬੀ'], ['or', 'ଓଡ଼ିଆ'], ['as', 'অসমীয়া'],
  ['ur', 'اردو'], ['sa', 'संस्कृतम्'], ['ne', 'नेपाली'], ['kok', 'कोंकणी'],
  ['mai', 'मैथिली'], ['mni', 'মণিপুরী'], ['brx', 'बोड़ो'], ['doi', 'डोगरी'],
  ['ks', 'کٲشُر'], ['sat', 'ᱥᱟᱱᱛᱟᱲᱤ'], ['sd', 'سنڌي'], ['bho', 'भोजपुरी'],
  ['raj', 'राजस्थानी'], ['mag', 'मगही'], ['hne', 'छत्तीसगढ़ी'], ['tcy', 'ತುಳು'],
  ['bgc', 'हरियाणवी'], ['mwr', 'मारवाड़ी'],
] as const


// Catalogue records represent recruitment routes or search categories, not live vacancies.
// Never populate numerical eligibility criteria without a specific reviewed notice.
type RouteGroup = [string, string, string, JobPosting['jurisdiction'], [string, string, string, string][]]
const nationalGroups: RouteGroup[] = [
  [
    "ssc",
    "Staff Selection Commission",
    "https://ssc.gov.in/",
    "Central",
    [
      [
        "cgl-2026",
        "Combined Graduate Level Examination (SSC CGL)",
        "Administration",
        "UG"
      ],
      [
        "chsl",
        "Combined Higher Secondary Level (SSC CHSL)",
        "Clerical",
        "12th"
      ],
      [
        "mts",
        "Multi-Tasking Staff / Havaldar (SSC MTS)",
        "Support",
        "10th"
      ],
      [
        "gd",
        "General Duty Constable (SSC GD)",
        "Police & Defence",
        "10th"
      ],
      [
        "cpo",
        "Sub-Inspector (SSC CPO)",
        "Police & Defence",
        "UG"
      ],
      [
        "je",
        "Junior Engineer (SSC JE)",
        "Engineering",
        "Diploma,UG"
      ],
      [
        "stenographer",
        "Stenographer Grade C & D",
        "Clerical",
        "12th"
      ],
      [
        "translator",
        "Combined Hindi Translators",
        "Language",
        "PG"
      ],
      [
        "selection-post",
        "Selection Post Examination",
        "Administration",
        "10th,12th,UG"
      ],
      [
        "aso",
        "Assistant Section Officer (CGL route)",
        "Administration",
        "UG"
      ],
      [
        "auditor",
        "Auditor / Accountant (CGL route)",
        "Accounts & Finance",
        "UG"
      ],
      [
        "tax-assistant",
        "Tax Assistant (CGL route)",
        "Accounts & Finance",
        "UG"
      ],
      [
        "inspector",
        "Inspector / Examiner (CGL route)",
        "Administration",
        "UG"
      ],
      [
        "ldc",
        "Lower Division Clerk / Junior Secretariat Assistant (CHSL)",
        "Clerical",
        "12th"
      ],
      [
        "deo",
        "Data Entry Operator (CHSL)",
        "Clerical",
        "12th"
      ]
    ]
  ],
  [
    "upsc",
    "Union Public Service Commission",
    "https://www.upsc.gov.in/exam-notification/",
    "Central",
    [
      [
        "cse",
        "Civil Services Examination (IAS, IPS, IFS and other services)",
        "Administration",
        "UG"
      ],
      [
        "ifos",
        "Indian Forest Service Examination",
        "Forest & Environment",
        "UG"
      ],
      [
        "ese",
        "Engineering Services Examination",
        "Engineering",
        "UG"
      ],
      [
        "cms",
        "Combined Medical Services Examination",
        "Health",
        "UG"
      ],
      [
        "nda",
        "National Defence Academy / Naval Academy Examination",
        "Police & Defence",
        "12th"
      ],
      [
        "cds",
        "Combined Defence Services Examination",
        "Police & Defence",
        "UG"
      ],
      [
        "capf",
        "Central Armed Police Forces Assistant Commandant",
        "Police & Defence",
        "UG"
      ],
      [
        "ies-iss",
        "Indian Economic Service / Indian Statistical Service",
        "Accounts & Finance",
        "UG,PG"
      ],
      [
        "geoscientist",
        "Combined Geo-Scientist Examination",
        "Science & Research",
        "PG"
      ],
      [
        "direct",
        "Direct recruitment (specialist / officer posts)",
        "Administration",
        "UG,PG"
      ]
    ]
  ],
  [
    "rrb",
    "Railway Recruitment Boards",
    "https://www.rrbcdg.gov.in/",
    "Central",
    [
      [
        "ntpc",
        "Non-Technical Popular Categories (RRB NTPC)",
        "Railways",
        "12th,UG"
      ],
      [
        "alp",
        "Assistant Loco Pilot",
        "Railways",
        "ITI,Diploma"
      ],
      [
        "technician",
        "Technician",
        "Railways",
        "ITI,Diploma,UG"
      ],
      [
        "je",
        "Junior Engineer / Depot Material Superintendent",
        "Railways",
        "Diploma,UG"
      ],
      [
        "level1",
        "Level 1 / Group D recruitment",
        "Railways",
        "10th,ITI"
      ],
      [
        "paramedical",
        "Paramedical categories",
        "Health",
        "Diploma,UG"
      ],
      [
        "ministerial",
        "Ministerial & isolated categories",
        "Railways",
        "12th,UG,PG"
      ],
      [
        "rpf",
        "Railway Protection Force Constable / SI",
        "Police & Defence",
        "10th,UG"
      ],
      [
        "apprentice",
        "Railway apprenticeships (training)",
        "Apprenticeships",
        "10th,ITI"
      ]
    ]
  ],
  [
    "ibps",
    "Institute of Banking Personnel Selection",
    "https://www.ibps.in/",
    "Public Sector",
    [
      [
        "po-2026",
        "Probationary Officer / Management Trainee",
        "Banking",
        "UG"
      ],
      [
        "csa",
        "Customer Service Associate (Clerk)",
        "Banking",
        "UG"
      ],
      [
        "so",
        "Specialist Officer",
        "Banking",
        "UG,PG"
      ],
      [
        "rrb-office",
        "Regional Rural Bank Office Assistant",
        "Banking",
        "UG"
      ],
      [
        "rrb-scale1",
        "Regional Rural Bank Officer Scale I",
        "Banking",
        "UG"
      ],
      [
        "rrb-scale23",
        "Regional Rural Bank Officers Scale II & III",
        "Banking",
        "UG,PG"
      ]
    ]
  ],
  [
    "sbi",
    "State Bank of India",
    "https://sbi.co.in/web/careers",
    "Public Sector",
    [
      [
        "po",
        "Probationary Officer",
        "Banking",
        "UG"
      ],
      [
        "ja",
        "Junior Associate",
        "Banking",
        "UG"
      ],
      [
        "sco",
        "Specialist Cadre Officer",
        "Banking",
        "UG,PG"
      ],
      [
        "apprentice",
        "Apprentice (training)",
        "Apprenticeships",
        "UG"
      ]
    ]
  ],
  [
    "rbi",
    "Reserve Bank of India",
    "https://opportunities.rbi.org.in/",
    "Public Sector",
    [
      [
        "grade-b",
        "Grade B Officer",
        "Banking",
        "UG,PG"
      ],
      [
        "assistant",
        "Assistant",
        "Banking",
        "UG"
      ],
      [
        "specialist",
        "Specialist / technical posts",
        "Banking",
        "UG,PG"
      ]
    ]
  ],
  [
    "nabard",
    "NABARD",
    "https://www.nabard.org/",
    "Public Sector",
    [
      [
        "grade-a",
        "Assistant Manager (Grade A)",
        "Banking",
        "UG,PG"
      ],
      [
        "development",
        "Development Assistant",
        "Banking",
        "UG"
      ]
    ]
  ],
  [
    "lic",
    "Life Insurance Corporation of India",
    "https://licindia.in/",
    "Public Sector",
    [
      [
        "aao",
        "Assistant Administrative Officer",
        "Insurance",
        "UG"
      ],
      [
        "ado",
        "Apprentice Development Officer",
        "Insurance",
        "UG"
      ],
      [
        "assistant",
        "Assistant",
        "Insurance",
        "UG"
      ]
    ]
  ],
  [
    "post",
    "Department of Posts",
    "https://indiapost.gov.in/",
    "Central",
    [
      [
        "gds",
        "Gramin Dak Sevak",
        "Postal",
        "10th"
      ],
      [
        "postal",
        "Postal Assistant / Sorting Assistant",
        "Postal",
        "12th,UG"
      ],
      [
        "driver",
        "Staff Car Driver",
        "Postal",
        "10th"
      ],
      [
        "mts",
        "Postal Multi-Tasking Staff",
        "Postal",
        "10th"
      ]
    ]
  ],
  [
    "isro",
    "Indian Space Research Organisation",
    "https://www.isro.gov.in/ISRO_EN/CareerOpportunities.html",
    "Central",
    [
      [
        "scientist",
        "Scientist / Engineer",
        "Science & Research",
        "UG,PG,Doctorate"
      ],
      [
        "technical",
        "Technical / Scientific Assistant",
        "Engineering",
        "Diploma,UG"
      ],
      [
        "technician",
        "Technician / Draughtsman",
        "Technical",
        "ITI"
      ],
      [
        "admin",
        "Administrative Officer / Accounts Officer",
        "Accounts & Finance",
        "UG,PG"
      ],
      [
        "assistant",
        "Assistant / Junior Personnel Assistant",
        "Clerical",
        "UG"
      ]
    ]
  ],
  [
    "drdo",
    "Defence Research and Development Organisation",
    "https://drdo.gov.in/drdo/en/offerings/vacancies/know-more",
    "Central",
    [
      [
        "scientist",
        "Scientist (RAC)",
        "Science & Research",
        "UG,PG,Doctorate"
      ],
      [
        "ceptam",
        "Senior Technical Assistant / Technician (CEPTAM)",
        "Technical",
        "ITI,Diploma,UG"
      ],
      [
        "admin",
        "Administrative & allied cadre",
        "Administration",
        "10th,12th,UG"
      ],
      [
        "research",
        "Research Fellow / Research Associate",
        "Science & Research",
        "PG,Doctorate"
      ]
    ]
  ],
  [
    "army",
    "Indian Army",
    "https://joinindianarmy.nic.in/",
    "Central",
    [
      [
        "agniveer",
        "Army Agniveer entry",
        "Police & Defence",
        "10th,12th,ITI"
      ],
      [
        "officer",
        "Army officer entry schemes",
        "Police & Defence",
        "12th,UG"
      ]
    ]
  ],
  [
    "navy",
    "Indian Navy",
    "https://www.joinindiannavy.gov.in/",
    "Central",
    [
      [
        "agniveer",
        "Navy Agniveer SSR / MR",
        "Police & Defence",
        "10th,12th"
      ],
      [
        "officer",
        "Naval officer entry schemes",
        "Police & Defence",
        "12th,UG"
      ]
    ]
  ],
  [
    "airforce",
    "Indian Air Force",
    "https://careerairforce.gov.in/",
    "Central",
    [
      [
        "afcat",
        "Air Force Common Admission Test (AFCAT)",
        "Police & Defence",
        "UG"
      ],
      [
        "agniveer",
        "Agniveervayu entry",
        "Police & Defence",
        "12th,Diploma"
      ]
    ]
  ],
  [
    "coastguard",
    "Indian Coast Guard",
    "https://joinindiancoastguard.cdac.in/",
    "Central",
    [
      [
        "navik",
        "Navik / Yantrik",
        "Police & Defence",
        "10th,12th,Diploma"
      ],
      [
        "ac",
        "Assistant Commandant",
        "Police & Defence",
        "UG"
      ]
    ]
  ],
  [
    "aiims",
    "AIIMS",
    "https://www.aiimsexams.ac.in/",
    "Central",
    [
      [
        "1",
        "Nursing Officer (NORCET)",
        "Health",
        ""
      ],
      [
        "2",
        "Common Recruitment Examination (CRE)",
        "Health",
        ""
      ],
      [
        "3",
        "Medical / faculty recruitment",
        "Health",
        ""
      ]
    ]
  ],
  [
    "esic",
    "Employees' State Insurance Corporation",
    "https://www.esic.gov.in/recruitments",
    "Central",
    [
      [
        "1",
        "Medical Officer",
        "Health",
        ""
      ],
      [
        "2",
        "Nursing and paramedical recruitment",
        "Health",
        ""
      ],
      [
        "3",
        "Administrative and clerical recruitment",
        "Health",
        ""
      ]
    ]
  ],
  [
    "epfo",
    "Employees' Provident Fund Organisation",
    "https://www.epfindia.gov.in/",
    "Central",
    [
      [
        "1",
        "Enforcement Officer / Accounts Officer",
        "Administration",
        ""
      ],
      [
        "2",
        "Assistant Provident Fund Commissioner",
        "Administration",
        ""
      ],
      [
        "3",
        "Social Security Assistant",
        "Administration",
        ""
      ]
    ]
  ],
  [
    "kvs",
    "Kendriya Vidyalaya Sangathan",
    "https://kvsangathan.nic.in/",
    "Central",
    [
      [
        "1",
        "Primary Teacher",
        "Education",
        ""
      ],
      [
        "2",
        "Trained Graduate Teacher",
        "Education",
        ""
      ],
      [
        "3",
        "Post Graduate Teacher",
        "Education",
        ""
      ],
      [
        "4",
        "Non-teaching posts",
        "Education",
        ""
      ]
    ]
  ],
  [
    "nvs",
    "Navodaya Vidyalaya Samiti",
    "https://navodaya.gov.in/",
    "Central",
    [
      [
        "1",
        "Teaching recruitment",
        "Education",
        ""
      ],
      [
        "2",
        "Non-teaching recruitment",
        "Education",
        ""
      ]
    ]
  ],
  [
    "icar",
    "Indian Council of Agricultural Research",
    "https://icar.gov.in/",
    "Central",
    [
      [
        "1",
        "Agricultural scientist / research recruitment",
        "Agriculture",
        ""
      ],
      [
        "2",
        "Technical and administrative recruitment",
        "Agriculture",
        ""
      ]
    ]
  ],
  [
    "csir",
    "Council of Scientific and Industrial Research",
    "https://www.csir.res.in/",
    "Central",
    [
      [
        "1",
        "Scientist recruitment",
        "Science & Research",
        ""
      ],
      [
        "2",
        "Technical assistant / technician",
        "Science & Research",
        ""
      ],
      [
        "3",
        "Administrative recruitment",
        "Science & Research",
        ""
      ]
    ]
  ],
  [
    "barc",
    "Bhabha Atomic Research Centre",
    "https://www.barc.gov.in/",
    "Central",
    [
      [
        "1",
        "Scientific Officer",
        "Science & Research",
        ""
      ],
      [
        "2",
        "Stipendiary Trainee",
        "Science & Research",
        ""
      ],
      [
        "3",
        "Technical and administrative recruitment",
        "Science & Research",
        ""
      ]
    ]
  ],
  [
    "nia",
    "National Investigation Agency",
    "https://www.nia.gov.in/",
    "Central",
    [
      [
        "1",
        "Investigation and specialist vacancies (check direct/deputation route)",
        "Police & Defence",
        ""
      ]
    ]
  ],
  [
    "fci",
    "Food Corporation of India",
    "https://fci.gov.in/",
    "Public Sector",
    [
      [
        "1",
        "Manager",
        "Agriculture",
        ""
      ],
      [
        "2",
        "Assistant Grade III",
        "Agriculture",
        ""
      ],
      [
        "3",
        "Junior Engineer",
        "Agriculture",
        ""
      ]
    ]
  ],
  [
    "aai",
    "Airports Authority of India",
    "https://www.aai.aero/",
    "Public Sector",
    [
      [
        "1",
        "Junior Executive",
        "Aviation",
        ""
      ],
      [
        "2",
        "Junior / Senior Assistant",
        "Aviation",
        ""
      ],
      [
        "3",
        "Apprentice (training)",
        "Aviation",
        ""
      ]
    ]
  ],
  [
    "ongc",
    "Oil and Natural Gas Corporation",
    "https://ongcindia.com/",
    "Public Sector",
    [
      [
        "1",
        "Graduate trainee / executive recruitment",
        "Energy",
        ""
      ],
      [
        "2",
        "Technical and trade apprenticeships",
        "Energy",
        ""
      ]
    ]
  ],
  [
    "ntpc",
    "NTPC Limited",
    "https://www.ntpc.co.in/",
    "Public Sector",
    [
      [
        "1",
        "Engineering Executive Trainee",
        "Energy",
        ""
      ],
      [
        "2",
        "Experienced professional recruitment",
        "Energy",
        ""
      ],
      [
        "3",
        "Diploma / ITI trainee recruitment",
        "Energy",
        ""
      ]
    ]
  ],
  [
    "bhel",
    "Bharat Heavy Electricals Limited",
    "https://www.bhel.com/",
    "Public Sector",
    [
      [
        "1",
        "Engineer Trainee",
        "Engineering",
        ""
      ],
      [
        "2",
        "Supervisor Trainee",
        "Engineering",
        ""
      ],
      [
        "3",
        "Trade Apprentice",
        "Engineering",
        ""
      ]
    ]
  ],
  [
    "hal",
    "Hindustan Aeronautics Limited",
    "https://hal-india.co.in/",
    "Public Sector",
    [
      [
        "1",
        "Management / Design Trainee",
        "Engineering",
        ""
      ],
      [
        "2",
        "Technician and diploma recruitment",
        "Engineering",
        ""
      ],
      [
        "3",
        "Apprentice (training)",
        "Engineering",
        ""
      ]
    ]
  ],
  [
    "sail",
    "Steel Authority of India Limited",
    "https://sail.co.in/",
    "Public Sector",
    [
      [
        "1",
        "Management Trainee",
        "Engineering",
        ""
      ],
      [
        "2",
        "Operator / Attendant Technician",
        "Engineering",
        ""
      ]
    ]
  ],
  [
    "gail",
    "GAIL India",
    "https://gailonline.com/",
    "Public Sector",
    [
      [
        "1",
        "Executive Trainee",
        "Energy",
        ""
      ],
      [
        "2",
        "Non-executive recruitment",
        "Energy",
        ""
      ]
    ]
  ],
  [
    "iocl",
    "Indian Oil Corporation",
    "https://iocl.com/",
    "Public Sector",
    [
      [
        "1",
        "Officers / engineers",
        "Energy",
        ""
      ],
      [
        "2",
        "Non-executive recruitment",
        "Energy",
        ""
      ],
      [
        "3",
        "Apprentice (training)",
        "Energy",
        ""
      ]
    ]
  ],
  [
    "coal",
    "Coal India Limited",
    "https://www.coalindia.in/",
    "Public Sector",
    [
      [
        "1",
        "Management Trainee",
        "Mining",
        ""
      ],
      [
        "2",
        "Technical and mining recruitment",
        "Mining",
        ""
      ]
    ]
  ],
  [
    "powergrid",
    "Power Grid Corporation of India",
    "https://www.powergrid.in/",
    "Public Sector",
    [
      [
        "1",
        "Engineer Trainee",
        "Energy",
        ""
      ],
      [
        "2",
        "Diploma Trainee",
        "Energy",
        ""
      ],
      [
        "3",
        "Junior Technician Trainee",
        "Energy",
        ""
      ]
    ]
  ],
  [
    "bel",
    "Bharat Electronics Limited",
    "https://bel-india.in/",
    "Public Sector",
    [
      [
        "1",
        "Probationary Engineer",
        "Engineering",
        ""
      ],
      [
        "2",
        "Trainee / Project Engineer",
        "Engineering",
        ""
      ],
      [
        "3",
        "Technician recruitment",
        "Engineering",
        ""
      ]
    ]
  ],
  [
    "sebi",
    "Securities and Exchange Board of India",
    "https://www.sebi.gov.in/",
    "Public Sector",
    [
      [
        "1",
        "Grade A Assistant Manager",
        "Accounts & Finance",
        ""
      ]
    ]
  ],
  [
    "sidbi",
    "Small Industries Development Bank of India",
    "https://www.sidbi.in/",
    "Public Sector",
    [
      [
        "1",
        "Officer Grade A / B",
        "Banking",
        ""
      ]
    ]
  ],
  [
    "niacl",
    "New India Assurance",
    "https://www.newindia.co.in/",
    "Public Sector",
    [
      [
        "1",
        "Administrative Officer",
        "Insurance",
        ""
      ],
      [
        "2",
        "Assistant",
        "Insurance",
        ""
      ]
    ]
  ]
]

const stateCodes = ["ap","ar","as","br","cg","ga","gj","hr","hp","jh","ka","kl","mp","mh","mn","ml","mz","nl","od","pb","rj","sk","tn","ts","tr","up","uk","wb","an","ch","nd","dl","jk","la","ld","py"]
// PSC destinations are listed in UPSC's state commission directory.
const pscHosts = ["psc.ap.gov.in","appsc.gov.in","apsc.nic.in","bpsc.bihar.gov.in","psc.cg.gov.in","gpsc.goa.gov.in","gpsc.gujarat.gov.in","hpsc.gov.in","hppsc.hp.gov.in","www.jpsc.gov.in","kpsc.kar.nic.in","www.keralapsc.gov.in","mppsc.mp.gov.in","mpsc.gov.in","mpscmanipur.gov.in","mpsc.meghalaya.gov.in","mpsc.mizoram.gov.in","npsc.nagaland.gov.in","www.opsc.gov.in","www.ppsc.gov.in","rpsc.rajasthan.gov.in","spsc.sikkim.gov.in","www.tnpsc.gov.in","www.tgpsc.gov.in","tpsc.tripura.gov.in","uppsc.up.nic.in","psc.uk.gov.in","psc.wb.gov.in","","","","","jkpsc.nic.in","","",""]
export const sourceDirectories = [
  { title: 'Employment News', url: 'https://employmentnews.gov.in/', description: 'Official recruitment notices across government and public-sector bodies.' },
  { title: 'National Career Service', url: 'https://ncs.gov.in/', description: 'Government sector job search and employment services.' },
  { title: 'Government directory', url: 'https://igod.gov.in/sg/states', description: 'Official state and UT government departments and portals.' },
  { title: 'State PSC directory', url: 'https://cms.upsc.gov.in/state-public-service-commissions/', description: 'State public service commission links published by UPSC.' },
]

function pathway(id: string, title: string, organisation: string, officialUrl: string, jurisdiction: JobPosting['jurisdiction'], category: string, education: string, state = 'All India', description = 'Recurring or previously advertised recruitment pathway. Check the official source for current vacancies and exact requirements.'): JobPosting {
  return { id, title, organisation, department: organisation, state, jurisdiction, category,
    qualification: [], typicalEducation: education ? education.split(',') : [], minimumAge: 0, maximumAge: 0,
    ageCutoff: '', relaxations: {}, minimumMarks: 0, domicileRequired: false, domicileStates: [],
    closingDate: '', salary: 'Not verified', status: 'Not announced', officialUrl, notificationUrl: officialUrl,
    notificationVersion: 'No specific notification reviewed', lastVerified: '', verified: false, catalogue: true,
    physicalRequired: false, exam: title, description }
}

const national = nationalGroups.flatMap(([prefix, organisation, url, jurisdiction, roles]) => roles.map(([id, title, category, education]) =>
  pathway(prefix + '-' + id, title, organisation, url, jurisdiction, category, education)))

// Search categories, not an assertion of a vacancy or specific agency for each category.
const stateCategories = [
  ['administration', 'Civil services & administrative posts', 'Administration', ''],
  ['clerical', 'Clerk, assistant, accounts & data entry', 'Clerical', ''],
  ['police', 'Police, fire & emergency services', 'Police & Defence', ''],
  ['health', 'Doctors, nurses & allied health', 'Health', ''],
  ['education', 'School teachers, lecturers & non-teaching staff', 'Education', ''],
  ['engineering', 'Engineering, technician & public works', 'Engineering', ''],
  ['local', 'District, municipality & local body recruitment', 'Local Government', ''],
  ['support', 'Drivers, attendants & support staff', 'Support', ''],
  ['forest', 'Forest, agriculture & environment recruitment', 'Forest & Environment', ''],
  ['judiciary', 'Court, legal & judicial recruitment', 'Judiciary', ''],
] as const

const regional = states.flatMap((state, i) => {
  const slug = state.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const jurisdiction = i < 28 ? 'State' : 'Union Territory'
  const portal = 'https://igod.gov.in/sg/' + stateCodes[i].toUpperCase() + '/categories'
  const entries = stateCategories.map(([id, title, category, education]) =>
    pathway(slug + '-' + id, state + ' – ' + title, state + ' government departments (directory)', portal, jurisdiction, category, education, state,
      'Search category for this jurisdiction, not an advertised post. Follow the government directory to the responsible department and check its recruitment notices.'))
  if (pscHosts[i]) entries.unshift(pathway(slug + '-psc', state + ' Public Service Commission recruitments', state + ' Public Service Commission', 'https://' + pscHosts[i] + '/', jurisdiction, 'Administration', '', state))
  return entries
})

const tamilNadu = [
  ['tnpsc-group-i', 'Combined Civil Services – Group I', 'Administration', 'UG'],
  ['tnpsc-group-ii', 'Combined Civil Services – Group II & IIA', 'Administration', 'UG'],
  ['tnpsc-group-iv', 'Combined Civil Services – Group IV (VAO, junior assistant and other posts)', 'Clerical', '10th,12th'],
  ['tnpsc-technical-diploma', 'Combined Technical Services (Diploma / ITI)', 'Technical', 'ITI,Diploma'],
  ['tnpsc-technical-interview', 'Combined Technical Services (Interview posts)', 'Engineering', 'UG,PG'],
  ['tnpsc-technical-non-interview', 'Combined Technical Services (Non-interview posts)', 'Engineering', 'UG,PG'],
  ['tnpsc-app', 'Assistant Public Prosecutor, Grade II', 'Judiciary', 'UG'],
].map(([id,title,category,education]) => pathway(id,title,'Tamil Nadu Public Service Commission','https://tnpsc.gov.in/DynamicPortals/AnnualPlanner/AnnualPlanner.aspx','State',category,education,'Tamil Nadu'))
const tamilBoards = [
  ['tnusrb-si','Sub-Inspector recruitment','Tamil Nadu Uniformed Services Recruitment Board','https://www.tnusrb.tn.gov.in/','Police & Defence','UG'],
  ['tnusrb-constable','Police Constable / Jail Warder / Fireman','Tamil Nadu Uniformed Services Recruitment Board','https://www.tnusrb.tn.gov.in/','Police & Defence','10th'],
  ['tn-trb-teacher','Teacher and lecturer recruitment','Teachers Recruitment Board','https://www.trb.tn.gov.in/','Education','UG,PG'],
  ['tn-mrb-medical','Medical and allied health recruitment','Medical Services Recruitment Board','https://www.mrb.tn.gov.in/','Health','Diploma,UG,PG'],
].map(([id,title,org,url,category,education]) => pathway(id,title,org,url,'State',category,education,'Tamil Nadu'))

// Retain familiar IDs for existing public links. New data is intentionally not treated as open.
export const jobs: JobPosting[] = [...reviewedNotices, ...national, ...tamilNadu, ...tamilBoards, ...regional]
