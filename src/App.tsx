import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, BarChart3, BriefcaseBusiness, Building2, CheckCircle2, Clock3, ExternalLink, Landmark, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { jobs, states, sourceDirectories } from './data'
import { evaluateEligibility } from './eligibility'
import { applyLanguageDocumentSettings, languageOptions, selectLanguage, translatedLanguages } from './i18n'
import { supabase } from './supabase'
import type { CandidateProfile, EligibilityStatus, JobPosting } from './types'
import { SaveJob, Reminder, Documents, SavedPage, CalendarPage, MarksAssistant, InstallButton } from './localTools'
import { deadlineLabel, downloadFile, recruitmentStatus } from './features'
import { SourceMonitor } from './sourceMonitor'
import { getDeviceMetrics, readGlobalMetrics, recordMetric, recordVisit } from './metrics'
import './App.css'

const copyrightYear = new Date().getFullYear()

const defaults: CandidateProfile = {
  dateOfBirth: '',
  nationality: 'Indian',
  gender: 'Prefer not to say',
  homeState: '',
  domicileState: '',
  preferredState: 'All India',
  reservationCategory: 'General',
  disability: false,
  exServiceman: false,
  qualification: 'UG',
  degreeSpecialisation: '',
  marks: null,
  experienceYears: 0,
  heightCm: null,
  spectacles: null,
  preferredJobTypes: [],
}

function statusClass(status: EligibilityStatus) { return `status status-${status}` }

function Header() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>((localStorage.getItem('theme') as 'light' | 'dark') || 'light')
  useEffect(() => {
    applyLanguageDocumentSettings(i18n.language || 'en')
  }, [i18n, i18n.language])
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.dataset.theme = next
  }
  const nav = [['/', t('nav.home')], ['/eligibility', t('nav.eligibility')], ['/latest', t('ui.browse')], ['/saved', t('tools.savedJobs')]]
  const more = [['/states', t('nav.state')], ['/calendar',t('tools.calendar')], ['/central', t('nav.central')], ['/psu', t('nav.psu')], ['/exams', t('nav.exams')], ['/compare', t('nav.compare')]]
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="BharatYogya home"><img className="brand-mark" src={`${import.meta.env.BASE_URL}favicon.svg?v=2`} width={42} height={42} alt="" /><span><strong className="brand-wordmark"><span className="brand-bharat">Bharat</span><span className="brand-yogya">Yogya</span></strong><small>One Nation. Every Opportunity.</small></span></Link>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([to, label]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        <details className="more-nav"><summary>{t('ui.more')}</summary><div>{more.map(([to, label]) => <Link key={to} to={to} onClick={(event) => { event.currentTarget.closest('details')?.removeAttribute('open'); setMenuOpen(false) }}>{label}</Link>)}</div></details>
      </nav>
      <div className="header-actions"><InstallButton />
        <label className="language-select"><span className="sr-only">{t('ui.language')}</span>
          <select aria-label={t('ui.language')} value={i18n.language || 'en'} onChange={(event) => { void selectLanguage(event.target.value) }}>
            {languageOptions.map(([code, native, english]) => <option key={code} value={code}>{native}{native === english ? '' : ' · ' + english}{code === 'en' ? '' : translatedLanguages.has(code) ? ' (partial)' : ' (English fallback)'}</option>)}
          </select>
        </label>
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button className="icon-button menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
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
      <div className="job-meta"><span><Landmark size={14} /> {job.jurisdiction}</span><span><Clock3 size={14} /> {job.noticeVerified || job.verified ? `${recruitmentStatus(job)} · ${job.closingDate}` : t('tools.notConfirmed')}</span></div>
      <p className="job-description">{job.description}</p>{job.noticeVerified && <p className="notice-label">{t('tools.verifiedNotice')} · {deadlineLabel(job)}{job.vacancies!==undefined ? ' · '+job.vacancies+' advertised posts' : ''}</p>}
      <div className="job-card-footer"><span>{job.noticeVerified || job.verified ? job.salary : job.typicalEducation?.length ? 'Typical education: ' + job.typicalEducation.join(' / ') : 'See official criteria'}</span><div><SaveJob job={job}/><a href={job.notificationUrl} target="_blank" rel="noreferrer" className="text-link">{t('ui.officialSource')} <ExternalLink size={13} /></a><Link to={`/jobs/${job.id}/`} className="button small">{t('common.viewDetails')}</Link></div></div>
    </article>
  )
}

