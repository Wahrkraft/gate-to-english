// Prüft den Lernstand-Abgleich über GitHub mit einem nachgebildeten Daten-Repository.
// Abgedeckt: lokaler Betrieb ohne Token, Einrichtung, Übernahme alter Gerätedaten, Abgleich zwischen Geräten,
// automatisches Zusammenführen, Konfliktauswahl nach Wiederherstellung, Wiederherstellung älterer Stände, Fehlermeldungen und der vollständige Import einer JSON-Sicherung.
// Optional: GATE_EXPORT=/pfad/zur/Sicherung.json prüft zusätzlich einen echten Export (wird nicht gespeichert).
import fs from 'node:fs'
import vm from 'node:vm'
import crypto from 'node:crypto'
import assert from 'node:assert/strict'

const TOKEN='github_pat_'+'T'.repeat(40)

// --- Nachgebildetes GitHub-Repository -------------------------------------------------
function fakeGitHub(repo='gate-to-english-daten',token=TOKEN){
 const API='https://api.github.com/repos/Wahrkraft/'+repo
 const gh={file:null,commits:[],calls:0,blobs:{},offline:false}
 const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json',...headers}})
 gh.fetch=async(url,o={})=>{
  gh.calls++
  if(gh.offline)throw TypeError('Failed to fetch')
  assert.equal(o.cache,'no-store')
  if(o.headers?.Authorization!=='Bearer '+token)return json({message:'Bad credentials'},401)
  // Ein fine-grained Token sieht nur sein eigenes Daten-Repository.
  if(!url.startsWith(API+'/')&&url!==API)return json({message:'Not Found'},404)
  const u=new URL(url),path=u.pathname.slice(new URL(API).pathname.length),method=o.method||'GET'
  if(path===''&&method==='GET')return json({full_name:'Wahrkraft/'+repo,private:true,permissions:{push:true}})
  if(path==='/contents/lernstand.json'&&method==='GET'){
   const ref=u.searchParams.get('ref')
   const f=ref?gh.commits.find(c=>c.sha===ref)?.file:gh.file
   if(!f)return json({message:'Not Found'},404)
   // Große Dateien liefert GitHub ohne Inhalt; dann wird der Blob nachgeladen.
   const big=f.content.length>2000&&gh.bigFiles
   return json({sha:f.sha,encoding:big?'none':'base64',content:big?'':f.content.match(/.{1,60}/g).join('\n')})
  }
  if(path==='/contents/lernstand.json'&&method==='PUT'){
   const body=JSON.parse(o.body)
   if(gh.file&&!body.sha)return json({message:'sha missing'},422)
   if(gh.file&&body.sha!==gh.file.sha)return json({message:'conflict'},409)
   const sha=crypto.createHash('sha1').update(body.content+gh.commits.length).digest('hex')
   gh.file={sha,content:body.content};gh.blobs[sha]=body.content
   gh.commits.unshift({sha:crypto.createHash('sha1').update(sha).digest('hex'),file:gh.file,message:body.message,date:new Date(Date.now()+gh.commits.length*1000).toISOString()})
   return json({content:{sha}},gh.commits.length===1?201:200)
  }
  if(path==='/commits'&&method==='GET'){
   assert.equal(u.searchParams.get('path'),'lernstand.json')
   return json(gh.commits.slice(0,+u.searchParams.get('per_page')||30).map(c=>({sha:c.sha,commit:{message:c.message,committer:{date:c.date}}})))
  }
  if(path.startsWith('/git/blobs/')){const c=gh.blobs[path.split('/').pop()];return c?json({content:c,encoding:'base64'}):json({},404)}
  return json({message:'unexpected '+method+' '+path},500)
 }
 gh.state=()=>gh.file&&JSON.parse(Buffer.from(gh.file.content,'base64').toString('utf8'))
 return gh
}

