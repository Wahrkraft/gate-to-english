// Offline-Modus (seit Version 41): Ein Service Worker (sw.js) speichert die App, diese Datei lädt alle Stimmen-Clips
// in den Gerätespeicher und sorgt dafür, dass neue Versionen trotz Zwischenspeicher ankommen.
// Der Lernstand liegt ohnehin auf dem Gerät. Ohne Netz merkt sich cloud.js die Änderungen und gleicht sie später ab.
const appBuild='dev'// build.cjs setzt hier die Build-Kennung ein.
const offlineIcon=paths.push('M12 3v11m-5-5 5 5 5-5M5 20h14')-1
const offlineOK=typeof navigator!=='undefined'&&'serviceWorker' in navigator&&typeof caches!=='undefined'&&typeof voicePack!=='undefined'&&/^https?:$/.test(location.protocol)
const voiceTotal=typeof voicePack==='undefined'?0:voicePack.lines.length*4
let voiceDone=-1,voiceLoading=false,voiceFailed=false,newBuild=false,swReg=null

function offlineShort(){
 if(!offlineOK)return 'Auf diesem Gerät nicht verfügbar'
 if(voiceDone>=voiceTotal)return 'Bereit · auch ohne Internet'
 if(voiceLoading)return 'Stimmen werden gespeichert · '+Math.floor(100*Math.max(0,voiceDone)/voiceTotal)+' %'
 return voiceDone<0?'Wird geprüft …':'Stimmen zu '+Math.floor(100*voiceDone/voiceTotal)+' % gespeichert'
}
function offlinePanel(){
 if(!offlineOK)return '<p id="offlineDetail">Dieser Browser kann die App nicht für die Nutzung ohne Internet speichern. Auf dem iPhone die App in Safari öffnen und über „Teilen › Zum Home-Bildschirm“ hinzufügen.</p>'
 const online=navigator.onLine!==false
 return '<p id="offlineDetail"><b>'+esc(offlineShort())+'</b></p>'+
  '<p>Die App und alle '+voiceTotal.toLocaleString('de-DE')+' Stimmen-Clips (etwa 13 MB) werden auf diesem Gerät gespeichert. Dann funktionieren alle Übungen auch im Flugmodus oder im Funkloch.</p>'+
  '<p>Dein Lernstand wird ohne Internet auf dem Gerät gespeichert. '+(enabled?'Sobald wieder Internet da ist, gleicht die App ihn automatisch mit GitHub ab.':'')+'</p>'+
  (online?'':'<p class="hint">Gerade ohne Internet.</p>')+
  (voiceDone<voiceTotal&&!voiceLoading&&online?btn('Stimmen jetzt speichern','loadVoices(true)','wide'):'')+
  '<p class="hint">Neue Versionen lädt die App automatisch, sobald Internet da ist.</p>'
}
function showOffline(){
 const node=$('#offlineDetail')
 if(!node)return
 const box=node.parentNode,summary=box?.parentNode?.querySelector?.('summary small')
 if(summary)summary.textContent=offlineShort()
 box.innerHTML=offlinePanel()
}

// Lädt alle Clips des aktuellen Sprachpakets in denselben Speicher, den sw.js beim Abspielen nutzt.
async function loadVoices(manual=false){
 if(!offlineOK||voiceLoading)return
 voiceLoading=true;voiceFailed=false
 try{
  const cache=await caches.open('gate-voice-'+voicePack.pack),dir=new URL('speech/'+voicePack.pack+'/',location.href).href
  const have=new Set((await cache.keys()).map(r=>r.url)),todo=[]
  for(let i=0;i<voiceTotal;i++)if(!have.has(dir+i+'.webm'))todo.push(i)
  voiceDone=voiceTotal-todo.length
  if(todo.length&&navigator.onLine===false){
   if(manual)toast('Gerade kein Internet. Die Stimmen werden später gespeichert.')
   todo.length=0
  }
  if(todo.length)navigator.storage?.persist?.().catch(()=>{})
  showOffline()
  let errors=0,shown=Date.now()
  const worker=async()=>{
   while(todo.length&&errors<10){
    const url=dir+todo.shift()+'.webm'
    try{
     if(!await cache.match(url)){
      const r=await fetch(url,{cache:'no-cache'})
      if(!r.ok)throw Error(r.status)
      await cache.put(url,r)
     }
     voiceDone++
    }catch{errors++}
    if(Date.now()-shown>700){shown=Date.now();showOffline()}
   }
  }
  await Promise.all(Array.from({length:6},worker))
  voiceFailed=errors>0
  if(manual&&voiceDone>=voiceTotal)toast('Alle Stimmen sind gespeichert.')
  else if(manual&&voiceFailed)toast('Einige Stimmen fehlen noch. Sie werden später nachgeladen.')
 }catch{voiceFailed=true}
 voiceLoading=false;showOffline()
}

// Neue Version: Der neue Service Worker übernimmt sofort. Die Seite lädt neu, sobald Na auf Home oder in den
// Einstellungen ist, damit keine Übung unterbrochen wird. Ungesendete Änderungen liegen im Gerätespeicher.
function reloadForUpdate(){
 if(newBuild&&stillCurrent()&&!inFlight)location.reload()
}
function startOffline(){
 if(!offlineOK)return
 const sw=navigator.serviceWorker
 sw.addEventListener('message',e=>{if(e.data?.build&&e.data.build!==appBuild&&appBuild!=='dev'){newBuild=true;reloadForUpdate()}})
 sw.addEventListener('controllerchange',()=>sw.controller?.postMessage('build'))
 sw.register('sw.js',{updateViaCache:'none'}).then(reg=>{swReg=reg}).catch(()=>{})
 let checked=Date.now()
 const check=()=>{checked=Date.now();swReg?.update().catch(()=>{});reloadForUpdate()}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
 window.addEventListener('online',()=>{check();loadVoices()})
 // Bleibt die App lange offen, alle 30 Minuten nach einer neuen Version sehen.
 setInterval(()=>{if(newBuild)reloadForUpdate();else if(!document.hidden&&Date.now()-checked>1800000)check()},5000)
 setTimeout(()=>loadVoices(),1500)
}
startOffline()