const qualificationOptions: [CandidateProfile['qualification'], string][] = [['10th', 'qualification10'], ['12th', 'qualification12'], ['ITI', 'ITI'], ['Diploma', 'diploma'], ['UG', 'undergraduate'], ['PG', 'postgraduate'], ['Doctorate', 'doctorate']]
function QualificationOptions() {
  const { t } = useTranslation()
  return <><option value="">{t('ui.chooseQualification')}</option>{qualificationOptions.map(([value, label]) => <option value={value} key={value}>{label === 'ITI' ? label : t('ui.' + label)}</option>)}</>
}
function StateOptions() {
  const { t } = useTranslation()
  return <><option value="">{t('ui.choose')}</option>{states.map((state) => <option key={state} value={state}>{state}</option>)}</>
}
function today() { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-') }

function QuickEligibility() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [dob, setDob] = useState('')
  const [qualification, setQualification] = useState<CandidateProfile['qualification'] | ''>('')
  const [homeState, setHomeState] = useState('')
  return (
    <form className="quick-form" onSubmit={(event) => { event.preventDefault(); navigate('/eligibility', { state: { dob, qualification, homeState } }) }}>
      <label>{t('ui.dob')}<input type="date" max={today()} value={dob} onChange={(event) => setDob(event.target.value)} required /></label>
      <label>{t('ui.qualification')}<select value={qualification} onChange={(event) => setQualification(event.target.value as CandidateProfile['qualification'])} required><QualificationOptions /></select></label>
      <label>{t('ui.state')}<select value={homeState} onChange={(event) => setHomeState(event.target.value)} required><StateOptions /></select></label>
      <button className="button" type="submit">{t('nav.eligibility')} <ArrowRight size={17} /></button>
    </form>
  )
}

function Home() {
  const { t } = useTranslation()
  return (
    <main>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">{t('hero.eyebrow')}</span><h1>{t('hero.title')} <em>{t('hero.accent')}</em></h1><p>{t('hero.subtitle')}</p><div className="hero-actions"><Link className="button hero-button" to="/eligibility">{t('hero.cta')} <ArrowRight size={18} /></Link><Link className="button secondary" to="/latest">{t('ui.explore')}</Link></div></div>
        <div className="hero-panel"><div className="panel-heading"><span>{t('ui.quick')}</span><BarChart3 size={20} /></div><QuickEligibility /></div>
      </section>
      <section className="stats-strip" aria-label="Platform coverage"><div><strong>36</strong><span>{t('ui.coverage')}</span></div><div><strong>{jobs.length}</strong><span>Recruitment pathways</span></div><div><strong>30</strong><span>{t('ui.options')}</span></div><div><strong>100%</strong><span>{t('ui.free')}</span></div></section>
      <section className="section"><div className="section-heading"><div><span className="eyebrow">{t('page.latestEyebrow')}</span><h2>Recruitment pathways</h2><p>Explore recurring exams and official recruitment sources. Current openings must be confirmed.</p></div><Link className="text-link" to="/latest">{t('common.viewDetails')} <ArrowRight size={15} /></Link></div><div className="job-grid">{jobs.slice(0, 4).map((job) => <JobCard key={job.id} job={job} />)}</div></section>
      <section className="browse-section section"><div><span className="eyebrow">{t('page.browseEyebrow')}</span><h2>{t('page.browseTitle')}</h2></div><div className="browse-grid"><Link to="/states" className="browse-card"><Landmark size={22} /><h3>{t('ui.browseState')}</h3><p>Explore 28 states and 8 Union Territories</p><ArrowRight size={16} /></Link><Link to="/eligibility" className="browse-card"><BriefcaseBusiness size={22} /><h3>{t('ui.browseQualification')}</h3><p>10th to doctorate pathways</p><ArrowRight size={16} /></Link><Link to="/latest" className="browse-card"><Building2 size={22} /><h3>{t('ui.browseDepartment')}</h3><p>Administrative, banking and technical</p><ArrowRight size={16} /></Link></div></section>
      <section className="faq section"><div><span className="eyebrow">{t('page.faqEyebrow')}</span><h2>{t('page.faqTitle')}</h2></div><div className="faq-grid"><article><span>1</span><h3>{t('ui.profile')}</h3><p>Your profile stays in your browser and is not stored without consent.</p></article><article><span>2</span><h3>{t('ui.criteria')}</h3><p>Rules are checked deterministically against notification-specific conditions.</p></article><article><span>3</span><h3>{t('ui.beforeApply')}</h3><p>Always confirm the official notification and application requirements.</p></article></div></section>
    </main>
  )
}

