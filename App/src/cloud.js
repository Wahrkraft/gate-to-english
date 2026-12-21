// Lernstand-Abgleich über ein privates GitHub-Repository (seit Version 22).
// Der Token liegt nur im Speicher dieses Geräts. Ohne Token arbeitet die App rein lokal.
// Seit Version 46 hat jede Person ein eigenes privates Daten-Repository. Der Token bestimmt, welches:
// Ein fine-grained Token sieht nur sein Repository. Ohne gespeicherte Angabe gilt das ursprüngliche.
const cloudOwner='Wahrkraft',cloudRepos=['gate-to-english-daten-na','gate-to-english-daten'],cloudFile='lernstand.json'
const tokenKey='gate-github-token',repoKey=tokenKey+'-repo'
let ghToken='',ghExpiry='',cloudRepo=cloudRepos[1]
try{ghToken=localStorage.getItem(tokenKey)||'';ghExpiry=localStorage.getItem(tokenKey+'-ablauf')||'';let r=localStorage.getItem(repoKey);if(cloudRepos.includes(r))cloudRepo=r}catch{}
const repoApi=name=>'https://api.github.com/repos/'+cloudOwner+'/'+name
let cloudApi=repoApi(cloudRepo)
const enabled=!!ghToken
const account=enabled?(cloudRepo===cloudRepos[1]?'github':'github-'+cloudRepo):''
const legacyOwner=true
const scoped=enabled?'gate-v7-'+account:'gateEnglish1'
let revision=0,cloudEpoch='',dirty=false,remote=null,inFlight=false,gen=0,workTimer,loading=enabled,localReady=false,lastSaved=0
let cloudText=enabled?'Verbinde …':'Nur auf diesem Gerät · Abgleich einrichten',view='home',lastCheck=0,tabStale=false
const stamp=n=>new Date(n).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'})
const daysLeft=()=>ghExpiry?Math.ceil((Date.parse(ghExpiry+'T23:59:59')-Date.now())/86400000):NaN
function statusCloud(s){
 cloudText=s
 for(let id of ['#cloudStatus','#cloudDetail']){let node=$(id);if(node)node.textContent=s}
 if($('#cloudStatus')&&typeof cloudCalm==='function')$('#cloudStatus').hidden=cloudCalm()
 if($('#choices'))$('#choices').innerHTML=conflictPanel()
}
function expiryNote(){
 let n=daysLeft()
 if(!enabled||!(n<=30))return ''
 return '<p class="conflict"><b>'+(n<0?'Der Zugangsschlüssel ist abgelaufen.':'Der Zugangsschlüssel läuft in '+n+(n===1?' Tag':' Tagen')+' ab.')+'</b> Bitte auf GitHub einen neuen Token erzeugen und hier eintragen (siehe Anleitung).</p>'
}
function cloudBox(){
 if(!enabled)return '<section style="text-align:left"><h2>Mein Lernstand</h2><p id="cloudDetail">'+esc(cloudText)+'</p><p>Mit einem Zugangsschlüssel (GitHub-Token) wird dein Lernstand zwischen iPhone, iPad und Mac abgeglichen. Den Schlüssel bekommst du von Jochen. Er wird nur auf diesem Gerät gespeichert.</p><label>Zugangsschlüssel<input id="ghToken" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…"></label><label>Gültig bis<input id="ghExpiry" type="date" value="'+new Date(Date.now()+365*86400000).toISOString().slice(0,10)+'"></label>'+btn('Abgleich einrichten','connectCloud()','wide primary')+'<p class="hint">Nutze nur fiktive Fluggastdaten. Eine JSON-Sicherung enthält auch deine Einstellungen.</p>'
 return '<section style="text-align:left"><h2>Mein Lernstand</h2><p id="cloudDetail">'+esc(cloudText)+'</p>'+expiryNote()+'<div id="choices">'+conflictPanel()+'</div><p>Dein Lernstand wird über das private Daten-Repository auf GitHub abgeglichen'+(ghExpiry?' (Schlüssel gültig bis '+new Date(ghExpiry+'T12:00:00').toLocaleDateString('de-DE')+')':'')+'. Gemerkte Runden, Stimmen und Anzeige bleiben auf diesem Gerät. Sprachaufnahmen werden nicht hochgeladen.</p><div class="row">'+btn('Jetzt abgleichen','syncCloud(true)')+btn('Automatische Sicherungen','showBackups()')+'</div>'+btn('Zugangsschlüssel entfernen','disconnectCloud()','wide')+'<p class="hint">Nutze nur fiktive Fluggastdaten. Eine JSON-Sicherung enthält auch deine Einstellungen.</p>'
}
function describe(d){
 return d.own.length+' eigene Karten · '+Object.keys(d.days).length+' Lerntage · '+Object.values(d.days).reduce((n,x)=>n+x.total,0)+' Kartenübungen'
}
function conflictPanel(){
 if(!remote)return ''
 return '<div class="conflict"><b>Zwei Lernstände vorhanden</b><p>Dieses Gerät · '+describe(db)+'</p><p>GitHub · '+stamp(remote.saved)+'<br>'+describe(remote.data)+'</p><p>Sichere deinen lokalen Stand als JSON. Wähle anschließend, welcher Stand künftig gelten soll.</p>'+btn('Lokale Kopie speichern','backup()','wide')+btn('GitHub-Stand übernehmen','resolveCloud(false)','wide')+btn('Gerätestand übernehmen','resolveCloud(true)','wide')+'</div>'
}
function persistCloud(){
 try{
  if(!enabled){localStorage.setItem(scoped,JSON.stringify(db));return}
  let old=JSON.parse(localStorage.getItem(scoped)||'null')
  if(old&&(old.rev>revision||(old.dirty&&old.token!==lastCheck))){
   tabStale=true;storageOK=false;statusCloud('Weiterer Tab aktiv · bitte JSON sichern und neu laden');return
  }
  let token=crypto.randomUUID()
  localStorage.setItem(scoped,JSON.stringify({rev:revision,epoch:cloudEpoch,dirty,data:db,saved:lastSaved,token}))
  lastCheck=token;storageOK=true
 }catch{storageOK=false}
}
function devicePrefs(d){return {voice:d.voice,deVoice:d.deVoice||'',theme:d.theme||'light',big:!!d.big}}
function payload(){
 let p={...db};for(let k of Object.keys(devicePrefs(db)))delete p[k]
 return p
}
function checked(d){return validate({gate:1,db:{...d,...devicePrefs(db)}})}
function loadDevice(){
 let text
 try{
  text=localStorage.getItem(scoped)
  if(enabled&&text){
   let entry=JSON.parse(text)
   db=validate({gate:1,db:entry.data});revision=entry.rev;cloudEpoch=typeof entry.epoch==='string'?entry.epoch:'';dirty=entry.dirty;lastSaved=entry.saved||0;lastCheck=entry.token;localReady=true
  }else if(!enabled||legacyOwner){
   let old=JSON.parse(localStorage.getItem('gateEnglish1')||'null')
   if(old){db=validate({gate:1,db:old});localReady=true;dirty=enabled;persistCloud()}
   if(enabled&&!text&&old){let resume=localStorage.getItem('gate-resume-2');if(resume)localStorage.setItem(resumeKey,resume)}
  }
 }catch{storageOK=false;if(text)tabStale=true}
 // Seit Version 47 ist der Stimmenmix Standard. Geräte mit dem alten Standard „System“ wechseln einmalig, danach gilt die eigene Wahl.
 try{
  if(!tabStale&&!localStorage.getItem('gate-voice-default')){
   localStorage.setItem('gate-voice-default','1')
   if(db.voice===''){db.voice='ki:mix';if(localReady)persistCloud()}
  }
 }catch{}
}
function changedCloud(){
 dirty=true;gen++;persistCloud()
 if(!enabled)return
 if(tabStale)return
 if(!remote)statusCloud(storageOK?'Lokal gespeichert · Abgleich läuft':'Gerätespeicher nicht verfügbar')
 clearTimeout(workTimer);workTimer=setTimeout(()=>syncCloud(),3000)
}
const toBase64=t=>{let b=new TextEncoder().encode(t),out='';for(let i=0;i<b.length;i+=32768)out+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(out)}
const fromBase64=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0)))
async function github(path,options={},token=ghToken){
 let r=await fetch(cloudApi+path,{...options,headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:'Bearer '+token,...options.headers},cache:'no-store',signal:AbortSignal.timeout(15000)})
 if(r.status===404)return null
 if(r.status===409||r.status===422)throw Error('409')
 if(r.status===401)throw Error('401')
 if(r.status===403||r.status===429)throw Error(r.headers.get('x-ratelimit-remaining')==='0'?'429':'403')
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
// Liest lernstand.json, optional aus einem älteren Commit (ref).
async function readState(ref){
 let f=await github('/contents/'+cloudFile+(ref?'?ref='+encodeURIComponent(ref):''))
 if(!f)return null
 let text=fromBase64(f.encoding==='base64'&&f.content?f.content:(await github('/git/blobs/'+f.sha)).content)
 let row=JSON.parse(text)
 if(!Number.isSafeInteger(row?.rev)||row.rev<1||!row.data)throw Error('400')
 return {rev:row.rev,saved:row.saved,epoch:typeof row.epoch==='string'?row.epoch:'',data:row.data,sha:f.sha}
}
// Schreibt nur, wenn GitHub noch den erwarteten Stand hat. Sonst 409 wie beim früheren Server.
async function writeState(rev,data){
 let current=await readState()
 if((current?.rev||0)!==rev)throw Error('409')
 let saved=Date.now(),text=JSON.stringify({format:'gate-to-english-lernstand',rev:rev+1,saved,...(cloudEpoch?{epoch:cloudEpoch}:{}),data},null,1)
 if(new TextEncoder().encode(text).length>1800000)throw Error('413')
 await github('/contents/'+cloudFile,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'Lernstand '+(rev+1)+' · '+describe(data),content:toBase64(text),...(current?{sha:current.sha}:{})})})
 return {rev:rev+1,saved}
}
async function connectCloud(){
 let token=$('#ghToken')?.value.trim()||'',until=$('#ghExpiry')?.value||''
 if(!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(token))return toast('Bitte den vollständigen Zugangsschlüssel einfügen. Er beginnt mit github_pat_.')
 statusCloud('Prüfe Zugangsschlüssel …')
 try{
  // Das erste Daten-Repository, auf das der Token zugreifen darf, gehört zu diesem Zugang.
  let repo=null,name=''
  for(name of cloudRepos){cloudApi=repoApi(name);repo=await github('',{},token);if(repo)break}
  if(!repo){cloudApi=repoApi(cloudRepo);throw Error('404')}
  if(repo.permissions&&!repo.permissions.push){cloudApi=repoApi(cloudRepo);throw Error('403')}
  localStorage.setItem(repoKey,name)
  // Ein unbenutztes Gerät übernimmt den GitHub-Stand ohne Rückfrage. Sonst entscheidet die Konfliktauswahl.
  if(db.own.length||Object.keys(db.days).length||Object.keys(db.history).length||db.marks.length)persistCloud()
  else localStorage.removeItem('gateEnglish1')
  localStorage.setItem(tokenKey,token)
  if(/^\d{4}-\d\d-\d\d$/.test(until))localStorage.setItem(tokenKey+'-ablauf',until);else localStorage.removeItem(tokenKey+'-ablauf')
  toast('Abgleich eingerichtet');location.reload()
 }catch(e){
  statusCloud(e.message==='401'?'Zugangsschlüssel ungültig oder abgelaufen':e.message==='404'?'Kein Zugriff auf das Daten-Repository · Token prüfen':e.message==='403'?'Token darf nicht schreiben · Contents: Read and write wählen':'GitHub nicht erreichbar · später erneut versuchen')
 }
}
function disconnectCloud(){
 if(!confirm('Zugangsschlüssel von diesem Gerät entfernen? Der Lernstand bleibt auf diesem Gerät und auf GitHub erhalten.'))return
 try{localStorage.setItem('gateEnglish1',JSON.stringify(db));localStorage.removeItem(tokenKey);localStorage.removeItem(tokenKey+'-ablauf');localStorage.removeItem(repoKey)}catch{}
 location.reload()
}
function applyCloud(row){
 let next=checked(row.data)
 db=next;revision=row.rev;cloudEpoch=row.epoch||'';lastSaved=row.saved;dirty=false;remote=null;localReady=true;persistCloud()
 pruneRounds()
 if(topic===11&&!db.own.length)topic=filter=-1
}
function stillCurrent(){return !document.body?.classList.contains('focus')&&['home','settings','boot'].includes(view)}
function refreshScreen(){
 if(view==='settings')settings()
 else if(view==='home'||view==='boot')home()
}
// Seit Version 41: Ohne Netz (Fehler beim Abruf oder Zeitüberschreitung) bleiben die Änderungen auf dem Gerät
// und werden beim nächsten Abgleich gesendet, spätestens wenn das Netz zurück ist.
const offlineError=e=>e?.name==='TypeError'||e?.name==='TimeoutError'||e?.name==='AbortError'||(typeof navigator!=='undefined'&&navigator.onLine===false)
async function syncCloud(manual=false){
 if(!enabled||inFlight||tabStale)return
 if(remote&&!manual)return
 inFlight=true
 let redraw=false
 try{
  if(dirty&&!remote){
   let n=gen,posted=payload()
   try{
    let response=await writeState(revision,posted)
    revision=response.rev;lastSaved=response.saved;dirty=n!==gen;localReady=true;persistCloud()
   }catch(e){if(e.message!=='409')throw e}
  }
  if(!dirty||!remote||manual){
   let row=await readState()||{rev:0,data:null}
   if(row.rev>revision){
    let verified=checked(row.data)
    if(dirty){
     if(JSON.stringify({...verified,...devicePrefs(db)})===JSON.stringify(db)){applyCloud(row)}
     else if(revision&&(row.epoch||'')===cloudEpoch){
      // Seit Version 29: Beide Geräte haben geübt. Die Stände werden ohne Rückfrage zusammengeführt.
      db=checked(mergeStates(payload(),verified));revision=row.rev;gen++;persistCloud();pruneRounds()
      statusCloud('Änderungen ausstehend');redraw=true
     }
     else{remote={...row,data:verified};statusCloud('Zwei Stände · Einstellungen öffnen');return}
    }else if(stillCurrent()){
     applyCloud(row);redraw=true
    }else{statusCloud('Neuer Stand verfügbar · Home öffnen');return}
   }else if(!row.rev&&revision){statusCloud('GitHub-Stand fehlt · lokale Kopie sichern');return}
  }
  if(!tabStale)statusCloud(dirty?'Änderungen ausstehend':lastSaved?'Synchronisiert · '+stamp(lastSaved):'GitHub bereit')
 }catch(e){
  statusCloud(e.message==='401'?'Zugangsschlüssel ungültig oder abgelaufen · Einstellungen öffnen':e.message==='403'?'Kein Schreibrecht auf GitHub · Token prüfen':e.message==='429'?'GitHub-Limit erreicht · später erneut versuchen':e.message==='413'?'Zu viele Daten · JSON sichern':!storageOK?'Speicherung prüfen · JSON sichern':offlineError(e)?'Offline · Abgleich folgt automatisch':'Abgleich ausstehend · erneut versuchen')
 }finally{
  inFlight=false
  if(loading){loading=false;$('header').inert=false;$('nav').inert=false;appearance();home()}
  else if(redraw&&stillCurrent())refreshScreen()
  if(dirty&&!remote&&!tabStale&&cloudText==='Änderungen ausstehend')workTimer=setTimeout(()=>syncCloud(),500)
 }
}
// Führt zwei Lernstände zusammen (seit Version 29). Einstellungen von diesem Gerät, Karten und Markierungen
// aus beiden Ständen, je Karte und Richtung der zuletzt geübte Verlauf, je Lerntag der höhere Zählerstand.
function mergeStates(mine,theirs){
 const later=(a,b)=>!a?b:!b?a:((b.fs?.at||0)>(a.fs?.at||0)?b:a)
 const history={...theirs.history}
 for(const [k,h] of Object.entries(mine.history))history[k]=later(h,history[k])
 const days={...theirs.days}
 for(const [k,d] of Object.entries(mine.days)){
  const o=days[k]
  if(!o){days[k]=d;continue}
  const m={...o,...d}
  for(const f of Object.keys(m))if(typeof m[f]==='number')m[f]=Math.max(d[f]||0,o[f]||0)
  if(d.practice||o.practice){m.practice={...o.practice,...d.practice};for(const f of Object.keys(m.practice))m.practice[f]=Math.max(d.practice?.[f]||0,o.practice?.[f]||0)}
  days[k]=m
 }
 const ids=new Set(mine.own.map(c=>c.id))
 const own=mine.own.concat(theirs.own.filter(c=>!ids.has(c.id)))
 const union=(a=[],b=[])=>[...new Set([...a,...b])]
 return {...theirs,...mine,own,days,history,marks:union(mine.marks,theirs.marks),favs:union(mine.favs,theirs.favs)}
}
function resolveCloud(local){
 if(!remote||inFlight||!confirm(local?'Den aktuellen GitHub-Stand durch diesen Gerätestand ersetzen?':'Den lokalen Lernstand durch den GitHub-Stand ersetzen?'))return
 if(local){revision=remote.rev;cloudEpoch=remote.epoch||'';remote=null;changedCloud();syncCloud()}
 else{applyCloud(remote);clearRounds();statusCloud('GitHub-Stand übernommen');home();syncCloud()}
}
async function showBackups(){
 page(5,[showBackups],heading('Sicherungen auf GitHub')+'<p>Jeder Abgleich legt im privaten Daten-Repository einen eigenen Stand an. Hier siehst du die letzten 30. Eine Wiederherstellung legt einen neuen Stand an, ältere bleiben erhalten.</p>'+btn('Aktuelle JSON-Datei sichern','backup()')+'<div id="snapshots">Lade …</div>')
 try{
  let list=await github('/commits?path='+cloudFile+'&per_page=30')||[]
  if($('#snapshots'))$('#snapshots').innerHTML=list.map(x=>'<section><b>'+stamp(Date.parse(x.commit.committer.date))+'</b><p>'+esc(x.commit.message.split('\n')[0])+'</p>'+btn('Stand prüfen',"inspectBackup('"+x.sha.replace(/[^a-f0-9]/g,'')+"')")+'</section>').join('')||'<p>Noch keine Sicherungen vorhanden.</p>'
 }catch{if($('#snapshots'))$('#snapshots').textContent='Sicherungen derzeit nicht erreichbar.'}
}
async function inspectBackup(ref){
 try{
  if(inFlight||dirty||remote||tabStale)return toast('Bitte zuerst die Synchronisierung unter Einstellungen abschließen.')
  let row=await readState(ref),next=checked(row.data)
  if(!$('#snapshots')||dirty||inFlight||remote)return
  if(!confirm('Stand '+row.rev+' vom '+stamp(row.saved)+' übernehmen? '+describe(next)+'. Der aktuelle Lernstand wird ersetzt.'))return
  // Neue Epoche: Andere Geräte übernehmen den wiederhergestellten Stand, statt ihn mit ihrem alten zusammenzuführen.
  // Die Wiederherstellung ersetzt bewusst den neuesten Stand, auch wenn dieses Gerät ihn noch nicht kannte.
  let latest=await readState();if(latest)revision=Math.max(revision,latest.rev)
  db=next;cloudEpoch=crypto.randomUUID().slice(0,8);clearRounds();topic=filter=-1;changedCloud();home();await syncCloud()
 }catch{toast('Dieser Stand konnte nicht geladen werden.')}
}
function startCloud(){
 loadDevice()
 try{const a=JSON.parse(localStorage.getItem(resumeKey+'-more'));if(Array.isArray(a))shelf=a.filter(validResume).slice(0,4)}catch{}
 try{let p=JSON.parse(localStorage.getItem(resumeKey));if(validResume(p))pending=p}catch{}
 appearance()
 if(!enabled){home();return}
 if(localReady||tabStale){loading=false;home()}
 else{view='boot';$('header').inert=true;$('nav').inert=true;$('main').innerHTML='<section>Dein Lernstand wird geladen …</section>'}
 syncCloud()
 window.addEventListener('online',()=>syncCloud())
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden||dirty)syncCloud()})
 setInterval(()=>{if(!document.hidden)syncCloud()},20000)
}

