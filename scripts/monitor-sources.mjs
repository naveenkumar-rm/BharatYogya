// Discover candidate notice links. Never promote an extracted link to a verified vacancy.
import { writeFile, mkdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { jobs } from '../src/data.ts'
const primary = [
 ['UPSC','https://www.upsc.gov.in/exam-notification/'],
 ['SSC','https://ssc.gov.in/'],
 ['TNPSC','https://www.tnpsc.gov.in/English/Notification1.aspx'],
 ['Employment News','https://employmentnews.gov.in/'],
 ['IBPS','https://www.ibps.in/'],
 ['Railway Recruitment Boards','https://www.rrbcdg.gov.in/'],
]
const sources = [...new Map([...primary,...jobs.filter(j=>j.id.endsWith('-psc')).map(j=>[j.organisation,j.officialUrl])].map(x=>[x[1],x])).values()]
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()
async function scan([name,url]){
  try {
    const res=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(12000),headers:{'User-Agent':'BharatYogya notice discovery (public link index)'}})
    if(!res.ok)throw Error('HTTP '+res.status)
    if (!res.headers.get('content-type')?.includes('text/html')) throw Error('Not an HTML page')
    const final=new URL(res.url)
    if(final.protocol!=='https:' || ![new URL(url).hostname, new URL(url).hostname.replace(/^www\./,''),'www.'+new URL(url).hostname.replace(/^www\./,'')].includes(final.hostname)) throw Error('Redirect requires review')
    const reader=res.body.getReader();let length=0;const chunks=[]
    try { for(;;){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>2_000_000)throw Error('Page exceeds limit');chunks.push(value)} } finally {await reader.cancel().catch(()=>{})}
    const html=Buffer.concat(chunks).toString('utf8'), links=[]
    for(const match of html.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)){
      const title=strip(match[2]).slice(0,180)
      if(!title||!/(recruit|vacanc|notification|advertisement|examination|career|apply online)/i.test(title))continue
      let link;try{link=new URL(match[1].replace(/&amp;/g,'&'),final)}catch{continue}
      if(link.protocol!=='https:'||link.hostname!==final.hostname||link.username||link.password) continue
      link.hash=''; if(!links.some(x=>x.url===link.href))links.push({title,url:link.href})
      if(links.length>=12)break
    }
    return {name,url,ok:true,checkedAt:new Date().toISOString(),digest:createHash('sha256').update(html).digest('hex'),candidates:links}
  }catch(e){return {name,url,ok:false,checkedAt:new Date().toISOString(),error:String(e.message).slice(0,140),candidates:[]}}
}
const reports=[]
for(let i=0;i<sources.length;i+=6) reports.push(...await Promise.all(sources.slice(i,i+6).map(scan)))
await mkdir('public',{recursive:true})
await writeFile('public/source-monitor.json',JSON.stringify({generatedAt:new Date().toISOString(),reviewRequired:true,sources:reports},null,2))
console.log('Sources checked:',reports.length,'successful:',reports.filter(x=>x.ok).length)
