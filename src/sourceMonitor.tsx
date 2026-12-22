import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { supabase } from './supabase'
type Candidate={title:string;url:string}
type Source={name:string;url:string;ok:boolean;checkedAt:string;error?:string;candidates:Candidate[]}
type Report={generatedAt:string|null;sources:Source[]}
function safeUrl(url:string){try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}}
export function SourceMonitor({admin=false}:{admin?:boolean}){
  const {t}=useTranslation()
  const [report,setReport]=useState<Report|null>(null),[error,setError]=useState(false),[message,setMessage]=useState('')
  const [reviews,setReviews]=useState<Record<string,string>>({})
  useEffect(()=>{const abort=new AbortController();fetch(import.meta.env.BASE_URL+'source-monitor.json',{signal:abort.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json()}).then(d=>{if(Array.isArray(d.sources))setReport(d);else setError(true)}).catch(()=>{if(!abort.signal.aborted)setError(true)});return()=>abort.abort()},[])
  useEffect(()=>{if(admin&&supabase)void supabase.from('recruitment_reviews').select('url,state').then(({data,error})=>{if(!error&&data)setReviews(Object.fromEntries(data.map(item=>[item.url,item.state])))})},[admin])
  async function review(candidate:Candidate,status:string){
    if(!supabase)return
    const {error}=await supabase.from('recruitment_reviews').upsert({url:candidate.url,title:candidate.title,state:status,updated_at:new Date().toISOString()},{onConflict:'url'})
    if(error)setMessage('Review could not be saved: '+error.message)
    else{setReviews(old=>({...old,[candidate.url]:status}));setMessage('Review saved. Publication still requires verified post data.')}
  }
  return <section className="tool-panel"><h2>{t('tools.sourceMonitor')}</h2><p>{t('tools.sourceNotice')}</p>{error?<p>{t('tools.sourceUnavailable')}</p>:!report?.generatedAt?<p>{t('tools.sourcePending')}</p>:<><p>{t('tools.lastScan')}: {new Date(report.generatedAt).toLocaleString()} · {report.sources.filter(s=>s.ok).length}/{report.sources.length}</p><div className="source-list">{report.sources.map(s=><details key={s.url}><summary>{s.name} · {s.ok?t('tools.scanOk'):t('tools.scanFailed')}</summary>{safeUrl(s.url)&&<a className="text-link" href={safeUrl(s.url)!} target="_blank" rel="noreferrer">{t('ui.officialSource')}</a>}{s.error&&<p>{s.error}</p>}{s.candidates.map(item=>safeUrl(item.url)&&<div className="source-item" key={item.url}><a href={safeUrl(item.url)!} target="_blank" rel="noreferrer">{item.title}</a>{admin&&<select aria-label={'Review '+item.title} value={reviews[item.url]||'pending'} onChange={e=>void review(item,e.target.value)}><option value="pending">Pending</option><option value="reviewed">Reviewed (not published)</option><option value="rejected">Rejected</option></select>}</div>)}</details>)}</div></>}{message&&<p role="status">{message}</p>}</section>
}