// --- Ein Gerät mit eigenem Gerätespeicher ----------------------------------------------
const html=fs.readFileSync('dist/index.html','utf8')
const scripts=[...html.matchAll(/<script src="([^"?]+)/g)].map(m=>fs.readFileSync('dist/'+m[1],'utf8'))
assert.equal(scripts.length,8)
const wait=async run=>{for(let i=0;i<200;i++){if(!run('inFlight'))return;await new Promise(r=>setTimeout(r,5))}throw Error('timeout')}
async function device(gh,data={},answer=true){
 const nodes={},toasts=[],reloads={n:0}
 const context=vm.createContext({console,crypto,structuredClone,TextEncoder,TextDecoder,btoa,atob,fetch:(u,o)=>gh.fetch(u,o),AbortSignal,
  document:{documentElement:{dataset:{},style:{}},addEventListener(){},querySelector:k=>nodes[k]??={innerHTML:'',value:'',textContent:'',setAttribute(){},removeAttribute(){}}},
  window:{addEventListener(){}},location:{reload(){reloads.n++}},scrollTo(){},confirm:()=>answer,
  localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]},setInterval(){},clearTimeout(){},setTimeout(){}})
 const run=s=>vm.runInContext(s,context)
 for(const s of scripts)run(s)
 run('toast=t=>__toasts.push(t)');context.__toasts=toasts
 await wait(run)
 run.nodes=nodes;run.toasts=toasts;run.reloads=reloads;run.data=data
 return run
}
const withToken=(extra={})=>({'gate-github-token':TOKEN,'gate-github-token-ablauf':'2027-12-16',...extra})

// 1. Ohne Token arbeitet die App lokal wie bisher.
let gh=fakeGitHub()
const local={}
let p=await device(gh,local)
assert.equal(p('enabled'),false)
assert.match(p('cloudText'),/Nur auf diesem Gerät/)
p('db.goal=9;db.marks.push(cards[0].id);save()')
assert.equal(JSON.parse(local.gateEnglish1).goal,9)
assert.equal(gh.calls,0)
p('settings()')
assert(p.nodes.main.innerHTML.includes('id="ghToken"')&&p.nodes.main.innerHTML.includes('connectCloud()'))

// 2. Einrichtung: falscher Schlüssel wird abgelehnt, richtiger übernimmt die bisherigen Gerätedaten.
p.nodes['#ghToken']={}; p.nodes['#ghToken'].value='falsch';await p('connectCloud()')
assert.equal(local['gate-github-token'],undefined)
assert.match(p.toasts.at(-1),/vollständigen Zugangsschlüssel/)
p.nodes['#ghToken']={}; p.nodes['#ghToken'].value='github_pat_'+'X'.repeat(40);await p('connectCloud()')
assert.equal(local['gate-github-token'],undefined)
assert.match(p('cloudText'),/ungültig/)
p.nodes['#ghToken']={}; p.nodes['#ghToken'].value=' '+TOKEN+' ';p.nodes['#ghExpiry']={}; p.nodes['#ghExpiry'].value='2027-12-16';await p('connectCloud()')
assert.equal(local['gate-github-token'],TOKEN)
assert.equal(local['gate-github-token-ablauf'],'2027-12-16')
assert.equal(p.reloads.n,1)
let a=await device(gh,local)
assert.equal(a('enabled'),true)
assert.equal(a('revision'),1)
assert.equal(gh.state().rev,1)
assert.equal(gh.state().data.goal,9)
assert.equal(gh.state().data.voice,undefined,'Geräteeinstellungen bleiben lokal')

// 3. Alte Gerätedaten mit eigener Karte und Umlauten gelangen vollständig nach GitHub.
gh=fakeGitHub()
const shared={gateEnglish1:JSON.stringify({goal:11,rate:.83,voice:'',pause:5,own:[{id:'u1',en:'My suitcase',de:'Mein Gepäckstück – größer als erlaubt',q:'',t:11}],marks:[],days:{},history:{}})}
a=await device(gh,withToken(shared))
assert.equal(a('revision'),1)
assert.equal(gh.state().data.own[0].de,'Mein Gepäckstück – größer als erlaubt')
assert.match(gh.commits[0].message,/^Lernstand 1 · 1 eigene Karten/)

