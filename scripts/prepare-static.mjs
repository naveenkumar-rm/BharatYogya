import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')

const states = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry',
]

const pages = [
  ['', 'BharatYogya – Government Job Eligibility Checker India', 'Discover Indian government jobs matching your age, education, qualifications and recruitment eligibility.'],
  ['eligibility', 'Government Job Eligibility Checker | BharatYogya', 'Check eligibility for Indian Central Government, State Government and public-sector jobs.'],
  ['saved','Saved Government Jobs | BharatYogya','Review recruitment opportunities saved on this device.'],
  ['calendar','Government Job Deadline Calendar | BharatYogya','Review official application deadlines and exam dates.'],
  ['privacy','Privacy Policy | BharatYogya','Learn how personal details are handled locally.'],
  ['terms','Terms of Service | BharatYogya','Independent information and official verification requirements.'],
  ['admin','Administrator portal | BharatYogya','Restricted recruitment review interface.'],
  ['central', 'Central Government Job Eligibility | BharatYogya', 'Explore Central Government recruitment opportunities and eligibility criteria.'],
  ['states', 'State Government Jobs and Eligibility | BharatYogya', 'Browse recruitment opportunities across all 28 States and 8 Union Territories.'],
  ['psu', 'PSU and Banking Job Eligibility | BharatYogya', 'Explore PSU and banking recruitment eligibility criteria.'],
  ['latest', 'Latest Government Recruitment Notifications | BharatYogya', 'Review open, upcoming and recent government recruitment notifications.'],
  ['exams', 'Government Examination Directory | BharatYogya', 'Explore SSC, UPSC, railway, banking and state examination recruitment directories.'],
  ['compare', 'Compare Government Jobs | BharatYogya', 'Compare government recruitment criteria, age limits, qualifications and deadlines.'],
  ['about', 'About BharatYogya', 'About the independent BharatYogya government job eligibility platform.'],
]

for (const state of states) {
  const slug = state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  pages.push([`states/${slug}`, `${state} Government Jobs Eligibility | BharatYogya`, `Explore ${state} government jobs and recruitment eligibility information.`])
}

// Build static entry pages for direct-link refresh. Test fixtures may omit the data module.
const dataUrl = new URL('../src/data.ts', import.meta.url)
let hasData = true
try { await access(dataUrl) } catch (error) { if (error.code !== 'ENOENT') throw error; hasData = false }
const reviewedIds=new Set()
if (hasData) {
  const { jobs } = await import(dataUrl.href)
  for (const job of jobs) if(job.noticeVerified) reviewedIds.add('jobs/'+job.id)
  for (const job of jobs) pages.push([`jobs/${job.id}`, `${job.title} | BharatYogya`, job.description])
}
function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

for (const [path, title, description] of pages) {
  const canonical = `https://naveenkumar-rm.github.io/BharatYogya/${path ? `${path}/` : ''}`
  let html = template
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(description)}">`)
  html = html.replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(title)}">`)
  html = html.replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(description)}">`)
  html = html.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}">`)
  html = html.replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(title)}">`)
  html = html.replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(description)}">`)
  html = html.replace('</head>', `<link rel="canonical" href="${canonical}"><meta property="og:type" content="website"></head>`)
  const crawlContent = `<main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p><nav><a href="/BharatYogya/">Home</a> <a href="/BharatYogya/eligibility/">Eligibility checker</a> <a href="/BharatYogya/central/">Central jobs</a> <a href="/BharatYogya/states/">State jobs</a> <a href="/BharatYogya/psu/">PSU and banking</a> <a href="/BharatYogya/latest/">Latest notifications</a> <a href="/BharatYogya/exams/">Exams</a></nav></main>`
  // The static fallback belongs inside the React mount. createRoot replaces it
  // when the interactive UI renders, so it cannot remain above the real header.
  html = html.replace('<div id="root"></div>', `<div id="root">${crawlContent}</div>`)
  const output = path ? new URL(`../dist/${path}/index.html`, import.meta.url) : new URL('../dist/index.html', import.meta.url)
  await mkdir(dirname(output.pathname), { recursive: true })
  await writeFile(output, html)
}

const sitemapUrls = pages.filter(([path]) => (!path.startsWith('jobs/') || reviewedIds.has(path)) && !['admin','saved'].includes(path)).map(([path]) =>
  `  <url><loc>https://naveenkumar-rm.github.io/BharatYogya/${path ? `${path}/` : ''}</loc></url>`,
).join('\n')
await writeFile(new URL('../dist/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`)