function EligibilityPage() {
  const { t } = useTranslation()
  const { state } = useLocation()
  const initial = state as { dob?: string; qualification?: CandidateProfile['qualification']; homeState?: string } | null
  const [step, setStep] = useState(1)
  const [profile, setProfile] = useState<CandidateProfile>(() => ({ ...defaults, dateOfBirth: initial?.dob || '', qualification: initial?.qualification || 'UG', homeState: initial?.homeState || '' }))
  const [qualificationChosen, setQualificationChosen] = useState(Boolean(initial?.qualification))
  const [submitted, setSubmitted] = useState(false)
  const [resultLimit, setResultLimit] = useState(12)
  const [resultScope, setResultScope] = useState('relevant')
  const results = useMemo(() => submitted ? jobs.filter(job => resultScope === 'all' || job.state === 'All India' || job.state === profile.homeState || job.state === profile.domicileState).map((job) => ({ job, result: evaluateEligibility(profile, job) })).sort((a,b) => (Number(recruitmentStatus(b.job)==='Open')*4+Number(b.job.typicalEducation?.includes(profile.qualification)||false)*2+Number(b.result.status==='conditional'))-(Number(recruitmentStatus(a.job)==='Open')*4+Number(a.job.typicalEducation?.includes(profile.qualification)||false)*2+Number(a.result.status==='conditional'))) : [], [submitted, profile, resultScope])
  const update = <K extends keyof CandidateProfile>(key: K, value: CandidateProfile[K]) => setProfile((current) => ({ ...current, [key]: value }))
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (step < 3) setStep(step + 1)
    else { setSubmitted(true); recordMetric('checks') }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <main className="inner-page">
      <div className="page-heading"><h1>{t('ui.heading')}</h1><p>{t('ui.instructions')}</p></div>
      {!submitted ? (
        <div className="checker-layout">
          <aside className="stepper" aria-label={t('ui.step', { current: step, total: 3 })}>
            {['basic', 'education', 'physical'].map((label, index) => (
              <button type="button" key={label} disabled={index + 1 > step} aria-current={step === index + 1 ? 'step' : undefined} className={step === index + 1 ? 'active' : ''} onClick={() => setStep(index + 1)}><span>{index + 1}</span>{t('ui.' + label)}</button>
            ))}
          </aside>
          <form className="checker-form" onSubmit={submit}>
            <p className="step-label">{t('ui.step', { current: step, total: 3 })}</p>
            {step === 1 && <fieldset><legend>{t('ui.basic')}</legend>
              <label>{t('ui.dob')}<input type="date" max={today()} value={profile.dateOfBirth} onChange={(event) => update('dateOfBirth', event.target.value)} required /></label>
              <label>{t('ui.state')}<select value={profile.homeState} onChange={(event) => update('homeState', event.target.value)} required><StateOptions /></select></label>
              <label>{t('ui.nationality')}<select value={profile.nationality} onChange={(event) => update('nationality', event.target.value as CandidateProfile['nationality'])}><option value="Indian">{t('ui.indian')}</option><option value="Other">{t('ui.other')}</option></select></label>
              <label>{t('ui.category')}<select value={profile.reservationCategory} onChange={(event) => update('reservationCategory', event.target.value as CandidateProfile['reservationCategory'])}><option value="General">{t('ui.general')}</option><option>SC</option><option>ST</option><option>OBC-NCL</option><option>EWS</option></select></label>{profile.reservationCategory==='OBC-NCL'&&<label className="inline-check"><input type="checkbox" checked={!!profile.centralCertificateConfirmed} onChange={e=>update('centralCertificateConfirmed',e.target.checked)}/>{t('tools.centralCertificate')}</label>}<label>{t('tools.stateCategory')}<select value={profile.stateReservationCategory||''} onChange={e=>update('stateReservationCategory',e.target.value as CandidateProfile['stateReservationCategory'])}><option value="">{t('ui.unknown')}</option>{['General','BC','BCM','MBC-DNC','SC','SCA','ST','Other'].map(cat=><option key={cat}>{cat}</option>)}</select></label>
              <label>{t('ui.domicile')}<select value={profile.domicileState} onChange={(event) => update('domicileState', event.target.value)}><StateOptions /></select></label>
            </fieldset>}
            {step === 2 && <fieldset><legend>{t('ui.education')}</legend>
              <label>{t('ui.qualification')}<select value={qualificationChosen ? profile.qualification : ''} onChange={(event) => { setQualificationChosen(Boolean(event.target.value)); if (event.target.value) update('qualification', event.target.value as CandidateProfile['qualification']) }} required><QualificationOptions /></select></label>
              <label>{t('ui.degree')}<input value={profile.degreeSpecialisation} onChange={(event) => update('degreeSpecialisation', event.target.value)} /></label>
              <label>{t('ui.marks')}<input type="number" min="0" max="100" step="0.01" value={profile.marks ?? ''} onChange={(event) => update('marks', event.target.value === '' ? null : Number(event.target.value))} /></label>
              <label>{t('tools.professional')}<input value={profile.professionalQualifications||''} onChange={e=>update('professionalQualifications',e.target.value)} placeholder="CA, CMA, B.Ed…"/></label><label>{t('ui.experience')}<input type="number" min="0" value={profile.experienceYears} onChange={(event) => update('experienceYears', Number(event.target.value))} /></label>
            </fieldset>}
            {step===2&&<MarksAssistant onMarks={v=>update('marks',v)}/>}
            {step === 3 && <><p className="form-note">{t('ui.formNote')}</p><fieldset><legend>{t('ui.physical')}</legend>
              <label>{t('ui.height')}<input type="number" min="1" max="300" step="0.1" value={profile.heightCm ?? ''} onChange={(event) => update('heightCm', event.target.value === '' ? null : Number(event.target.value))} /></label>
              <label>{t('ui.spectacles')}<select value={profile.spectacles === null ? 'unknown' : profile.spectacles ? 'yes' : 'no'} onChange={(event) => update('spectacles', event.target.value === 'unknown' ? null : event.target.value === 'yes')}><option value="unknown">{t('ui.unknown')}</option><option value="yes">{t('ui.yes')}</option><option value="no">{t('ui.no')}</option></select></label>
            </fieldset></>}
            <div className="form-actions">
              {step > 1 && <button type="button" className="button secondary" onClick={() => setStep(step - 1)}>{t('ui.back')}</button>}
              <button type="submit" className="button">{t(step < 3 ? 'ui.continue' : 'ui.results')} <ArrowRight size={17} /></button>
            </div>
          </form>
        </div>
      ) : (
        <section className="results">
          <p className="not-announced">{t('ui.resultsNote')} These catalogue entries are discovery leads, not confirmed matches. Education hints help prioritise results; specialised qualifications and all eligibility criteria require the official notice.</p><label>Show jobs <select value={resultScope} onChange={event => {setResultScope(event.target.value); setResultLimit(12)}}><option value="relevant">All India and my state</option><option value="all">Every state and All India</option></select></label>
          <div className="tool-actions"><button type="button" className="button secondary small" onClick={()=>downloadFile('bharatyogya-eligibility.txt',['BharatYogya — indicative eligibility report','Generated: '+new Date().toLocaleDateString(),'No personal identity details included. Review official notices.',...results.map(({job,result})=>[job.title+' ('+job.state+')',result.status,result.explanation,...result.satisfied,...result.unsatisfied,...result.additional,job.notificationUrl].join('\n'))].join('\n\n'))}>{t('tools.downloadReport')}</button><Link className="button secondary small" to="/saved">{t('tools.savedJobs')}</Link></div><div className="result-summary"><div><strong>{results.length}</strong><span>{t('ui.matching')}</span></div><div><strong>{results.filter(({ result }) => result.status === 'eligible').length}</strong><span>{t('ui.eligible')}</span></div><div><strong>{results.filter(({ result }) => result.status === 'conditional').length}</strong><span>{t('ui.conditional')}</span></div><div><strong>{results.filter(({ result }) => result.status === 'unverified').length}</strong><span>{t('ui.verify')}</span></div></div>
          <div className="job-grid">{results.slice(0, resultLimit).map(({ job, result }) => <div className="result-card" key={job.id}><JobCard job={job} profile={profile} /><div className="explanation"><strong>{result.explanation}</strong>{result.satisfied.length > 0 && <p><CheckCircle2 size={14} /> {result.satisfied.join('. ')}</p>}<p className={result.unsatisfied.length ? 'unsatisfied' : ''}>{result.unsatisfied.join('. ')}</p>{result.additional.length > 0 && <p>Additional verification: {result.additional.join('. ')}</p>}</div></div>)}</div>
          {results.length > resultLimit && <button className="button secondary" type="button" onClick={() => setResultLimit(n => n + 12)}>Show 12 more ({results.length - resultLimit} remaining)</button>}
          <button className="button secondary" type="button" onClick={() => { setStep(1); setSubmitted(false); setResultLimit(12) }}>{t('ui.edit')}</button>
        </section>
      )}
    </main>
  )
}

