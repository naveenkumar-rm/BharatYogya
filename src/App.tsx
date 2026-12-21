import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, BarChart3, BriefcaseBusiness, Building2, CheckCircle2, Clock3, ExternalLink, Landmark, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { jobs, states } from './data'
import { evaluateEligibility } from './eligibility'
import { applyLanguageDocumentSettings, languageOptions, reviewedLanguages } from './i18n'
import { supabase } from './supabase'
import type { CandidateProfile, EligibilityStatus, JobPosting } from './types'
import './App.css'

const copyrightYear = new Date().getFullYear()

const defaults: CandidateProfile = {
  dateOfBirth: '',
  nationality: 'Indian',
  gender: 'Prefer not to say',
  homeState: 'Tamil Nadu',
  domicileState: 'Tamil Nadu',
  preferredState: 'All India',
  reservationCategory: 'General',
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

function statusClass(status: EligibilityStatus) { return `status status-${status}` }

function Header() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageFilter, setLanguageFilter] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>((localStorage.getItem('theme') as 'light' | 'dark') || 'light')
  useEffect(() => {
    applyLanguageDocumentSettings(i18n.resolvedLanguage || 'en')
  }, [i18n, i18n.resolvedLanguage])
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.dataset.theme = next
  }
  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code)
    localStorage.setItem('bharatyogya-language', code)
    applyLanguageDocumentSettings(code)
  }
  const nav = [['/', t('nav.home')], ['/eligibility', t('nav.eligibility')], ['/central', t('nav.central')], ['/states', t('nav.state')], ['/psu', t('nav.psu')], ['/latest', t('nav.latest')], ['/exams', t('nav.exams')], ['/compare', t('nav.compare')]]
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="BharatYogya home"><img className="brand-mark" src={`${import.meta.env.BASE_URL}favicon.svg?v=2`} width={42} height={42} alt="" /><span><strong className="brand-wordmark"><span className="brand-bharat">Bharat</span><span className="brand-yogya">Yogya</span></strong><small>One Nation. Every Opportunity.</small></span></Link>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([to, label]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <label className="language-select"><span className="sr-only">Language</span>
          <input
            list="language-options"
            value={languageFilter || languageOptions.find(([code]) => code === i18n.resolvedLanguage)?.[1] || 'English'}
            aria-label="Search language"
            onFocus={() => setLanguageFilter('')}
            onChange={(event) => {
              const value = event.target.value
              setLanguageFilter(value)
              const match = languageOptions.find(([, native, english]) =>
                native.toLocaleLowerCase().includes(value.toLocaleLowerCase()) ||
                english.toLocaleLowerCase().includes(value.toLocaleLowerCase()))
              if (match && value.length > 1) changeLanguage(match[0])
            }}
          />
          <datalist id="language-options">{languageOptions.map(([code, native, english]) => <option key={code} value={native}>{english}</option>)}</datalist>
        </label>
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button className="icon-button menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </header>
  )
}

function JobCard({ job, profile }: { job: JobPosting; profile?: CandidateProfile }) {
  const { t } = useTranslation()
  const result = profile ? evaluateEligibility(profile, job) : null
  return (
    <article className="job-card">
      <div className="job-card-head"><span className="job-icon"><Building2 size={20} /></span><div><h3>{job.title}</h3><p>{job.organisation}</p></div>{result && <span className={statusClass(result.status)}>{t(`status.${result.status}`)}</span>}</div>
      <div className="job-meta"><span><Landmark size={14} /> {job.jurisdiction}</span><span><Clock3 size={14} /> Closes {job.closingDate}</span></div>
      <p className="job-description">{job.description}</p>
      <div className="job-card-footer"><span>{job.salary}</span><div><a href={job.notificationUrl} target="_blank" rel="noreferrer" className="text-link">Notification <ExternalLink size={13} /></a><Link to={`/jobs/${job.id}`} className="button small">View details</Link></div></div>
    </article>
  )
}