// 4. Ein neues Gerät mit Token lädt den Stand von GitHub.
const x=await device(gh,withToken())
assert.equal(x('db.goal'),11)
assert.equal(x('db.own.length'),1)
assert.match(x('cloudText'),/Synchronisiert|GitHub bereit/)

// 5. Ein unbenutztes Gerät, das den Token nachträglich bekommt, übernimmt GitHub ohne Konfliktfrage.
const fresh={}
p=await device(gh,fresh);p('save()')
p.nodes['#ghToken']={}; p.nodes['#ghToken'].value=TOKEN;await p('connectCloud()')
assert.equal(fresh.gateEnglish1,undefined)
p=await device(gh,fresh)
assert.equal(p('db.goal'),11);assert.equal(p('remote'),null)

// 6. Seit Version 29: Haben beide Geräte geübt, werden die Stände ohne Rückfrage zusammengeführt.
const k1=a('cards[0].id')+':speak',k2=a('cards[1].id')+':speak'
await a(`db.goal=21;db.voice="test";db.own.push({id:'u7',en:'Gate B12',de:'Flugsteig B12',q:'',t:11});db.marks.push('u7');db.history['${k1}']={level:2,last:2,due:Date.now()+86400000,fs:{s:3,d:5,at:Date.now()-5000}};db.days['2026-12-01']={total:4,seconds:60,passive:0,correct:3,calls:0};save();syncCloud()`)
assert.equal(a('revision'),2)
await x(`db.goal=32;db.history['${k2}']={level:1,last:1,due:Date.now()+86400000,fs:{s:1,d:6,at:Date.now()}};db.history['${k1}']={level:0,last:0,due:Date.now()+600000,fs:{s:.2,d:8,at:Date.now()}};db.days['2026-12-01']={total:2,seconds:90,passive:1,correct:1,calls:0};save();syncCloud()`)
assert.equal(x('remote'),null,'keine Konfliktauswahl')
assert.equal(x('db.goal'),32,'Einstellung dieses Geräts bleibt')
assert.equal(x('db.own.some(c=>c.id==="u7")&&db.marks.includes("u7")'),true,'Karte und Markierung vom anderen Gerät')
assert.equal(x(`db.history['${k1}'].last`),0,'zuletzt geübter Verlauf gewinnt')
assert.equal(x(`!!db.history['${k2}']`),true)
assert.deepEqual(JSON.parse(x('JSON.stringify(db.days["2026-12-01"])')),{total:4,seconds:90,passive:1,correct:3,calls:0})
await x('syncCloud()')
assert.equal(gh.state().rev,3);assert.equal(gh.state().data.goal,32);assert.equal(gh.state().data.own.length,2)
await a('syncCloud()')
assert.equal(a('db.goal'),32);assert.equal(a('db.voice'),'test');assert.equal(a(`db.history['${k1}'].last`),0)
// Bei gleichem Stand ohne Unterschied wird einfach übernommen.
await x('db.goal=12;save();syncCloud()')
await a('syncCloud()')
assert.equal(a('db.goal'),12)
assert.equal(a('db.voice'),'test')

// 7. Nach einer Wiederherstellung (neue Epoche) wird nicht zusammengeführt: Auswahl wie bisher.
a.nodes['#snapshots']={innerHTML:'x'}
await a(`inspectBackup('${gh.commits[0].sha}')`)
const restoredEpoch=gh.state().epoch
assert.match(restoredEpoch,/^[0-9a-f]{8}$/)
await x('db.goal=41;save();syncCloud()')
assert.match(x('cloudText'),/Zwei Stände/)
x('settings()');assert(x.nodes.main.innerHTML.includes('GitHub-Stand übernehmen'))
x('resolveCloud(true)');await wait(x)
assert.equal(gh.state().data.goal,41);assert.equal(gh.state().epoch,restoredEpoch)
await a('syncCloud()');assert.equal(a('db.goal'),41)
await a('db.goal=40;save();syncCloud()')
await x('db.goal=39;save();syncCloud()')
assert.match(x('cloudText'),/Änderungen ausstehend/,'gleiche Epoche: zusammenführen')
await x('syncCloud()');assert.equal(gh.state().data.goal,39)
await a(`inspectBackup('${gh.commits[0].sha}')`)
await x('db.goal=38;save();syncCloud()')
x('resolveCloud(false)');await wait(x)
assert.equal(x('db.goal'),39);assert.equal(x('cloudEpoch'),gh.state().epoch)
await a('syncCloud()')