function JobDirectory({ jurisdiction, state }: { jurisdiction?: string; state?: string }) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [region, setRegion] = useState('All')
  const [education, setEducation] = useState('All')
  const [limit, setLimit] = useState(12)
  const filtered = jobs.filter(job => (!jurisdiction || job.jurisdiction === jurisdiction) && (!state || job.state === state) && (region === 'All' || job.state === region) && (category === 'All' || job.category === category) && (status === 'All' || (status === 'Catalogue' ? job.catalogue : recruitmentStatus(job) === status)) && (education === 'All' || !job.typicalEducation?.length || job.typicalEducation.includes(education)) && (`${job.title} ${job.organisation} ${job.state} ${job.category}`.toLowerCase().includes(query.trim().toLowerCase())))
  const update = (set: (value: string) => void, value: string) => { set(value); setLimit(12) }
  return (
    <main className="inner-page">
      <div className="page-heading"><h1>{state || (jurisdiction ? `${jurisdiction} jobs` : t('ui.browse'))}</h1><p>{t('tools.directoryIntro')}</p></div>
      <div className="catalogue-sources"><strong>Official vacancy sources</strong><div>{sourceDirectories.map(source => <a className="button secondary small" key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={13}/></a>)}</div></div>
      <div className="filters catalogue-filters">
        <label className="search-box"><Search size={17}/><input value={query} onChange={event => update(setQuery,event.target.value)} placeholder={t('ui.search')} aria-label={t('ui.search')}/></label>
        {!state && <select aria-label="Location" value={region} onChange={event => update(setRegion,event.target.value)}><option value="All">Every location</option><option>All India</option>{states.map(item => <option key={item}>{item}</option>)}</select>}
        <select aria-label="Sector" value={category} onChange={event => update(setCategory,event.target.value)}><option value="All">All sectors</option>{[...new Set(jobs.map(job => job.category))].sort().map(item => <option key={item}>{item}</option>)}</select>
        <select aria-label="Typical education" value={education} onChange={event => update(setEducation,event.target.value)}><option value="All">All education levels</option>{qualificationOptions.map(([value,label]) => <option key={value} value={value}>{label === 'ITI' ? label : t('ui.' + label)}</option>)}</select>
        <select aria-label="Recruitment status" value={status} onChange={event => update(setStatus,event.target.value)}><option value="All">{t('tools.allEntries')}</option><option value="Catalogue">{t('tools.pathways')}</option><option value="Open">{t('tools.openNotices')}</option><option value="Upcoming">Verified upcoming</option><option value="Closed">Verified closed</option></select>
        <button className="button secondary small" type="button" onClick={() => {setQuery('');setCategory('All');setStatus('All');setRegion('All');setEducation('All');setLimit(12)}}>Clear filters</button>
      </div>
      <div className="tool-actions"><button className="button small secondary" type="button" onClick={()=>update(setStatus,'Open')}>{t('tools.openNotices')}</button><Link className="button small secondary" to="/calendar">{t('tools.calendar')}</Link></div><p className="catalogue-count" role="status">{filtered.length} entries · showing {Math.min(limit, filtered.length)}</p>
      <div className="job-grid">{filtered.slice(0,limit).map(job => <JobCard key={job.id} job={job}/>)}</div>
      {filtered.length === 0 && <div className="empty-state">{t('ui.noJobs')} Consult official sources for notices not listed here.</div>}
      {filtered.length > limit && <div className="catalogue-more"><button className="button" onClick={() => setLimit(n => n + 12)}>Show 12 more</button></div>}
      <SourceMonitor />
    </main>
  )
}