function QuickEligibility() {
  const navigate = useNavigate()
  const [dob, setDob] = useState('')
  const [qualification, setQualification] = useState<CandidateProfile['qualification']>('UG')
  const [homeState, setHomeState] = useState('Tamil Nadu')
  return (
    <form className="quick-form" onSubmit={(event) => { event.preventDefault(); navigate('/eligibility') }}>
      <label>Date of birth<input type="date" value={dob} onChange={(event) => setDob(event.target.value)} required /></label>
      <label>Qualification<select value={qualification} onChange={(event) => setQualification(event.target.value as CandidateProfile['qualification'])}><option value="10th">10th standard</option><option value="12th">12th standard</option><option value="ITI">ITI</option><option value="Diploma">Diploma</option><option value="UG">Undergraduate degree</option><option value="PG">Postgraduate degree</option><option value="Doctorate">Doctorate</option></select></label>
      <label>Home state<select value={homeState} onChange={(event) => setHomeState(event.target.value)}>{states.map((state) => <option key={state}>{state}</option>)}</select></label>
      <button className="button" type="submit">Check eligibility <ArrowRight size={17} /></button>
    </form>
  )
}

function Home() {
  const { t } = useTranslation()
  return (
    <main>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">{t('hero.eyebrow')}</span><h1>{t('hero.title')} <em>{t('hero.accent')}</em></h1><p>{t('hero.subtitle')}</p><div className="hero-actions"><Link className="button hero-button" to="/eligibility">{t('hero.cta')} <ArrowRight size={18} /></Link><Link className="button secondary" to="/latest">Explore jobs</Link></div></div>
        <div className="hero-panel"><div className="panel-heading"><span>Quick eligibility check</span><BarChart3 size={20} /></div><QuickEligibility /></div>
      </section>
      <section className="stats-strip" aria-label="Platform coverage"><div><strong>36</strong><span>States & Union Territories</span></div><div><strong>6+</strong><span>Recruitment sectors</span></div><div><strong>30</strong><span>Language options</span></div><div><strong>100%</strong><span>Free to use</span></div></section>
      <section className="section"><div className="section-heading"><div><span className="eyebrow">{t('page.latestEyebrow')}</span><h2>{t('page.latestTitle')}</h2></div><Link className="text-link" to="/latest">{t('common.viewDetails')} <ArrowRight size={15} /></Link></div><div className="job-grid">{jobs.slice(0, 4).map((job) => <JobCard key={job.id} job={job} />)}</div></section>
      <section className="browse-section section"><div><span className="eyebrow">{t('page.browseEyebrow')}</span><h2>{t('page.browseTitle')}</h2></div><div className="browse-grid"><Link to="/states" className="browse-card"><Landmark size={22} /><h3>By state</h3><p>Explore 28 states and 8 Union Territories</p><ArrowRight size={16} /></Link><Link to="/eligibility" className="browse-card"><BriefcaseBusiness size={22} /><h3>By qualification</h3><p>10th to doctorate pathways</p><ArrowRight size={16} /></Link><Link to="/latest" className="browse-card"><Building2 size={22} /><h3>By department</h3><p>Administrative, banking and technical</p><ArrowRight size={16} /></Link></div></section>
      <section className="faq section"><div><span className="eyebrow">{t('page.faqEyebrow')}</span><h2>{t('page.faqTitle')}</h2></div><div className="faq-grid"><article><span>1</span><h3>Enter your details</h3><p>Your profile stays in your browser and is not stored without consent.</p></article><article><span>2</span><h3>Compare official criteria</h3><p>Rules are checked deterministically against notification-specific conditions.</p></article><article><span>3</span><h3>Verify before applying</h3><p>Always confirm the official notification and application requirements.</p></article></div></section>
    </main>
  )
}

