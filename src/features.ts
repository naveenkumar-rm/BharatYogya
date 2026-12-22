import type { JobPosting } from './types'
export function recruitmentStatus(job: JobPosting, now=Date.now()): JobPosting['status'] {
  if (!job.noticeVerified && !job.verified) return 'Not announced'
  if (job.closesAt) {
    const end=Date.parse(job.closesAt), start=job.opensAt ? Date.parse(job.opensAt) : NaN
    if (!Number.isFinite(end)) return 'Not announced'
    if (now>end) return 'Closed'
    if (Number.isFinite(start) && now<start) return 'Upcoming'
    return 'Open'
  }
  return job.status === 'Closed' ? 'Closed' : 'Not announced'
}
export function deadlineLabel(job:JobPosting,now=Date.now()) {
  if (!job.closesAt || !job.noticeVerified) return 'Deadline not verified'
  const ms=Date.parse(job.closesAt)-now
  if (!Number.isFinite(ms)) return 'Deadline not verified'
  if (ms<0) return 'Application window closed'
  if (ms<86400000) return Math.ceil(ms/3600000)+' hour(s) remaining'
  return Math.ceil(ms/86400000)+' day(s) remaining'
}
const esc=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,')
const stamp=(value:string|number)=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z')
export function calendarReminder(job:JobPosting,now=Date.now()) {
  if (!job.noticeVerified || !job.closesAt || Date.parse(job.closesAt)<=now || !Number.isFinite(Date.parse(job.closesAt))) return null
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//BharatYogya//Deadlines//EN','BEGIN:VEVENT','UID:'+esc(job.id)+'@bharatyogya','DTSTAMP:'+stamp(now),'DTSTART:'+stamp(job.closesAt),'SUMMARY:'+esc('Application deadline: '+job.title),'DESCRIPTION:'+esc('Confirm deadline and eligibility on the official source: '+job.notificationUrl),'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Government recruitment deadline','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
export function downloadFile(name:string,content:string,mime='text/plain') {
  const url=URL.createObjectURL(new Blob([content],{type:mime}))
  const a=document.createElement('a');a.href=url;a.download=name;a.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export function parseMarks(text:string) {
  const match=text.match(/(?:percentage|percent|marks\s*%|மதிப்பெண்\s*சதவீதம்)\s*[:=\-]?\s*(\d{1,3}(?:\.\d{1,2})?)\s*%?/i)
  const v=match ? Number(match[1]) : NaN
  return Number.isFinite(v) && v>=0 && v<=100 ? v : null
}
