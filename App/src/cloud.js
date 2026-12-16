const account=document.documentElement?.dataset?.user
const legacyOwner=document.documentElement?.dataset?.legacy==='1'
const enabled=!!account&&/^[a-f0-9]{64}$/.test(account)
const scoped=enabled?'gate-v7-'+account:'gateEnglish1'
let revision=0,dirty=false,remote=null,inFlight=false,gen=0,workTimer,loading=enabled,localReady=false,lastSaved=0
let cloudText='Verbinde …',view='home',lastCheck=0,tabStale=false
const stamp=n=>new Date(n).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'})
function statusCloud(s){
 cloudText=s
 for(let id of ['#cloudStatus','#cloudDetail']){let node=$(id);if(node)node.textContent=s}
 if($('#choices'))$('#choices').innerHTML=conflictPanel()
}
function cloudBox(){
 return '<section style="text-align:left"><h2>Mein Lernstand</h2><p id="cloudDetail">'+esc(cloudText)+'</p><div id="choices">'+conflictPanel()+'</div><p>Dein Lernstand wird mit deinem ChatGPT-Konto abgeglichen. Gemerkte Runden, Stimmen und Anzeige bleiben auf diesem Gerät. Sprachaufnahmen werden nicht hochgeladen.</p><div class="row">'+btn('Jetzt abgleichen','syncCloud(true)')+btn('Automatische Sicherungen','showBackups()')+'</div><p class="hint">Nutze nur fiktive Fluggastdaten. Eine JSON-Sicherung enthält auch deine Einstellungen.</p>'
}
function describe(d){
 return d.own.length+' eigene Karten · '+Object.keys(d.days).length+' Lerntage · '+Object.values(d.days).reduce((n,x)=>n+x.total,0)+' Kartenübungen'
}
function conflictPanel(){
 if(!remote)return ''
 return '<div class="conflict"><b>Zwei Lernstände vorhanden</b><p>Dieses Gerät · '+describe(db)+'</p><p>Cloud · '+stamp(remote.saved)+'<br>'+describe(remote.data)+'</p><p>Sichere deinen lokalen Stand als JSON. Wähle anschließend, welcher Stand künftig gelten soll.</p>'+btn('Lokale Kopie speichern','backup()','wide')+btn('Cloud übernehmen','resolveCloud(false)','wide')+btn('Gerätestand übernehmen','resolveCloud(true)','wide')+'</div>'
}
function persistCloud(){
 try{
  if(!enabled){localStorage.setItem(scoped,JSON.stringify(db));return}
  let old=JSON.parse(localStorage.getItem(scoped)||'null')
  if(old&&(old.rev>revision||(old.dirty&&old.token!==lastCheck))){
   tabStale=true;storageOK=false;statusCloud('Weiterer Tab aktiv · bitte JSON sichern und neu laden');return
  }
  let token=crypto.randomUUID()
  localStorage.setItem(scoped,JSON.stringify({rev:revision,dirty,data:db,saved:lastSaved,token}))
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
   db=validate({gate:1,db:entry.data});revision=entry.rev;dirty=entry.dirty;lastSaved=entry.saved||0;lastCheck=entry.token;localReady=true
  }else if(!enabled||legacyOwner){
   let old=JSON.parse(localStorage.getItem('gateEnglish1')||'null')
   if(old){db=validate({gate:1,db:old});localReady=true;dirty=enabled;persistCloud()}
   if(enabled&&!text&&old){let resume=localStorage.getItem('gate-resume-2');if(resume)localStorage.setItem(resumeKey,resume)}
  }
 }catch{storageOK=false;if(text)tabStale=true}
}
function changedCloud(){
 dirty=true;gen++;persistCloud()
 if(!enabled)return
 if(tabStale)return
 if(!remote)statusCloud(storageOK?'Lokal gespeichert · Abgleich läuft':'Gerätespeicher nicht verfügbar')
 clearTimeout(workTimer);workTimer=setTimeout(()=>syncCloud(),400)
}
async function requestCloud(path,body){
 let headers={'X-Gate-Account':account}
 if(body)headers['Content-Type']='application/json'
 let r=await fetch(path,{headers,method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error(String(r.status))
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error('401')
 return JSON.parse(await r.text())
}
function applyCloud(row){
 let next=checked(row.data)
 db=next;revision=row.rev;lastSaved=row.saved;dirty=false;remote=null;localReady=true;persistCloud()
 pruneRounds()
 if(topic===11&&!db.own.length)topic=filter=-1
}
function stillCurrent(){return !document.body?.classList.contains('focus')&&['home','settings','boot'].includes(view)}
function refreshScreen(){
 if(view==='settings')settings()
 else if(view==='home'||view==='boot')home()
}
async function syncCloud(manual=false){
 if(!enabled||inFlight||tabStale)return
 if(remote&&!manual)return
 inFlight=true
 let redraw=false
 try{
  if(dirty&&!remote){
   let n=gen,posted=payload()
   try{
    let response=await requestCloud('/api/state',{rev:revision,data:posted})
    revision=response.rev;lastSaved=response.saved;dirty=n!==gen;localReady=true;persistCloud()
   }catch(e){if(e.message!=='409')throw e}
  }
  if(!dirty||!remote||manual){
   let row=await requestCloud('/api/state?after='+revision)
   if(row.rev>revision){
    let verified=checked(row.data)
    if(dirty){
     if(JSON.stringify({...verified,...devicePrefs(db)})===JSON.stringify(db)){applyCloud(row)}
     else{remote={...row,data:verified};statusCloud('Zwei Stände · Einstellungen öffnen');return}
    }else if(stillCurrent()){
     applyCloud(row);redraw=true
    }else{statusCloud('Neuer Stand verfügbar · Home öffnen');return}
   }else if(!row.rev&&revision){statusCloud('Cloud leer · lokale Kopie sichern');return}
  }
  if(!tabStale)statusCloud(dirty?'Änderungen ausstehend':lastSaved?'Synchronisiert · '+stamp(lastSaved):'Cloud bereit')
 }catch(e){
  statusCloud(['401','403'].includes(e.message)?'Bitte mit demselben Konto neu öffnen':e.message==='413'?'Zu viele Daten · JSON sichern':storageOK?'Abgleich ausstehend · erneut versuchen':'Speicherung prüfen · JSON sichern')
 }finally{
  inFlight=false
  if(loading){loading=false;$('header').inert=false;$('nav').inert=false;appearance();home()}
  else if(redraw&&stillCurrent())refreshScreen()
  if(dirty&&!remote&&!tabStale&&cloudText==='Änderungen ausstehend')workTimer=setTimeout(()=>syncCloud(),500)
 }
}
function resolveCloud(local){
 if(!remote||inFlight||!confirm(local?'Den aktuellen Cloud-Stand durch diesen Gerätestand ersetzen?':'Den lokalen Lernstand durch den Cloud-Stand ersetzen?'))return
 if(local){revision=remote.rev;remote=null;changedCloud();syncCloud()}
 else{applyCloud(remote);clearRounds();statusCloud('Cloud-Stand übernommen');home();syncCloud()}
}
async function showBackups(){
 page(5,[showBackups],heading('Cloud-Sicherungen')+'<p>Gesichert werden die letzten zehn Stände und der letzte Stand von bis zu 14 aktiven Tagen (UTC). Eine Wiederherstellung legt eine neue Version an.</p>'+btn('Aktuelle JSON-Datei sichern','backup()')+'<div id="snapshots">Lade …</div>')
 try{
  let list=await requestCloud('/api/backups')
  if($('#snapshots'))$('#snapshots').innerHTML=list.map(x=>'<section><b>'+stamp(x.saved)+'</b><p>Stand '+x.rev+' · '+x.own+' eigene Karten</p>'+btn('Stand prüfen','inspectBackup('+x.rev+')')+'</section>').join('')||'<p>Noch keine Sicherungen vorhanden.</p>'
 }catch{if($('#snapshots'))$('#snapshots').textContent='Sicherungen derzeit nicht erreichbar.'}
}
async function inspectBackup(rev){
 try{
  if(inFlight||dirty||remote||tabStale)return toast('Bitte zuerst die Synchronisierung unter Einstellungen abschließen.')
  let row=await requestCloud('/api/state?rev='+rev),next=checked(row.data)
  if(!$('#snapshots')||dirty||inFlight||remote)return
  if(!confirm('Stand '+rev+' vom '+stamp(row.saved)+' übernehmen? '+describe(next)+'. Der aktuelle Lernstand wird ersetzt.'))return
  db=next;clearRounds();topic=filter=-1;changedCloud();home();await syncCloud()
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