function EligibilityPage() {
  const [step, setStep] = useState(1)
  const [profile, setProfile] = useState<CandidateProfile>(defaults)
  const [submitted, setSubmitted] = useState(false)
  const results = useMemo(() => submitted ? jobs.map((job) => ({ job, result: evaluateEligibility(profile, job) })) : [], [submitted, profile])
  const update = <K extends keyof CandidateProfile>(key: K, value: CandidateProfile[K]) => setProfile((current) => ({ ...current, [key]: value }))

  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">Eligibility checker</span><h1>Find recruitment that matches you</h1><p>Complete your profile once. Review official criteria before applying.</p></div>
      {!submitted ? (
        <div className="checker-layout">
          <aside className="stepper">
            {['Basic information', 'Education', 'Physical criteria', 'Job preferences'].map((label, index) => (
              <button type="button" key={label} className={step === index + 1 ? 'active' : ''} onClick={() => setStep(index + 1)}><span>{index + 1}</span>{label}</button>
            ))}
          </aside>
          <form className="checker-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            {step === 1 && <fieldset><legend>Basic information</legend>
              <label>Date of birth<input type="date" value={profile.dateOfBirth} onChange={(event) => update('dateOfBirth', event.target.value)} required /></label>
              <label>Nationality<select value={profile.nationality} onChange={(event) => update('nationality', event.target.value as CandidateProfile['nationality'])}><option>Indian</option><option>Other</option></select></label>
              <label>Home state<select value={profile.homeState} onChange={(event) => update('homeState', event.target.value)}>{states.map((state) => <option key={state}>{state}</option>)}</select></label>
              <label>Domicile state<select value={profile.domicileState} onChange={(event) => update('domicileState', event.target.value)}>{states.map((state) => <option key={state}>{state}</option>)}</select></label>
              <label>Reservation category<select value={profile.reservationCategory} onChange={(event) => update('reservationCategory', event.target.value as CandidateProfile['reservationCategory'])}><option>General</option><option>SC</option><option>ST</option><option>OBC-NCL</option><option>EWS</option></select></label>
            </fieldset>}
            {step === 2 && <fieldset><legend>Education</legend>
              <label>Highest qualification<select value={profile.qualification} onChange={(event) => update('qualification', event.target.value as CandidateProfile['qualification'])}><option value="10th">10th</option><option value="12th">12th</option><option value="ITI">ITI</option><option value="Diploma">Diploma</option><option value="UG">Undergraduate</option><option value="PG">Postgraduate</option><option value="Doctorate">Doctorate</option></select></label>
              <label>Degree specialisation<input value={profile.degreeSpecialisation} onChange={(event) => update('degreeSpecialisation', event.target.value)} /></label>
              <label>Marks percentage<input type="number" min="0" max="100" value={profile.marks ?? ''} onChange={(event) => update('marks', event.target.value === '' ? null : Number(event.target.value))} /></label>
              <label>Work experience (years)<input type="number" min="0" value={profile.experienceYears} onChange={(event) => update('experienceYears', Number(event.target.value))} /></label>
            </fieldset>}
            {step === 3 && <fieldset><legend>Physical criteria <small>Only used for relevant recruitments</small></legend>
              <label>Height (cm)<input type="number" min="0" value={profile.heightCm ?? ''} onChange={(event) => update('heightCm', event.target.value === '' ? null : Number(event.target.value))} /></label>
              <label>Wearing spectacles<select value={profile.spectacles === null ? 'unknown' : profile.spectacles ? 'yes' : 'no'} onChange={(event) => update('spectacles', event.target.value === 'unknown' ? null : event.target.value === 'yes')}><option value="unknown">Unknown</option><option value="yes">Yes</option><option value="no">No</option></select></label>
            </fieldset>}
            {step === 4 && <fieldset><legend>Job preferences</legend>{['Central Government', 'State Government', 'Public-sector jobs', 'Railways', 'Banking', 'Administration', 'Technical'].map((preference) => <label className="checkbox" key={preference}><input type="checkbox" checked={profile.preferredJobTypes.includes(preference)} onChange={(event) => update('preferredJobTypes', event.target.checked ? [...profile.preferredJobTypes, preference] : profile.preferredJobTypes.filter((item) => item !== preference))} />{preference}</label>)}</fieldset>}
            <div className="form-actions">
              {step > 1 && <button type="button" className="button secondary" onClick={() => setStep(step - 1)}>Back</button>}
              {step < 4 ? <button type="button" className="button" onClick={() => setStep(step + 1)}>Continue <ArrowRight size={17} /></button> : <button type="submit" className="button">View eligibility results</button>}
            </div>
          </form>
        </div>
      ) : (
        <section className="results">
          <div className="result-summary"><div><strong>{results.length}</strong><span>Matching recruitments</span></div><div><strong>{results.filter(({ result }) => result.status === 'eligible').length}</strong><span>Eligible</span></div><div><strong>{results.filter(({ result }) => result.status === 'conditional').length}</strong><span>Conditional</span></div><div><strong>{results.filter(({ result }) => result.status === 'unverified').length}</strong><span>Needs verification</span></div></div>
          <div className="job-grid">{results.map(({ job, result }) => <div className="result-card" key={job.id}><JobCard job={job} profile={profile} /><div className="explanation"><strong>{result.explanation}</strong>{result.satisfied.length > 0 && <p><CheckCircle2 size={14} /> {result.satisfied.join('. ')}</p>}<p className={result.unsatisfied.length ? 'unsatisfied' : ''}>{result.unsatisfied.join('. ')}</p>{result.additional.length > 0 && <p>Additional verification: {result.additional.join('. ')}</p>}</div></div>)}</div>
          <button className="button secondary" type="button" onClick={() => setSubmitted(false)}>Edit profile</button>
        </section>
      )}
    </main>
  )
}