// 8. Ältere Stände anzeigen und wiederherstellen.
await a('showBackups()')
assert.equal((a.nodes['#snapshots'].innerHTML.match(/Stand prüfen/g)||[]).length,gh.commits.length)
const first=gh.commits.at(-1).sha
a.nodes['#snapshots']={innerHTML:'x'}
await a(`inspectBackup('${first}')`)
assert.equal(a('db.goal'),11)
assert.equal(gh.state().rev,a('revision'))
assert.equal(gh.state().data.goal,11)
for(let i=0;i<35;i++)await a('db.goal++;save();syncCloud()')
await a('showBackups()')
assert.equal((a.nodes['#snapshots'].innerHTML.match(/Stand prüfen/g)||[]).length,30)

// 9. Große Lernstände werden über den Blob nachgeladen.
gh.bigFiles=true
const y=await device(gh,withToken())
assert.equal(y('db.goal'),46)
gh.bigFiles=false

// 10. Fehlermeldungen: abgelaufener Token, offline, Ablaufwarnung.
let bad=await device(gh,{'gate-github-token':'github_pat_'+'Z'.repeat(40),'gate-github-token-ablauf':'2020-01-01'})
assert.match(bad('cloudText'),/Zugangsschlüssel ungültig oder abgelaufen/)
bad('settings()');assert.match(bad.nodes.main.innerHTML,/Zugangsschlüssel ist abgelaufen/)
gh.offline=true
await a('db.goal=50;save();syncCloud()')
assert.match(a('cloudText'),/^Offline · Abgleich folgt automatisch/)
assert(a('cloudCalm()'),'Offline-Hinweis stört nicht auf der Startseite')
gh.offline=false
await a('syncCloud()')
assert.equal(gh.state().data.goal,50)
// Seit Version 41: Ohne Netz geübt, App geschlossen und offline neu gestartet. Die Änderungen bleiben
// auf dem Gerät und werden gesendet, sobald das Netz zurück ist.
{
 const saved={file:gh.file,commits:[...gh.commits]}
 const store=withToken()
 const o1=await device(gh,store)
 gh.offline=true
 await o1('db.goal=61;db.marks.push(cards[3].id);save();syncCloud()')
 assert.match(o1('cloudText'),/^Offline/)
 const o2=await device(gh,store)
 assert.equal(o2('db.goal'),61)
 assert.equal(o2('dirty'),true)
 assert.match(o2('cloudText'),/^Offline/)
 o2('settings()');assert.match(o2.nodes.main.innerHTML,/Offline-Modus/)
 gh.offline=false
 await o2('syncCloud()')
 assert.equal(gh.state().data.goal,61)
 assert(gh.state().data.marks.includes(o2('cards[3].id')))
 assert.equal(o2('dirty'),false)
 assert.match(o2('cloudText'),/^Synchronisiert/)
 gh.file=saved.file;gh.commits=saved.commits
}
const soon=new Date(Date.now()+10*86400000).toISOString().slice(0,10)
let warn=await device(gh,withToken({'gate-github-token-ablauf':soon}))
warn('settings()');assert.match(warn.nodes.main.innerHTML,/läuft in 1[01] Tagen ab/)

// 11. Token entfernen: Lernstand bleibt auf dem Gerät.
const leave=withToken()
let l=await device(gh,leave)
l('disconnectCloud()')
assert.equal(leave['gate-github-token'],undefined)
l=await device(gh,leave)
assert.equal(l('enabled'),false)
assert.equal(l('db.goal'),50)