function JobDetails() {
  const {t}=useTranslation()
  const { id } = useParams()
  const job = jobs.find((item) => item.id === id)
  if (!job) return <main className="inner-page"><h1>Job not found</h1></main>
  if (job.noticeVerified) return <main className="inner-page"><div className="detail-card"><span className="eyebrow">{t('tools.verifiedNotice')} · {job.state}</span><h1>{job.title}</h1><p>{job.organisation} · {job.department}</p><p>{job.description}</p><div className="detail-grid"><div><span>{t('tools.status')}</span><strong>{recruitmentStatus(job)} · {deadlineLabel(job)}</strong></div><div><span>{t('tools.deadlines')}</span><strong>{job.closingDate} (IST)</strong></div><div><span>{t('tools.salary')}</span><strong>{job.salary}</strong></div><div><span>{t('ui.qualification')}</span><strong>{job.requiredEducationText||'See official notification'}</strong></div><div><span>{t('tools.ageCriteria')}</span><strong>{job.screeningRules?'Minimum '+job.screeningRules.minAge+'; cutoff '+job.screeningRules.cutoff+'; category-specific limits':'See official notification'}</strong></div><div><span>{t('tools.sourceReviewed')}</span><strong>{job.lastVerified} · {job.notificationVersion}</strong></div></div><p className="not-announced">{t('tools.partialScreening')}</p><div className="tool-actions"><a className="button" href={job.notificationUrl} target="_blank" rel="noreferrer">{t('common.officialNotification')} <ExternalLink size={16}/></a><SaveJob job={job}/><Reminder job={job}/><Link className="button secondary" to="/eligibility">{t('nav.eligibility')}</Link></div><Documents job={job}/></div></main>
  if (job.catalogue || !job.verified) return <main className="inner-page"><div className="detail-card"><span className="eyebrow">Recruitment pathway · {job.state}</span><h1>{job.title}</h1><p>{job.organisation} · {job.category}</p><p>{job.description}</p><div className="detail-grid"><div><span>Typical education (guidance only)</span><strong>{job.typicalEducation?.join(' / ') || 'See notification'}</strong></div><div><span>Age, salary and deadline</span><strong>Not verified</strong></div><div><span>Current opening</span><strong>Not confirmed</strong></div></div><p className="not-announced">This entry is not an active job advertisement. Check the official portal for the exact post, qualification, category rules, salary and application dates before applying.</p><div className="detail-actions"><a className="button" href={job.officialUrl} target="_blank" rel="noreferrer">Visit official source <ExternalLink size={16}/></a><Link className="button secondary" to="/latest">Browse jobs</Link><SaveJob job={job}/></div><Documents job={job}/></div></main>
  return (
    <main className="inner-page"><div className="detail-card"><span className="eyebrow">{job.jurisdiction} recruitment</span><h1>{job.title}</h1><p>{job.organisation} · {job.department}</p><div className="detail-grid"><div><span>Age criteria</span><strong>{job.minimumAge}-{job.maximumAge} years</strong></div><div><span>Age cutoff</span><strong>{job.ageCutoff}</strong></div><div><span>Qualification</span><strong>{job.qualification.join(', ')}</strong></div><div><span>Closing date</span><strong>{job.closingDate}</strong></div><div><span>Salary</span><strong>{job.salary}</strong></div><div><span>Verification</span><strong>{job.verified ? 'Verified' : 'Official source link not fully verified'}</strong></div></div><p className="not-announced">Missing details are shown as “Not announced” or “Not verified”. This listing does not replace the official notification.</p><div className="detail-actions"><a className="button" href={job.notificationUrl} target="_blank" rel="noreferrer">Official notification <ExternalLink size={16} /></a><a className="button secondary" href={job.officialUrl} target="_blank" rel="noreferrer">Official website <ExternalLink size={16} /></a></div></div></main>
  )
}