function JobDirectory({ jurisdiction }: { jurisdiction?: string }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const filtered = jobs.filter((job) => (!jurisdiction || job.jurisdiction === jurisdiction) && (category === 'All' || job.category === category) && (status === 'All' || job.status === status) && (`${job.title} ${job.organisation} ${job.state}`.toLowerCase().includes(query.toLowerCase())))
  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">Recruitment directory</span><h1>{jurisdiction ? `${jurisdiction} jobs` : 'Latest government jobs'}</h1></div>
      <div className="filters"><label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title or organisation" /></label><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{[...new Set(jobs.map((job) => job.category))].map((item) => <option key={item}>{item}</option>)}</select><select value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option><option>Open</option><option>Upcoming</option><option>Closed</option></select></div>
      <div className="job-grid">{filtered.map((job) => <JobCard key={job.id} job={job} />)}</div>
      {filtered.length === 0 && <div className="empty-state">No recruitments match these filters.</div>}
    </main>
  )
}

function JobDetails() {
  const { id } = useParams()
  const job = jobs.find((item) => item.id === id)
  if (!job) return <main className="inner-page"><h1>Job not found</h1></main>
  return (
    <main className="inner-page"><div className="detail-card"><span className="eyebrow">{job.jurisdiction} recruitment</span><h1>{job.title}</h1><p>{job.organisation} · {job.department}</p><div className="detail-grid"><div><span>Age criteria</span><strong>{job.minimumAge}-{job.maximumAge} years</strong></div><div><span>Age cutoff</span><strong>{job.ageCutoff}</strong></div><div><span>Qualification</span><strong>{job.qualification.join(', ')}</strong></div><div><span>Closing date</span><strong>{job.closingDate}</strong></div><div><span>Salary</span><strong>{job.salary}</strong></div><div><span>Verification</span><strong>{job.verified ? 'Verified' : 'Official source link not fully verified'}</strong></div></div><p className="not-announced">Missing details are shown as “Not announced” or “Not verified”. This listing does not replace the official notification.</p><div className="detail-actions"><a className="button" href={job.notificationUrl} target="_blank" rel="noreferrer">Official notification <ExternalLink size={16} /></a><a className="button secondary" href={job.officialUrl} target="_blank" rel="noreferrer">Official website <ExternalLink size={16} /></a></div></div></main>
  )
}

function StateDirectory() {
  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">36 jurisdictions</span><h1>Browse by state or Union Territory</h1><p>Recruitment authority coverage across every State and Union Territory.</p></div>
      <div className="browse-grid">
        {states.map((state) => (
          <Link to="/latest" className="browse-card" key={state}>
            <Landmark size={22} /><h3>{state}</h3><p>State recruitment, PSC, police, health and department opportunities</p><ArrowRight size={16} />
          </Link>
        ))}
      </div>
    </main>
  )
}

function ExamDirectory() {
  const exams = [...new Set(jobs.map((job) => job.exam))]
  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">Examination directory</span><h1>Recurring recruitments</h1><p>Confirm current notifications and eligibility with the recruiting authority.</p></div>
      <div className="browse-grid">
        {exams.map((exam) => <Link to="/latest" className="browse-card" key={exam}><BriefcaseBusiness size={22} /><h3>{exam}</h3><p>Recurring examination and recruitment directory entry</p><ArrowRight size={16} /></Link>)}
      </div>
    </main>
  )
}

