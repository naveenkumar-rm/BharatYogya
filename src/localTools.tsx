import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { jobs } from './data'
import { calendarReminder, deadlineLabel, downloadFile, recruitmentStatus, parseMarks } from './features'
import type { JobPosting } from './types'

const savedKey='bharatyogya-saved-jobs'
function read<T>(key:string,fallback:T):T { try {return JSON.parse(localStorage.getItem(key)||'null') ?? fallback}catch{return fallback} }
function write(key:string,value:unknown) {try{localStorage.setItem(key,JSON.stringify(value));window.dispatchEvent(new Event('by-local-change'))}catch{/* private mode */}}
function useLocal<T>(key:string,initial:T) {
  const [value,setValue]=useState<T>(()=>read(key,initial))
  useEffect(()=>{const reload=()=>setValue(read(key,initial));window.addEventListener('by-local-change',reload);window.addEventListener('storage',reload);return()=>{window.removeEventListener('by-local-change',reload);window.removeEventListener('storage',reload)}},[key,initial])
  return [value,(next:T)=>{setValue(next);write(key,next)}] as const
}
const empty:string[]=[]
export function SaveJob({job}:{job:JobPosting}) {
  const {t}=useTranslation()
  const [ids,setIds]=useLocal(savedKey,empty)
  const saved=ids.includes(job.id)
  return <button type="button" className="button secondary small" aria-pressed={saved} onClick={()=>setIds(saved?ids.filter(id=>id!==job.id):[...ids,job.id])}>{saved?t('tools.saved'):t('tools.save')}</button>
}
export function Reminder({job}:{job:JobPosting}) {
  const {t}=useTranslation()
  if (!calendarReminder(job)) return null
  return <button className="button secondary small" type="button" onClick={()=>{const data=calendarReminder(job);if(data)downloadFile(job.id+'-deadline.ics',data,'text/calendar')}}>{t('tools.reminder')}</button>
}
export function Documents({job}:{job:JobPosting}) {
  const {t}=useTranslation()
  const docs=job.documentChecklist || ['Proof of date of birth','Qualification and marks certificates','Category certificate if applicable','Documents listed in the official notification']
  const [checked,setChecked]=useLocal<string[]>('bharatyogya-docs-'+job.id,empty)
  return <section className="tool-panel"><h2>{t('tools.documents')}</h2><p>{job.documentChecklist?t('tools.documentsNotice'):t('tools.documentsGeneric')}</p><div className="doc-checks">{docs.map(doc=><label key={doc}><input type="checkbox" checked={checked.includes(doc)} onChange={e=>setChecked(e.target.checked?[...checked,doc]:checked.filter(d=>d!==doc))}/>{doc}</label>)}</div><p>{checked.filter(d=>docs.includes(d)).length}/{docs.length}</p></section>
}
export function SavedPage() {
  const {t}=useTranslation()
  const [ids]=useLocal(savedKey,empty)
  const saved=jobs.filter(job=>ids.includes(job.id))
  return <main className="inner-page"><div className="page-heading"><h1>{t('tools.savedJobs')}</h1><p>{t('tools.savedNotice')}</p></div>{saved.length===0?<div className="empty-state">{t('tools.emptySaved')} <Link to="/latest">{t('ui.browse')}</Link></div>:<div className="job-grid">{saved.map(job=><article className="job-card" key={job.id}><h3><Link to={'/jobs/'+job.id+'/'}>{job.title}</Link></h3><p>{job.organisation} · {job.state}</p><p>{job.noticeVerified?deadlineLabel(job):t('tools.notConfirmed')}</p><div className="tool-actions"><SaveJob job={job}/><Reminder job={job}/><Link className="button small" to={'/jobs/'+job.id+'/'}>{t('common.viewDetails')}</Link></div></article>)}</div>}</main>
}
export function CalendarPage() {
  const {t}=useTranslation()
  const entries=jobs.filter(j=>j.noticeVerified && j.closesAt && recruitmentStatus(j)!=='Closed').sort((a,b)=>Date.parse(a.closesAt!)-Date.parse(b.closesAt!))
  const exams=jobs.filter(j=>j.noticeVerified&&j.examDate&&j.examDate>=new Date().toISOString().slice(0,10))
  return <main className="inner-page"><div className="page-heading"><h1>{t('tools.calendar')}</h1><p>{t('tools.calendarNotice')}</p></div><h2>{t('tools.deadlines')}</h2>{entries.length===0?<p>{t('tools.noDeadlines')}</p>:<div className="job-grid">{entries.map(job=><article className="job-card" key={job.id}><h3><Link to={'/jobs/'+job.id+'/'}>{job.title}</Link></h3><p>{job.closingDate} · {deadlineLabel(job)}</p><div className="tool-actions"><Reminder job={job}/><SaveJob job={job}/></div></article>)}</div>}<h2>{t('tools.examDates')}</h2>{exams.map(job=><p key={job.id}><Link to={'/jobs/'+job.id+'/'}>{job.title}</Link> — {job.examDate}</p>)}</main>
}
export function MarksAssistant({onMarks}:{onMarks:(value:number)=>void}) {
  const {t}=useTranslation()
  const [text,setText]=useState(''),[message,setMessage]=useState('')
  return <details className="tool-panel marks-tool"><summary>{t('tools.marksHelper')}</summary><p>{t('tools.marksPrivacy')}</p><textarea aria-label={t('tools.marksText')} value={text} onChange={e=>setText(e.target.value)} rows={3}/><button className="button secondary small" type="button" onClick={()=>{const m=parseMarks(text);if(m===null)setMessage(t('tools.marksMissing'));else{onMarks(m);setMessage(t('tools.marksFound',{value:m}));setText('')}}}>{t('tools.extractMarks')}</button><p role="status">{message}</p></details>
}
export function InstallButton(){
  const {t}=useTranslation()
  type PromptEvent=Event&{prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>}
  const [prompt,setPrompt]=useState<PromptEvent|null>(null)
  useEffect(()=>{const fn=(e:Event)=>{e.preventDefault();setPrompt(e as PromptEvent)};window.addEventListener('beforeinstallprompt',fn);return()=>window.removeEventListener('beforeinstallprompt',fn)},[])
  return prompt?<button className="button small secondary" type="button" onClick={async()=>{await prompt.prompt();await prompt.userChoice;setPrompt(null)}}>{t('tools.install')}</button>:null
}
