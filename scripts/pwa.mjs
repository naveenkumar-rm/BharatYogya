import { readFile, readdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { deflateSync } from 'node:zlib'
const dist=new URL('../dist/',import.meta.url)
const base='/BharatYogya/'
function crc(buf){let n=0xffffffff;for(const b of buf){n^=b;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0)}return(n^0xffffffff)>>>0}
function chunk(type,data){const n=Buffer.alloc(4);n.writeUInt32BE(data.length);const b=Buffer.concat([Buffer.from(type),data]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(b));return Buffer.concat([n,b,c])}
// Rasterise the existing brand mark for install targets; opaque background supports masking.
function icon(size){
 const header=Buffer.alloc(13);header.writeUInt32BE(size);header.writeUInt32BE(size,4);header[8]=8;header[9]=2;
 const pixels=Buffer.alloc((size*3+1)*size)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const a=x/size*64,b=y/size*64;let rgb=[19,43,80]
  if(a>=13&&a<=51&&b>=17&&b<=22)rgb=[255,153,51]
  if(a>=13&&a<=51&&b>=42&&b<=47)rgb=[19,136,8]
  if(Math.hypot(a-32,b-32)<=9)rgb=[255,255,255]
  if((a>=26&&a<=30&&Math.abs(b-(a+5))<1.5)||(a>=30&&a<=38&&Math.abs(b-(65-a))<1.5))rgb=[19,43,80]
  const pos=y*(size*3+1)+1+x*3;pixels[pos]=rgb[0];pixels[pos+1]=rgb[1];pixels[pos+2]=rgb[2]
 }
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))])
}
for(const size of [192,512])await writeFile(new URL('icon-'+size+'.png',dist),icon(size))
const assets=(await readdir(new URL('assets/',dist))).filter(x=>/\.(js|css|woff2?)$/.test(x)).map(x=>'assets/'+x)
const files=['','favicon.svg','manifest.webmanifest','icon-192.png','icon-512.png',...assets]
const version=createHash('sha256').update(await readFile(new URL('index.html',dist))).update(assets.join(',')).digest('hex').slice(0,12)
await writeFile(new URL('sw.js',dist),`const BASE=${JSON.stringify(base)}, CACHE='bharatyogya-${version}', FILES=${JSON.stringify(files.map(x=>base+x))};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('bharatyogya-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url); if(e.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(BASE))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match(BASE)));return}
 if(FILES.includes(url.pathname)){e.respondWith(caches.match(url.pathname).then(hit=>hit||fetch(e.request)));return}
});`)