function CompareJobs() {
  const [first, setFirst] = useState(jobs[0]?.id || '')
  const [second, setSecond] = useState(jobs[1]?.id || '')
  const a = jobs.find((job) => job.id === first)
  const b = jobs.find((job) => job.id === second)
  const rows = [
    ['Organisation', a?.organisation, b?.organisation],
    ['Jurisdiction', a?.jurisdiction, b?.jurisdiction],
    ['Age range', a ? `${a.minimumAge}-${a.maximumAge}` : '', b ? `${b.minimumAge}-${b.maximumAge}` : ''],
    ['Qualification', a?.qualification.join(', '), b?.qualification.join(', ')],
    ['Closing date', a?.closingDate, b?.closingDate],
    ['Salary', a?.salary, b?.salary],
  ]
  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">Job comparison</span><h1>Compare recruitment criteria</h1></div>
      <div className="filters">
        <select value={first} onChange={(event) => setFirst(event.target.value)}>{jobs.map((job) => <option value={job.id} key={job.id}>{job.title}</option>)}</select>
        <select value={second} onChange={(event) => setSecond(event.target.value)}>{jobs.map((job) => <option value={job.id} key={job.id}>{job.title}</option>)}</select>
      </div>
      <div className="detail-card"><div className="detail-grid">{rows.map(([label, left, right]) => <div key={label}><span>{label}</span><strong>{left || 'Not announced'} / {right || 'Not announced'}</strong></div>)}</div></div>
    </main>
  )
}

function AdminPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [signedIn, setSignedIn] = useState(false)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSignedIn(Boolean(data.session)))
  }, [])

  const signIn = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) {
      setMessage('Supabase is not configured.')
      return
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage(error.message)
    else setSignedIn(true)
  }

  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">Restricted</span><h1>Administrator portal</h1></div>
      {signedIn ? (
        <div className="detail-card"><h2>Administrator tools</h2><p>Review notifications, approve source imports, manage listings and audit changes using Supabase Auth and Row Level Security.</p></div>
      ) : (
        <form className="checker-form" onSubmit={signIn}>
          <fieldset><legend>Sign in</legend><label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label></fieldset>
          {message && <p>{message}</p>}<div className="form-actions"><button className="button" type="submit">Sign in</button></div>
        </form>
      )}
    </main>
  )
}

function InformationPage({ title }: { title: string }) {
  return (
    <main className="inner-page">
      <div className="detail-card"><span className="eyebrow">BharatYogya</span><h1>{title}</h1>
        {title === 'About Us' && <p>BharatYogya is an independent, free platform that helps users understand recruitment eligibility. It does not represent or endorse any government authority.</p>}
        {title === 'Privacy Policy' && <p>Eligibility inputs are processed locally when possible. The platform does not require Aadhaar numbers or identity documents. Supabase analytics may use privacy-safe aggregate event records only after configuration.</p>}
        {title === 'Terms of Service' && <p>Eligibility results are indicative, not guarantees of employment or medical clearance. Users must verify every official notification and application deadline.</p>}
      </div>
    </main>
  )
}

function Footer() {
  return (
    <footer><div className="footer-main"><div><div className="brand footer-brand"><img className="brand-mark" src={`${import.meta.env.BASE_URL}favicon.svg?v=2`} width={42} height={42} alt="" /><span><strong className="brand-wordmark"><span className="brand-bharat">Bharat</span><span className="brand-yogya">Yogya</span></strong><small lang="hi">भारत योग्य</small><small>One Nation. Every Opportunity.</small></span></div></div><div><h3>Platform</h3><Link to="/eligibility">Check eligibility</Link><Link to="/latest">Latest jobs</Link><Link to="/central">Central jobs</Link><Link to="/exams">Exam directory</Link></div><div><h3>Information</h3><Link to="/about">About us</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of service</Link><Link to="/admin">Administrator portal</Link></div><div><h3>Traffic</h3><span>Views: Temporarily unavailable</span><span>Visits: Temporarily unavailable</span><span>Eligibility checks: 0</span></div></div><p className="disclaimer">BharatYogya is an independent informational platform and is not affiliated with the Government of India, any State Government, or any recruiting authority. Eligibility results are indicative and based on available recruitment criteria. Users must verify the official recruitment notification before applying.</p><div className="copyright"><span>© {copyrightYear} BharatYogya</span><a href="https://github.com/naveenkumar-rm/BharatYogya" target="_blank" rel="noreferrer">GitHub repository</a></div></footer>
  )
}