function stateSlug(state: string) { return state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }

function StateDirectory() {
  const { t } = useTranslation()
  const { state } = useParams()
  if (state) {
    const selected = states.find((item) => stateSlug(item) === state)
    return selected ? <JobDirectory key={state} state={selected} /> : <main className="inner-page"><h1>{t('ui.noJobs')}</h1><Link to="/states">{t('ui.stateJobs')}</Link></main>
  }
  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">36 jurisdictions</span><h1>{t('ui.stateJobs')}</h1><p>Recruitment authority coverage across every State and Union Territory.</p></div>
      <div className="browse-grid">
        {states.map((state) => (
          <Link to={`/states/${stateSlug(state)}/`} className="browse-card" key={state}>
            <Landmark size={22} /><h3>{state}</h3><p>{t('ui.government')}</p><ArrowRight size={16} />
          </Link>
        ))}
      </div>
    </main>
  )
}

function ExamDirectory() {
  const exams = jobs.filter(job => job.jurisdiction === 'Central' || job.jurisdiction === 'Public Sector' || job.id.startsWith('tnpsc-'))
  return (
    <main className="inner-page">
      <div className="page-heading"><span className="eyebrow">Examination directory</span><h1>Recurring recruitments</h1><p>Confirm current notifications and eligibility with the recruiting authority.</p></div>
      <div className="browse-grid">
        {exams.map((exam) => <Link to={`/jobs/${exam.id}/`} className="browse-card" key={exam.id}><BriefcaseBusiness size={22} /><h3>{exam.title}</h3><p>Recurring examination and recruitment directory entry</p><ArrowRight size={16} /></Link>)}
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
    ['Age range', a?.verified ? `${a.minimumAge}-${a.maximumAge}` : 'Not verified', b?.verified ? `${b.minimumAge}-${b.maximumAge}` : 'Not verified'],
    ['Qualification', a?.verified ? a.qualification.join(', ') : 'See official notice', b?.verified ? b.qualification.join(', ') : 'See official notice'],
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
  const [isAdmin,setIsAdmin]=useState(false)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSignedIn(Boolean(data.session)))
  }, [])

  useEffect(()=>{if(signedIn&&supabase)void supabase.rpc('is_bharatyogya_admin').then(({data,error})=>setIsAdmin(!error&&data===true))},[signedIn])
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
        <div className="detail-card"><h2>Administrator tools</h2>{isAdmin?<SourceMonitor admin/>:<p>Administrator permission not confirmed. Configure the database and grant an explicit administrator role.</p>}<button className="button secondary" onClick={async()=>{await supabase?.auth.signOut();setSignedIn(false);setIsAdmin(false)}}>Sign out</button></div>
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
  const { t } = useTranslation()
  const [metrics,setMetrics]=useState(getDeviceMetrics)
  const [global,setGlobal]=useState(false)
  useEffect(()=>{let active=true;const refresh=()=>{setMetrics(getDeviceMetrics());void readGlobalMetrics().then(v=>{if(active&&v){setGlobal(true);setMetrics(v)}})};refresh();window.addEventListener('by-metrics',refresh);return()=>{active=false;window.removeEventListener('by-metrics',refresh)}},[])
  return (
    <footer><div className="footer-main"><div><div className="brand footer-brand"><img className="brand-mark" src={`${import.meta.env.BASE_URL}favicon.svg?v=2`} width={42} height={42} alt="" /><span><strong className="brand-wordmark"><span className="brand-bharat">Bharat</span><span className="brand-yogya">Yogya</span></strong><small lang="hi">भारत योग्य</small><small>One Nation. Every Opportunity.</small></span></div></div><div><h3>Platform</h3><Link to="/eligibility">{t('nav.eligibility')}</Link><Link to="/latest">{t('ui.latest')}</Link><Link to="/central">{t('nav.central')}</Link><Link to="/exams">{t('nav.exams')}</Link></div><div><h3>Information</h3><Link to="/about">{t('ui.about')}</Link><Link to="/privacy">{t('ui.privacy')}</Link><Link to="/terms">{t('ui.terms')}</Link><Link to="/admin">Administrator portal</Link></div><div><h3>{t('ui.traffic')}</h3><span>{global?t('tools.globalMetrics'):t('tools.deviceMetrics')}</span><span>{t('tools.views')}: {metrics.views}</span><span>{t('tools.visits')}: {metrics.visits}</span><span>{t('tools.checks')}: {metrics.checks}</span></div></div><p className="disclaimer">BharatYogya is an independent informational platform and is not affiliated with the Government of India, any State Government, or any recruiting authority. Eligibility results are indicative and based on available recruitment criteria. Users must verify the official recruitment notification before applying.</p><div className="copyright"><span>© {copyrightYear} BharatYogya</span><a href="https://github.com/naveenkumar-rm/BharatYogya" target="_blank" rel="noreferrer">GitHub repository</a></div></footer>
  )
}

