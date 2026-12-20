// Service Worker für den Offline-Modus (seit Version 41).
// build.cjs ersetzt die nächste Zeile durch Build-Kennung, Sprachpaket und Dateiliste der aktuellen Fassung.
const BUILD='dev',PACK='dev',FILES=[]
// App-Dateien je Build in einem eigenen Speicher, Stimmen je Sprachpaket. Alte Speicher werden beim Aktivieren gelöscht.
const APP='gate-app-'+BUILD,VOICE='gate-voice-'+PACK
const base=new URL('./',self.location).href
const shell=base+'index.html',speech=base+'speech/'

self.addEventListener('install',e=>{
 // cache:'reload' umgeht den Browser-Zwischenspeicher, damit index.html und Skripte sicher zur selben Fassung gehören.
 e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES.map(f=>new Request(base+f,{cache:'reload'})))).then(()=>self.skipWaiting()))
})

self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gate-')&&k!==APP&&k!==VOICE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})

self.addEventListener('message',e=>{if(e.data==='build')e.source?.postMessage({build:BUILD,pack:PACK})})

// Seite: zuerst aus dem Netz (höchstens 4 Sekunden), sonst die gespeicherte Fassung dieses Service Workers.
async function page(request){
 const net=fetch(request,{cache:'no-store'})
 net.catch(()=>{})
 try{
  const r=await Promise.race([net,new Promise((_,no)=>setTimeout(()=>no(Error('langsam')),4000))])
  if(r.ok)return r
 }catch{}
 const cached=await caches.match(shell,{cacheName:APP})
 if(cached)return cached
 return net
}
async function cacheFirst(request,name){
 const hit=await caches.match(request,{cacheName:name})
 if(hit)return hit
 const r=await fetch(request)
 if(r.ok&&r.status===200)caches.open(name).then(c=>c.put(request,r.clone())).catch(()=>{})
 return r
}
// Stimmen-Clips: aus dem Speicher, sonst aus dem Netz (und dann speichern).
// Safari fragt Audio in Teilstücken an (Range). Ohne passende 206-Antwort spielt es gespeicherte Clips nicht ab.
async function voice(request,url){
 const own=url.href.startsWith(speech+PACK+'/')
 let r=own?await caches.match(url.href,{cacheName:VOICE}):null
 if(!r){
  r=await fetch(url.href)
  if(!own||!r.ok||r.status!==200)return r
  caches.open(VOICE).then(c=>c.put(url.href,r.clone())).catch(()=>{})
 }
 const range=/^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range')||'')
 if(!range)return r
 const blob=await r.blob(),size=blob.size
 let from=range[1]?+range[1]:Math.max(0,size-(+range[2]||0)),to=range[1]&&range[2]?Math.min(+range[2],size-1):size-1
 if(from>=size||from>to)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(blob.slice(from,to+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/webm','Content-Range':'bytes '+from+'-'+to+'/'+size,'Content-Length':String(to-from+1),'Accept-Ranges':'bytes'}})
}
// Dateien ohne Versionsanhang (Manifest, Icons): Netz zuerst, ohne Netz aus dem Speicher.
async function netFirst(request){
 try{
  const r=await fetch(request,{cache:'no-cache'})
  if(r.ok&&r.status===200)caches.open(APP).then(c=>c.put(request,r.clone())).catch(()=>{})
  return r
 }catch(e){
  const hit=await caches.match(request,{ignoreSearch:true})
  if(hit)return hit
  throw e
 }
}

self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 // GitHub-Abgleich und alles Fremde laufen unverändert am Service Worker vorbei.
 if(req.method!=='GET'||!url.href.startsWith(base))return
 if(req.mode==='navigate')return e.respondWith(page(req))
 // Stimmen: gespeichert abspielen, auch in Teilstücken (Range) für Safari.
 if(url.href.startsWith(speech))return e.respondWith(voice(req,url))
 if(url.searchParams.has('v'))return e.respondWith(cacheFirst(req,APP))
 if(url.pathname===new URL(base).pathname+'sw.js')return
 e.respondWith(netFirst(req))
})