function AppShell() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const locale = i18n.resolvedLanguage || 'en'

  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.getItem('theme') || 'light'
  }, [])

  useEffect(() => {
    const pageSeo: Record<string, { title: string; description: string }> = {
      '/': { title: 'BharatYogya – Government Job Eligibility Checker India', description: 'Discover Indian government jobs matching your age, education, qualifications and recruitment eligibility. Explore Central and State Government opportunities with BharatYogya.' },
      '/eligibility': { title: 'Government Job Eligibility Checker | BharatYogya', description: 'Check eligibility for Indian Central Government, State Government and public-sector jobs using age, education, domicile and reservation details.' },
      '/central': { title: 'Central Government Job Eligibility | BharatYogya', description: 'Explore Central Government recruitments and check matching eligibility criteria.' },
      '/states': { title: 'State Government Jobs and Eligibility | BharatYogya', description: 'Browse government recruitment opportunities across all Indian States and Union Territories.' },
      '/psu': { title: 'PSU and Banking Job Eligibility | BharatYogya', description: 'Explore public-sector undertaking and banking recruitment eligibility criteria.' },
      '/latest': { title: 'Latest Government Recruitment Notifications | BharatYogya', description: 'Review open, upcoming and recent government recruitment notifications with official sources.' },
      '/exams': { title: 'Government Examination Directory | BharatYogya', description: 'Explore government examinations including SSC, UPSC, railway, banking and state recruitment exams.' },
      '/compare': { title: 'Compare Government Jobs | BharatYogya', description: 'Compare government job age limits, qualifications, salaries and application deadlines.' },
      '/about': { title: 'About BharatYogya', description: 'Learn how BharatYogya provides independent government job eligibility information.' },
    }
    const seo = pageSeo[location.pathname] || {
      title: 'Government Job Eligibility | BharatYogya',
      description: 'Independent information for Indian government recruitment eligibility.',
    }
    document.title = seo.title
    const setMeta = (selector: string, attr: 'name' | 'property', value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${selector}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attr, selector)
        document.head.appendChild(element)
      }
      element.setAttribute('content', value)
    }
    setMeta('description', 'name', seo.description)
    setMeta('og:title', 'property', seo.title)
    setMeta('og:description', 'property', seo.description)
    setMeta('twitter:card', 'name', 'summary_large_image')
    setMeta('twitter:title', 'name', seo.title)
    setMeta('twitter:description', 'name', seo.description)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `https://naveenkumar-rm.github.io/BharatYogya${location.pathname === '/' ? '/' : location.pathname}`
  }, [location.pathname])

  useEffect(() => {
    const handleLanguageChange = (code: string) => {
      localStorage.setItem('bharatyogya-language', code)
      applyLanguageDocumentSettings(code)
    }
    i18n.on('languageChanged', handleLanguageChange)
    applyLanguageDocumentSettings(locale)
    return () => i18n.off('languageChanged', handleLanguageChange)
  }, [i18n, locale])

  return (
    <>
      <Header />
      {!reviewedLanguages.has(locale) && (
        <div className="translation-notice" role="status">{t('notice.unreviewed')}</div>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eligibility" element={<EligibilityPage />} />
        <Route path="/central" element={<JobDirectory jurisdiction="Central" />} />
        <Route path="/psu" element={<JobDirectory jurisdiction="Public Sector" />} />
        <Route path="/latest" element={<JobDirectory />} />
        <Route path="/states" element={<StateDirectory />} />
        <Route path="/states/:state" element={<StateDirectory />} />
        <Route path="/exams" element={<ExamDirectory />} />
        <Route path="/compare" element={<CompareJobs />} />
        <Route path="/about" element={<InformationPage title="About Us" />} />
        <Route path="/privacy" element={<InformationPage title="Privacy Policy" />} />
        <Route path="/terms" element={<InformationPage title="Terms of Service" />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
      </Routes>
      <Footer />
    </>
  )
}

export default function App() { return <BrowserRouter basename="/BharatYogya"><AppShell /></BrowserRouter> }