function AppShell() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const locale = i18n.language || 'en'
  useEffect(()=>{recordVisit();recordMetric('views')},[location.pathname])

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
      '/saved': { title:'Saved Government Jobs | BharatYogya',description:'Review your locally saved recruitment opportunities.' },
      '/calendar': { title:'Government Job Deadline Calendar | BharatYogya',description:'Review official application deadlines and exam dates.' },
      '/compare': { title: 'Compare Government Jobs | BharatYogya', description: 'Compare government job age limits, qualifications, salaries and application deadlines.' },
      '/about': { title: 'About BharatYogya', description: 'Learn how BharatYogya provides independent government job eligibility information.' },
    }
    const pathname = location.pathname.replace(/\/$/, '') || '/'
    const stateName = states.find((item) => pathname === `/states/${stateSlug(item)}`)
    const jobPage = pathname.startsWith('/jobs/') ? jobs.find(job=>job.id===pathname.split('/')[2]) : undefined
    const seo = (jobPage ? {title:jobPage.title+' | BharatYogya',description:jobPage.description} : undefined) || pageSeo[pathname] || (stateName ? { title: `${stateName} Government Jobs Eligibility | BharatYogya`, description: `Explore ${stateName} government jobs and recruitment eligibility information.` } : {
      title: 'Government Job Eligibility | BharatYogya',
      description: 'Independent information for Indian government recruitment eligibility.',
    })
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
    canonical.href = `https://naveenkumar-rm.github.io/BharatYogya${pathname === '/' ? '/' : pathname + '/'}`
    setMeta('og:url','property',canonical.href)
  }, [location.pathname])

  useEffect(() => {
    const handleLanguageChange = (code: string) => {
      localStorage.setItem('bharatyogya-language', code)
      applyLanguageDocumentSettings(code)
    }
    i18n.on('languageChanged', handleLanguageChange)
    applyLanguageDocumentSettings(locale)
    return () => { i18n.off('languageChanged', handleLanguageChange) }
  }, [i18n, locale])

  return (
    <>
      <Header />
      {locale !== 'en' && (
        <div className="translation-notice" role="status">{translatedLanguages.has(locale) ? t('ui.partialNotice') : t('ui.pendingNotice')}</div>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eligibility" element={<EligibilityPage />} />
        <Route path="/saved" element={<SavedPage/>}/>
        <Route path="/calendar" element={<CalendarPage/>}/>
        <Route path="*" element={<main className="inner-page"><h1>Page not found</h1><Link to="/">Home</Link></main>}/>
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