// 11b. Seit Version 46: Ein Token für Nas Daten-Repository landet dort und beginnt bei null.
{
 const NA='github_pat_'+'N'.repeat(40),ghNa=fakeGitHub('gate-to-english-daten-na',NA)
 const jo=await device(gh,withToken())
 const backupJson=jo('JSON.stringify({gate:1,db:{...db,own:[{id:"u3",en:"Hello",de:"Hallo",q:"",t:11}],marks:["u3"],days:{"2026-12-01":{total:5,seconds:9,passive:0,correct:4,calls:0}}}})')
 const naDev={}
 let n=await device(ghNa,naDev)
 n.nodes['#ghToken']={};n.nodes['#ghToken'].value=NA;await n('connectCloud()')
 assert.equal(naDev['gate-github-token-repo'],'gate-to-english-daten-na')
 n=await device(ghNa,naDev)
 assert.equal(n('enabled'),true)
 assert.equal(n('cloudApi'),'https://api.github.com/repos/Wahrkraft/gate-to-english-daten-na')
 assert.equal(n('Object.keys(db.history).length+Object.keys(db.days).length+db.marks.length'),0,'Na beginnt bei null')
 await n(`restoreWords({text:async()=>${JSON.stringify(backupJson)}})`)
 assert.equal(n('db.own.length'),1,'eigene Karte übernommen')
 assert.equal(n('Object.keys(db.days).length+db.marks.length'),0,'ohne Lernfortschritt')
 await wait(n);await n('syncCloud()')
 assert.equal(ghNa.state().data.own[0].id,'u3')
 assert.equal(n.data['gate-v7-github-gate-to-english-daten-na']!==undefined,true)
 // Jochens Token bleibt beim ursprünglichen Repository.
 const joNew={}
 let j=await device(gh,joNew);j.nodes['#ghToken']={};j.nodes['#ghToken'].value=TOKEN;await j('connectCloud()')
 assert.equal(joNew['gate-github-token-repo'],'gate-to-english-daten')
 n('disconnectCloud()');assert.equal(naDev['gate-github-token-repo'],undefined)
}
console.log('PASS: lokal ohne Token, Einrichtung, Übernahme, Abgleich, Konflikte, Sicherungen, große Dateien, Fehler, Ablaufwarnung')

// 12. Vollständiger Import einer JSON-Sicherung und Übertragung auf ein zweites Gerät.
async function checkImport(json,label){
 const g=fakeGitHub()
 const src=await device(g,withToken())
 const expected=src(`validate(${json})`)
 await src(`restore({text:async()=>${JSON.stringify(json)}})`)
 await wait(src);await src('syncCloud()')
 assert.deepEqual(JSON.parse(src('JSON.stringify(db)')),JSON.parse(JSON.stringify(expected)),label+': Import auf dem Gerät')
 const other=await device(g,withToken())
 const strip=d=>{const c={...d};for(const k of ['voice','deVoice','theme','big'])delete c[k];return c}
 assert.deepEqual(strip(JSON.parse(other('JSON.stringify(db)'))),strip(JSON.parse(JSON.stringify(expected))),label+': zweites Gerät')
 const d=expected
 return `${d.own.length} eigene Karten, ${d.marks.length} Markierungen, ${Object.keys(d.days).length} Lerntage, ${Object.keys(d.history).length} Lernverläufe, ${(d.favs||[]).length} Favoriten`
}
// Fiktive Sicherung, erzeugt durch echtes Üben in der App.
const gen=await device(fakeGitHub(),{})
gen("db.goal=15;db.rate=.65;start('speak',0);for(let i=0;i<10;i++){reveal();rate(i%3)};leaveRound()")
gen("db.own.push({id:'u1',en:'Your gate has changed.',de:'Ihr Flugsteig hat sich geändert.',q:'',t:11});db.marks.push('u1',cards[3].id);db.favs=[cards[5].id];save()")
const sample=gen('JSON.stringify({gate:1,db})')
assert(Object.keys(JSON.parse(sample).db.history).length>=5)
console.log('PASS: Import Beispielsicherung ·',await checkImport(sample,'Beispiel'))
if(process.env.GATE_EXPORT)console.log('PASS: Import echte Sicherung ·',await checkImport(fs.readFileSync(process.env.GATE_EXPORT,'utf8'),'Export'))
