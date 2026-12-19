paths.push('M4 20V8h16v12zM9 8V4h6v4M8 11v6m8-6v6','M12 16a4 4 0 0 0 4-4V6a4 4 0 1 0-8 0v6a4 4 0 0 0 4 4zm-8-4a8 8 0 0 0 16 0M12 20v2','M20 5H4v14h16zM8 9h8M8 13h5','M4 12h16M12 4v16','M4 4h16v15l-8-5-8 5z','M3 11l7-1 6-7 2 1-3 7 6 4-1 2-7-2-4 5-2-1 1-5z','M12 20S2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 6-10 12-10 12z')
paths.push('M9 6l6 6-6 6','M5 9h14M5 15h14M10 4 8 20M16 4l-2 16','M5 12l5 5 9-10')
// 20 Uhr, 21 Buchstaben, 22 Schließen, 23 Mehr
paths.push('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2','M3 19 7 6l4 13M4.5 14.5h5M14 19V7h3.5a3 3 0 0 1 0 6H14m0 0h4a3 3 0 0 1 0 6h-4','M6 6l12 12M18 6 6 18','M5 12h.01M12 12h.01M19 12h.01')
const iconBtn=(i,label,fn,cls='')=>`<button aria-label="${label}" title="${label}" onclick="${fn}" class="symbol ${cls}">${ic(i)}</button>`
const topics8=['Check-in','Boarding','Umbuchung','Gepäcksuche','Kundenservice','Lounge','Assistenz','Orientierung']
function appearance(){
 let el=document.documentElement
 if(el){el.dataset.theme=db.theme==='dark'?'dark':'light';el.style.fontSize=db.big?'115%':'100%'}
}
function prefs(){
 return `<section class="prefs plain"><h2 class="small">Farben</h2>${choice('Farben',[['light','Hell'],['dark','Dunkel']],db.theme||'light',"db.theme=#;appearance();save();settings('look')")}<h2 class="small">Schriftgröße</h2>${choice('Schriftgröße',[[0,'Standard'],[1,'Groß']],+!!db.big,"db.big=!!#;appearance();save();settings('look')")}</section>`
}
const focusPage=()=>{document.body?.classList.add('focus');scrollTo(0,0)}
function flightGoal(){
 let m=minutes(),s=streak()
 return `<div class="daily2"><div><div class="line"><strong>${m} / ${db.goal} Min.</strong>${btn(m>=db.goal?'Ziel erreicht':'Tagesziel','settings()')}</div><progress max="${db.goal}" value="${Math.min(m,db.goal)}"></progress></div><b>${ic(15)} ${s?s+(s===1?' Tag':' Tage')+'<small>in Folge</small>':'Heute<small>durchstarten</small>'}</b></div>`
}
const routes=[
 [11,'Sprechen','Aufnehmen, nachsprechen und Sätze verändern','studioMenu()'],
 [7,'Hören','Hörverständnis, Audiomodus und Flugdaten',"branch('hear')"],
 [6,'Durchsagen','Kurzansagen, München und wechselnde Flüge','announcements()'],
 [3,'Gespräche','Rollenspiele, spontan antworten und Rückfragen',"branch('talk')"],
 [10,'Meine Schicht','5, 10 oder 15 Minuten am Flughafen','shiftMenu()'],
 [2,'Vokabeln','Wörter lernen und wiederholen',"branch('words')"],
 [12,'Arbeitsplätze','Alle acht Bereiche im Bodenservice','workplaces()']
]
// Seit Version 24: ruhige Listenzeilen, eine Farbe je Bereich (teal, blue, amber, navy).
const item=(color,icon,title,sub,fn)=>`<button class="item ${color}" onclick="${fn}"><i>${ic(icon)}</i><span>${title}${sub?'<small>'+sub+'</small>':''}</span>${ic(17)}</button>`
const playItem=(color,icon,title,sub,fn)=>`<button class="item ${color} play" onclick="${fn}"><i>${ic(icon)}</i><span>${title}${sub?'<small>'+sub+'</small>':''}</span><b class="go">${ic(8)}</b></button>`
const pairRow=(title,id)=>`<div class="item pair"><span>${esc(title)}</span><button class="mini" aria-label="Hören" onclick="single('${id}','pa')">${ic(7)}</button><button class="mini" aria-label="Ansagen" onclick="single('${id}','make')">${ic(6)}</button></div>`
const listGroup=(title,color,rows)=>`<h2 class="groupHead ${color}">${title}</h2><div class="list">${rows.map(r=>item(color,...r)).join('')}</div>`
const choice=(label,items,value,fn,cls='choice')=>`<div class="${cls}"${label?` role="group" aria-label="${label}"`:''}>${items.map(([k,t])=>`<button type="button" aria-pressed="${k===value}" onclick="${fn.replace('#',typeof k==='string'?"'"+k+"'":k)}">${t}</button>`).join('')}</div>`
const areaList=()=>topicList().filter(([i])=>i!==10)
const workplaceArea=()=>topic>=0&&topic<8
function areaBar(redraw){
 if(!areaList().some(([i])=>i===topic))topic=-1
 return `<div class="chips" role="group" aria-label="Bereich">${areaList().map(([i,t])=>`<button type="button" aria-pressed="${i===topic}" onclick="topic=studioTopic=${i};if(${i}>=0&&${i}<8)scene=storyArea=${i};${redraw}">${i===-1?'Alle Bereiche':esc(t)}</button>`).join('')}</div>`
}
// Version 26: Startseite als Tagesplan mit drei Schritten und einem Hauptknopf.
const todayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return +d}
function callOfDay(){
 const calls=cards.filter(c=>c.t===10&&!c.muc&&!emergency(c))
 return calls[Math.floor(Date.parse(day())/86400000)%calls.length]
}
function dayPlan(){
 const due=reviews('due').filter(x=>!emergency(x.c))
 const fresh=rankedStudy(pool('speak',-1).filter(x=>isWord(x.c)&&!hasWordStudy(x.c))).slice(0,10)
 const newToday=db.days[day()]?.newWords||0
 const call=callOfDay(),callDone=['pa','make'].some(m=>(db.history[call.id+':'+m]?.fs?.at||0)>=todayStart())
 return [
  {title:'Wiederholungen',done:!due.length,sub:due.length?due.length+' fällig · ca. '+Math.max(1,Math.round(due.length*.4))+' Min.':'Alles erledigt',go:"runReview('due')"},
  {title:'Neue Wörter',done:!fresh.length,sub:fresh.length?fresh.length+(fresh.length===1?' Wort':' Wörter')+' · ca. '+Math.max(1,Math.round(fresh.length*.6))+' Min.':newToday?newToday+' neue Wörter gelernt':'Keine neuen Wörter offen',go:'startFreshWords()'},
  {title:'Hören und sprechen',done:callDone,sub:callDone?'Durchsage des Tages geschafft':'Durchsage des Tages · ca. 2 Min.',go:'startCallOfDay()'}
 ]
}
function startFreshWords(){
 const items=rankedStudy(pool('speak',-1).filter(x=>isWord(x.c)&&!hasWordStudy(x.c))).slice(0,10)
 if(!items.length)return toast('Heute sind keine neuen Wörter mehr offen.')
 begin(items,'speak')
}
function startCallOfDay(){const c=callOfDay();begin([{c,m:'pa'},{c,m:'make'}],'mix')}
function ringSvg(value,max){
 const r=42,len=2*Math.PI*r,part=Math.min(1,max?value/max:0)
 return `<svg class="dayRing" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}"/><circle class="fill" cx="50" cy="50" r="${r}" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${(len*(1-part)).toFixed(1)}"/></svg>`
}
// Version 30: Willkommensbotschaft von Jojo bei jedem App-Start (Begrüßung, ein bis zwei Motivationssätze, Unterschrift).
// Sie bleibt auf der Startseite, bis Na sie schließt oder eine andere Seite öffnet. Nach über einer Stunde im Hintergrund gibt es eine neue.
const welcomeNames=['Xiao houzi','Honey','Schatz','Na','👋🏻🐒','😘']
const welcomeHellos=[
 n=>{const h=new Date().getHours();return (h<11?'Good morning':h<18?'Good afternoon':'Good evening')+', '+n+'! Ready for take-off? ✈️'},
 n=>'Hallo '+n+', schön, dass du da bist. Der Kaffee ist virtuell, aber die Liebe echt.',
 n=>'Welcome back, '+n+'! Your gate is open.',
 n=>n+'! Da bist du ja. Die Vokabeln haben schon nach dir gefragt.',
 n=>'Hello '+n+', cabin crew is ready, captain is you.',
 n=>'Ni hao, '+n+'! Heute wird Englisch geübt, Widerstand ist zwecklos. 😄',
 n=>'Attention please: passenger '+n+', please proceed to your English lesson.',
 n=>'Hey '+n+', ich hab dich vermisst. Die App auch.',
 n=>n+', du schon wieder? Wie schön!',
 n=>'Hi '+n+'! Fasten your seatbelt, here comes some English.'
]
const welcomeCheers=[
 'Du bist ja schon wieder fleißig! Ich bin stolz auf dich.',
 'Your English is better every day. Really!',
 'Jeder Tag ein bisschen mehr. Bald verstehen die Passagiere <em>dich</em> nicht mehr, weil du so schnell redest.',
 'Houzi, big progress! 🐒',
 'Ein paar Minuten heute, ein großer Schritt fürs Gate.',
 'Remember: mistakes are just practice in disguise.',
 'Die Durchsagen am Flughafen haben keine Chance gegen dich.',
 'You are smarter than you think and braver than you feel.',
 'Selbst der Pilot sagt: Diese Frau lernt schneller als ich fliege.',
 'Heute reicht schon eine kleine Runde. Ich glaube an dich.'
]
const welcomeSigns=['Da bai zhu 🐷','Dein Jojo 🐷','Love, Jojo, dein Da bai zhu 🐷']
const welcomePick=a=>a[Math.floor(Math.random()*a.length)]
let welcome=null,welcomeAway=0
// Sätze mit Bezug auf Serie und Fortschritt, nur wenn sie zum Lernstand passen.
function welcomeProgress(name){
 const s=streak(),today=day(),yesterday=new Date();yesterday.setDate(yesterday.getDate()-1)
 const practiced=new Set(Object.keys(db.history||{}).map(k=>k.split(':')[0])).size
 const last=Object.keys(db.days||{}).filter(k=>k<today).sort().at(-1)
 const gap=last?Math.round((new Date(today+'T12:00')-new Date(last+'T12:00'))/864e5):0
 const out=[]
 if(s>=2)out.push('Schon '+s+' Tage am Stück! Das schafft nicht mal Da bai zhu. 🐷','Day '+s+' of your streak. Unstoppable, '+name+'!')
 if(practiced>=10)out.push(practiced+' Wörter und Sätze geübt. Mein Kopf ist beeindruckt, mein Herz sowieso.')
 if(db.days?.[day(yesterday)])out.push('Gestern warst du auch schon da. Fleißiger houzi! 🐒')
 if(!db.days?.[today]&&gap>=3)return ['Lange nicht gesehen! Macht nichts, die Wörter haben auf dich gewartet.']
 return out
}
function makeWelcome(){
 const name=welcomePick(welcomeNames),extra=welcomeProgress(name),lines=[]
 if(extra.length===1&&/^Lange/.test(extra[0]))lines.push(extra[0])
 else{
  if(extra.length&&Math.random()<.6)lines.push(welcomePick(extra))
  if(!lines.length||Math.random()<.5)lines.push(welcomePick(welcomeCheers))
 }
 return {hello:welcomePick(welcomeHellos)(name),lines,sign:welcomePick(welcomeSigns),closed:false}
}
function welcomeCard(){
 if(welcome&&view!=='home'&&view!=='boot')welcome.closed=true
 welcome??=makeWelcome()
 if(welcome.closed)return ''
 return `<section class="welcome" id="welcome"><button type="button" class="welcomeClose" aria-label="Botschaft schließen" onclick="closeWelcome()">×</button>
 <p class="welcomeHello">${esc(welcome.hello)}</p>${welcome.lines.map(l=>'<p>'+l+'</p>').join('')}<p class="welcomeSign">${esc(welcome.sign)}</p></section>`
}
function closeWelcome(){if(welcome)welcome.closed=true;$('#welcome')?.remove?.()}
document.addEventListener?.('visibilitychange',()=>{
 if(document.hidden){welcomeAway=Date.now();return}
 if(welcomeAway&&Date.now()-welcomeAway>36e5&&view==='home'){welcome=null;home()}
 welcomeAway=0
})
function greeting(){
 const h=new Date().getHours()
 return (h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend')+', Na'
}
function home(){
 const m=minutes(),s=streak(),goalLeft=Math.max(0,db.goal-m),steps=dayPlan(),next=steps.findIndex(x=>!x.done)
 const mood=m>=db.goal?'Tagesziel erreicht':m===0?'Bereit für heute?':goalLeft<=2?'Fast geschafft':'Gut unterwegs'
 const open=validResume(pending)
 let main
 if(open){const p=pending;main=btn(ic(8)+'<span>Runde fortsetzen<small>'+esc(roundTitle(p))+' · '+((p.type==='cards'?p.index:p.i)+1)+' von '+p.items.length+'</small></span>','resumeLast()','yellow wide mainAction')}
 else if(next>=0)main=btn(ic(8)+'Weiter mit Schritt '+(next+1),steps[next].go,'yellow wide mainAction')
 else main=btn(ic(8)+'Weiter üben · Tagestraining',"start('mix')",'yellow wide mainAction')
 const others=shelf.filter(validResume)
 page(0,[home],`<div class="today">
 <div class="hello"><small>${new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}</small><h1>${greeting()}</h1></div>
 ${welcomeCard()}
 <section class="goalCard"><div class="ringBox">${ringSvg(m,db.goal)}<span><b>${m}</b><small>/ ${db.goal} Min.</small></span></div>
 <div class="goalText"><b>${mood}</b><small>${m>=db.goal?'Alles Weitere ist ein Bonus.':'Noch '+goalLeft+(goalLeft===1?' Minute':' Minuten')+' bis zum Tagesziel'}</small>${s?`<small class="streak">${ic(15)} ${s} ${s===1?'Tag':'Tage'} in Folge</small>`:''}</div></section>
 <h2 class="planHead">Dein Plan für heute</h2>
 <div class="plan" role="list">${steps.map((x,i)=>`<button role="listitem" class="step ${x.done?'done':i===next?'now':''}" onclick="${x.go}"><i>${x.done?ic(19):i+1}</i><span>${x.title}<small>${x.sub}</small></span></button>`).join('')}</div>
 ${main}
 ${open?`<div class="roundLinks">${btn('Von vorn','restartLast()','textLink')}${btn('Runde beenden','dropRound()','textLink')}</div>`:''}
 ${others.length?'<details class="moreRounds"><summary>Weitere Runden fortsetzen · '+others.length+'</summary>'+others.map(p=>btn(roundTitle(p)+' · '+((p.index??p.i)+1)+' / '+p.items.length,'selectRound('+shelf.indexOf(p)+')','wide reviewItem')).join('')+'</details>':''}
 ${stackView()}
 <button class="shiftBanner" onclick="shiftMenu()"><i>${ic(10)}</i><span>Meine Schicht<small>Bereit für einen Probedienst?</small></span>${ic(17)}</button>
 <button class="cloudLink" id="cloudStatus" onclick="settings()" ${cloudCalm()?'hidden':''}><span>${esc(cloudText)}</span></button></div>`)
}
// Version 29: „Dein Stapel“ zeigt die Wiederholungen von heute, der nächsten sechs Tage und „Später“.
// Dunkel: gefestigte Aufgaben, hell: erste Wiederholungen frisch gelernter Aufgaben (Stufe 0 oder 1).
function stackCounts(){
 const start=todayStart(),cols=Array.from({length:8},()=>({firm:0,fresh:0}))
 let dueNow=0
 const now=Date.now()
 for(const [key,h] of Object.entries(db.history)){
  const [id,m]=key.split(':'),c=get(id)
  if(!c||emergency(c)||!['pa','make','listen','speak','role','audio','echo','read'].includes(m))continue
  const t=dueOf(h)
  if(!Number.isFinite(t))continue
  if(t<=now)dueNow++
  const i=Math.min(7,Math.max(0,Math.floor((new Date(t).setHours(0,0,0,0)-start)/86400000+.5)))
  cols[i][h.level>1?'firm':'fresh']++
 }
 return {cols,dueNow}
}
function stackView(){
 const {cols,dueNow}=stackCounts(),max=Math.max(1,...cols.map(x=>x.firm+x.fresh))
 const label=i=>{if(i===0)return 'Heute';if(i===7)return 'Später';const d=new Date();d.setDate(d.getDate()+i);return d.toLocaleDateString('de-DE',{weekday:'short'}).replace('.','')}
 const bar=(x,i)=>{
  const n=x.firm+x.fresh,h=v=>n?Math.max(v?4:0,Math.round(v/max*64)):0
  return `<div class="${i===7?'later':''}" aria-label="${label(i)}: ${n}"><b>${n||''}</b><span class="bars"><i class="fresh" style="height:${h(x.fresh)}px"></i><i class="firm" style="height:${h(x.firm)}px"></i></span><small>${label(i)}</small></div>`
 }
 return `<section class="stack29"><div class="line"><h2>Dein Stapel</h2><small>${dueNow?'Heute noch '+dueNow+' fällig':'Heute nichts mehr fällig'}</small></div>
 <div class="stackBars" role="img" aria-label="Wiederholungen der nächsten Tage">${cols.map(bar).join('')}</div>
 <p class="stackKey"><span><i class="firm"></i>Wiederholung</span><span><i class="fresh"></i>Frisch gelernt</span></p>
 ${dueNow?btn('Nächste '+Math.min(10,dueNow)+' wiederholen',"runReview('due')",'textLink'):''}</section>`
}
// Der Abgleich-Hinweis erscheint auf der Startseite nur, wenn etwas zu tun ist.
function cloudCalm(){return enabled&&/^(Synchronisiert|Lokal gespeichert|Änderungen ausstehend|Verbinde|Prüfe|GitHub-Stand übernommen)/.test(cloudText)}
function practice(){
 const area=workplaceArea(),weak=reviews('weak').length
 page(1,[practice],heading('Üben')+areaBar('practice()')+(area?`<div class="areaInfo">${progressOf(topic)}</div>`:'')+
 listGroup('Hören','teal',[
  [7,'Sätze verstehen','Hören und Bedeutung nennen, auch freihändig','understandMenu()'],
  [6,'Durchsagen',area?'Passende Ansagen für diesen Bereich':'Kurzansagen, München und mehr',area?'deskCalls(topic)':'announcements()'],
  [18,'Zahlen und Flugdaten','Flugnummern, Uhrzeiten, Buchstaben, wechselnde Flüge','drillMenu()']])+
 listGroup('Sprechen','blue',[
  [11,'Nachsprechen','Einmal, mit Aufnahme oder Shadowing','echoMenu()'],
  [12,'Sätze verändern','5 Varianten je Satz',area?"openSet('variation',topic)":"sets('variation')"]])+
 listGroup('Gespräche','amber',[
  [3,'Fluggast-Gespräche','Kurz antworten, Rollenspiel oder mit Rückfragen','talkMenu()'],
  [1,'Spontan antworten','5 Fragen mit optionalem Zeitlimit','quickReply()'],
  [14,'Nachfragen und absichern','Missverständnisse klären','clarityMenu()'],
  [9,'Frei sprechen mit ChatGPT','Auftrag kopieren und im Sprachmodus üben','tutor()']])+
 listGroup('Am Flughafen','navy',[
  [10,'Meine Schicht','5, 10 oder 15 Minuten am Flughafen','shiftMenu()'],
  [4,'Schwieriges festigen',weak?weak+' Karten mit „Nochmal“ oder „Schwer“':'Im Moment nichts offen',"reviewMenu()"]]))
}
let listenMode='listen',echoMode='echo',talkMode='role'
const areaName=()=>topic===-1?'Alle Bereiche':topicList().find(([i])=>i===topic)?.[1]||'Alle Bereiche'
function understandMenu(){
 page(1,[understandMenu],heading('Sätze verstehen')+areaBar('understandMenu()')+
 choice('Ablauf',[['listen','Selbst steuern'],['audio','Freihändig']],listenMode,"listenMode=#;understandMenu()")+
 `<p class="lead">${listenMode==='audio'?'Audiomodus: Englisch, Denkpause, Deutsch. Läuft von allein weiter, gut unterwegs mit Kopfhörern.':'Du hörst einen Satz und sagst laut, was er bedeutet. Danach deckst du die Lösung auf und bewertest dich.'}</p>`+
 btn(ic(8)+'Runde starten',"start(listenMode,topic)",'yellow wide dock'))
}
function echoMenu(){
 const info={echo:'Einmal hören, laut nachsprechen und selbst bewerten.',record:'Vorbild hören, eigene Stimme aufnehmen und vergleichen. Das Mikrofon startet erst bei „Aufnehmen“.',shadow:'Fünf Phasen: zuhören, zweimal nachsprechen, mitsprechen und zuletzt ohne Text.'}
 page(1,[echoMenu],heading('Nachsprechen')+areaBar('echoMenu()')+
 choice('Stufe',[['echo','Einmal'],['record','Mit Aufnahme'],['shadow','Shadowing']],echoMode,"echoMode=#;echoMenu()")+
 `<p class="lead">${info[echoMode]}</p>`+
 btn(ic(8)+'Runde starten',echoMode==='echo'?"start('echo',topic)":"studioTopic=topic;studioStart(echoMode)",'yellow wide dock'))
}
function talkMenu(){
 const area=workplaceArea()
 if(area)storyArea=topic
 let body
 if(talkMode==='role')body='<p class="lead">Der Fluggast sagt einen Satz, du antwortest laut. Zehn kurze Situationen aus dem gewählten Bereich.</p>'+btn(ic(8)+'Runde starten',"start('role',topic)",'yellow wide dock')
 else if(talkMode==='dialog')body='<p class="lead">Ein Gespräch in vier Schritten. Hör zu und antworte dem Fluggast laut auf Englisch.</p>'+(area?btn(ic(8)+'Rollenspiel starten',"openSet('dialog',topic)",'yellow wide dock'):'<div class="list">'+dialogues.map(([name],i)=>item('amber',3,esc(name.split(' · ')[1]),topics8[i],"openSet('dialog',"+i+")")).join('')+'</div>')
 else body=(area?'<p class="areaInfo">Situation: <b>'+esc(stories[topic][0])+'</b></p>':'')+'<p class="lead">Antworte laut und tippe danach an, was du gesagt hast. Deine Wahl bestimmt die Rückfragen. Die App hört nicht mit.</p>'+
  (area?'':'<h2 class="small">Situation</h2>'+choice('Situation',stories.map(([title],i)=>[i,title]),storyArea,'storyArea=#;talkMenu()','chips'))+
  '<h2 class="small">Fluggast</h2>'+choice('Fluggast',passengerTypes.map(([name],i)=>[i,name]),passenger,'passenger=#;talkMenu()','chips')+
  '<div class="list">'+item('navy',3,'Frei mit ChatGPT weitersprechen','Gesprächsauftrag für den Sprachmodus','voiceBrief(storyArea,passenger)')+'</div>'+
  btn(ic(3)+'Gespräch starten','startStory(storyArea,passenger)','yellow wide dock')
 page(1,[talkMenu],heading('Fluggast-Gespräche')+areaBar('talkMenu()')+
 choice('Ablauf',[['role','Kurz antworten'],['dialog','Rollenspiel'],['story','Mit Rückfragen']],talkMode,"talkMode=#;talkMenu()")+body)
}
const heading=label=>'<h1>'+label+'</h1>'
const topicPicker=()=>pick('Thema für Kartenübungen','topic',topicList().filter(([i])=>i!==10),topic,'topic=+this.value')
function branch(k){
 if(k==='words')return wordMenu()
 const talk=k==='talk'
 const items=talk?[
 [3,'Spontan antworten','5 Fragen mit optionalem Zeitlimit','quickReply()'],
 [10,'Rollenspiele','Vier Schritte pro Gespräch',"sets('dialog')"],
 [3,'Gespräche mit Rückfragen','Du bestimmst den Verlauf','storyMenu()'],
 [7,'Nachfragen und absichern','Missverständnisse klären','clarityMenu()'],
 [1,'ChatGPT-Tutor','Ein freies Gespräch vorbereiten','tutor()']
 ]:[[7,'Flugdaten üben','Flugnummern, Uhrzeiten und Buchstaben','drillMenu()']]
 const modes=talk?['role']:['listen','audio']
 page(1,[branch,k],heading(talk?'Gespräche':'Hören')+'<div class="catalog">'+items.map(r=>tile(...r)).join('')+'</div>'+
 topicPicker()+'<div class="catalog">'+modes.map(m=>tile(talk?3:7,titles[m],{role:'Dem Fluggast antworten',listen:'Hören und Bedeutung nennen',audio:'Englisch, Pause, Deutsch'}[m],"start('"+m+"',topic)")).join('')+'</div>')
}
function studioMenu(){
 studioTopic=topic
 showStudioMenu()
}
function showStudioMenu(){
 page(1,[showStudioMenu],heading('Sprechtraining')+topicPicker()+`<div class="quick">${tile(11,'Aufnehmen','Stimme vergleichen',"setup('record')")}${tile(1,'Shadowing','Fünf Phasen',"setup('shadow')")}${tile(12,'Sätze verändern','5 Varianten je Satz',"sets('variation')")}</div>
 ${tile(7,'Kurz nachsprechen','Einmal hören und selbst bewerten',"start('echo',topic)")}
 <details><summary>So funktioniert das Sprechtraining</summary><p>Beim Vergleich hörst du Vorbild, eigene Aufnahme und nochmals das Vorbild. Beim Shadowing sprichst du in fünf Phasen zunehmend selbstständig.</p>Deine Sprechzeit zählt ab der ersten abgeschlossenen Aufgabe. Die Wiederholungstermine bleiben unverändert.</details>`)
}
function setup(kind,selected=topic){
 studioTopic=selected
 page(1,[setup,kind],heading(kind==='shadow'?'Shadowing':'Aufnehmen')+pick('Thema','st',topicList().map(([i,t])=>[i,i===-1?'Alle Themen außer Durchsagen':t]),studioTopic,'studioTopic=+this.value')+`<p>${kind==='shadow'?'Hör zu, sprich zweimal nach, sprich mit und versuche es zuletzt ohne Text.':'Höre das Vorbild und nimm deine Stimme auf. Das Mikrofon wird erst bei „Aufnehmen“ aktiviert.'}</p>${btn('Runde starten',"studioStart('"+kind+"')",'yellow wide')}`)
}
function sets(k){
 page(1,[sets,k],heading(k==='dialog'?'Rollenspiele':'Sätze verändern')+(k==='dialog'?tile(3,'Gespräche mit Rückfragen','Du bestimmst den Verlauf','storyMenu()'):'')+`<p>${k==='dialog'?'Du arbeitest am Flughafen. Hör zu und antworte dem Fluggast laut auf Englisch.':'Formuliere fünf Varianten eines Satzes und vergleiche deine Antworten mit dem Beispiel.'}</p><div class="groups">${(k==='dialog'?dialogues:variations).map(([name],i)=>tile(k==='dialog'?3:1,name.split(' · ')[1],topics8[i],"openSet('"+k+"',"+i+")")).join('')}</div>`)
}
const cardStates=c=>Object.entries(db.history).filter(([k])=>k.startsWith(c.id+':')).map(([,h])=>h.level)
function progressOf(t){
 let list=all().filter(c=>c.t===t),seen=list.filter(c=>cardStates(c).length).length
 return `<progress value="${seen}" max="${list.length||1}"></progress>${seen} von ${list.length} bewertet`
}
function workplaces(){page(1,[workplaces],heading('Arbeitsplätze')+'<div class="grid">'+topics8.map((t,i)=>tile([10,15,12,10,3,7,16,15][i],t,progressOf(i),'desk('+i+')')).join('')+'</div>')}
const paGroups=[[1,9],[0,1,2,3,4,8,9,10,11,14],[5,6,7],[12],[5,6,7,14],[15],[2],[0,12,13]]
function desk(i){
 topic=studioTopic=i
 page(1,[desk,i],heading(topics8[i])+`<p>${progressOf(i)}</p><div class="groups">
 ${tile(3,'Rollenspiel',dialogues[i][0].split(' · ')[1],"openSet('dialog',"+i+")")}
 ${tile(1,'Sätze verändern',variations[i][1],"openSet('variation',"+i+")")}
 ${tile(6,'Durchsagen','Passende Ansagen für diesen Bereich','deskCalls('+i+')')}
 ${tile(3,'Tutor','Situation mit ChatGPT üben','scene='+i+';tutor()')}</div>
 <h2>Karten üben</h2><div class="quick">${['role','listen','audio','echo','speak','read'].map(m=>tile(8,titles[m],'',"start('"+m+"',"+i+")")).join('')}${['record','shadow'].map(k=>tile(11,k==='record'?'Aufnehmen':'Shadowing','',"studioStart('"+k+"')")).join('')}</div>`)
}
function deskCalls(i){page(1,[deskCalls,i],heading('Durchsagen')+paGroups[i].map(j=>`<section><h2>${get('pa'+j).title}</h2><div class="row">${btn('Hören',"single('pa"+j+"','pa')")}${btn('Ansagen',"single('pa"+j+"','make')")}</div></section>`).join(''))}
let pending=null,shelf=[]
const resumeKey='gate-resume-2'+(enabled?'-'+account:'')
function checkpoint(p){
 pending=p
 saveShelf()
 try{if(p)localStorage.setItem(resumeKey,JSON.stringify(p));else localStorage.removeItem(resumeKey)}catch{}
}
function rememberCards(){
 checkpoint({type:'cards',mode,shift,replySeconds,index,round,good,again,coach,part,items:queue.map(({c,m,parts,planned})=>parts?[c.id,m,1]:planned?[c.id,m,2]:[c.id,m])})
}
function rememberSpeech(){
 let s=studio
 checkpoint({type:'speech',kind:s.kind,story:s.story,group:(s.kind==='dialog'?allDialogs:variations).indexOf(s.ids[0].group),items:s.ids.map(c=>c.id),i:s.i,done:s.done,completed:s.completed,elapsed:s.elapsed,billed:s.billed})
}
function validResume(p){
 if(!p||!Array.isArray(p.items)||!p.items.length||p.items.length>40)return false
 let int=n=>Number.isSafeInteger(n)&&n>=0
 if(p.type==='cards')return [p.index,p.round,p.good].every(int)&&p.index<p.items.length&&Array.isArray(p.again)&&Object.hasOwn(titles,p.mode)&&p.items.every(row=>Array.isArray(row)&&get(row[0])&&Object.hasOwn(titles,row[1]))&&validShift(p)
 return p.type==='speech'&&[p.i,p.done,p.elapsed,p.billed].every(int)&&p.i<p.items.length&&(p.story?validStory(p):['dialog','variation'].includes(p.kind)?int(p.group)&&p.items.length===(p.kind==='dialog'?allDialogs:variations)[p.group]?.at(-1).length:['record','shadow'].includes(p.kind)&&p.items.every(id=>get(id)))
}

function savedSeconds(p){
 return p.mode==='role'&&replyChoices.some(([n])=>n===p.replySeconds)?p.replySeconds:null
}
function roundTitle(p){
 if(p.story)return 'Gespräch · '+stories[p.story.area][0]
 if(p.shift)return 'Meine Schicht · '+shiftLevels[p.shift.level]
 if(p.type==='speech'&&p.kind==='dialog'&&p.group>=8)return allDialogs[p.group][0]
 if(p.type==='speech')return studioNames[p.kind]
 if(savedSeconds(p)!==null)return 'Spontan antworten'
 return get(p.items[p.index][0])?.variable?'Wechselnde Flugdaten':titles[p.mode]
}
function activeButton(){
 if(!validResume(pending))return ''
 let p=pending,card=p.type==='cards'
 return '<div class="resume">'+tile(8,'Übung fortsetzen',roundTitle(p)+' · '+((card?p.index:p.i)+1)+' von '+p.items.length,'resumeLast()')+ '<details class="moreRound"><summary>Rundenoptionen</summary><div class="againRow">'+btn('Von vorn','restartLast()')+btn('Beenden','dropRound()')+'</div></details></div>'
}
function restartLast(){
 let p=pending
 if(!validResume(p))return home()
 if(p.type==='speech'){
  checkpoint(null)
  if(p.story)return startStory(p.story.area,p.story.person)
  if(['dialog','variation'].includes(p.kind))return openSet(p.kind,p.group)
  return studioStart(p.kind,p.items.map(get))
 }
 checkpoint(null)
 const initial=p.items.slice(0,Math.max(1,p.items.length-p.again.length))
 begin(initial.map(([id,m,parts])=>({c:get(id),m,planned:parts===2&&isWord(get(id)),parts:parts===1&&m==='make'&&!!get(id).muc})),p.mode,savedSeconds(p),p.shift?{...p.shift,ratings:[]}:null)
}
function dropRound(){if(confirm('Runde beenden? Bisherige Ergebnisse bleiben erhalten.')){checkpoint(null);home()}}
function resumeLast(){
 let p=pending
 if(!validResume(p))return home()
 if(p.type==='cards'){
 queue=p.items.map(([id,m,parts])=>({c:get(id),m,planned:parts===2&&isWord(get(id)),parts:parts===1&&m==='make'&&!!get(id).muc}));index=p.index;shift=p.shift||null;mode=p.mode;replySeconds=savedSeconds(p);coach=[0,1,3].includes(p.coach)&&current().c.muc&&current().m==='make'?p.coach:2;part=coach===0&&Number.isInteger(p.part)&&p.part>=0&&p.part<sentenceParts(current().c,'en').length?p.part:0;again=p.again;round=p.round;good=p.good;auto=mode==='audio';ask()
 }else{
 if(p.story)return startStory(p.story.area,p.story.person,p)
 let k=p.kind,group=(k==='dialog'?allDialogs:variations)[p.group]
 let ids=group?group.at(-1).map(row=>({row,group,en:k==='dialog'?row[0]:group[1]})):p.items.map(get)
 studioStart(k,ids,p)
 }
}
function pauseRound(){
 if(studio){endTime();rememberSpeech()}else rememberCards()
 shift=null;replySeconds=null
 auto=false
}
function leaveRound(){pauseRound();home()}
let category='all'
const fav=id=>(db.favs||[]).includes(id)||db.marks.includes(id)
// Ein Stern für Favoriten und Tutor. Ältere Favoriten (db.favs) bleiben gültig und zählen als gemerkt.
function star(id){
 if(fav(id)){db.favs=(db.favs||[]).filter(x=>x!==id);db.marks=db.marks.filter(x=>x!==id)}
 else{db.marks=[...db.marks,id];db.favs=[...(db.favs||[]),id]}
 save();results()
}
function wordCount(){
 const items=wordPlan(wordDirection)
 const due=items.filter(weight).length
 return {due,fresh:items.length-due,total:items.length}
}
function library(){
 const w=wordCount(),area=topic>=0?' · '+esc(areaName()):''
 page(2,[library],`<div class="line"><h1>Wörter</h1>${iconBtn(13,'Hinzufügen',"$('#addRow').hidden=!$('#addRow').hidden",'addButton')}</div>
 <div id="addRow" class="row" hidden>${btn('Neu anlegen','addCard()')}${btn('CSV importieren','csvMenu()')}</div>
 <section class="learnCard"><div><b>Wörter lernen</b><small>${w.due} fällig · ${w.fresh} neu · ${wordDirection==='read'?'Englisch → Deutsch':'Deutsch → Englisch'}${area}</small></div>
 ${w.total?btn('Start','startWords(false)','yellow'):btn('Frei üben','startWords(true)','yellow')}</section>
 <button type="button" class="textLink" onclick="branch('words')">Richtung, Bereich und Tageslimit</button>
 <input type="search" aria-label="Suche" placeholder="Englisch oder Deutsch suchen" value="${esc(searchTerm)}" oninput="searchTerm=this.value;results()">
 ${choice('Auswahl',[['all','Alle'],['new','Neu'],['hard','Schwierig'],['fav','Gemerkt'],...(db.own.length?[['own','Eigene']]:[])],category==='tutor'?'fav':category,"category=#;library()",'chips')}
 ${pick('Thema','filter',topicList(),filter,'filter=+this.value;results()')}<div id="results"></div>`)
 results()
}
function results(){
 let list=all().filter(c=>{
 if(filter>=0&&filter!==c.t||![c.en,c.de,c.q,c.title].join(' ').toLowerCase().includes(searchTerm.toLowerCase()))return false
 let h=cardStates(c)
 return category==='all'||(category==='fav'||category==='tutor')&&fav(c.id)||category==='new'&&!h.length||category==='hard'&&h.includes(0)||category==='own'&&c.t===11
 })
 $('#results').innerHTML=`<small>${list.length} Einträge · Text antippen zum Üben · Stern zum Merken${filter>=0?progressOf(filter):''}</small>`+list.map(c=>`<div class="word">
 <div class="wordline">${iconBtn(7,'Anhören',"say(get('"+c.id+"').en)")}<button class="wordtext" onclick="single('${c.id}','${c.t===10?'pa':c.q?'role':'speak'}')"><strong lang="en">${esc(c.en)}</strong><small>${esc(c.de)}</small>${c.imported?'<small>Import · '+new Date(c.imported).toLocaleDateString('de-DE')+'</small>':''}</button>
 ${iconBtn(9,fav(c.id)?'Nicht mehr merken':'Merken',"star('"+c.id+"')",fav(c.id)?'chosen':'')}</div>
 ${c.t===11?'<div class="row">'+btn('Bearbeiten',"editOwn('"+c.id+"')")+btn('Löschen',"deleteOwn('"+c.id+"')")+'</div>':''}</div>`).join('')
}
function editOwn(id){
 let c=get(id)
 if(c?.t!==11)return
 addCard(id)
 for(let k of ['en','de','q'])$('#'+k).value=c[k]
 $('main h1').textContent='Eintrag bearbeiten'
 $('main form').onsubmit=e=>{
 e.preventDefault()
 let [en,de,q]=['en','de','q'].map(k=>$('#'+k).value.trim())
 if(!en||!de||all().some(x=>x.id!==id&&x.en===en&&x.de===de))return toast('Bitte einen vollständigen, eindeutigen Eintrag verwenden.')
 Object.assign(c,{en,de,q});save();category='all';searchTerm='';library()
 }
}
function deleteOwn(id){
 if(get(id)?.t!==11||!confirm('Eigene Karte und ihre Bewertungen wirklich löschen?'))return
 db.own=db.own.filter(c=>c.id!==id);db.marks=db.marks.filter(x=>x!==id);db.favs=(db.favs||[]).filter(x=>x!==id)
 for(let k of Object.keys(db.history))if(k.startsWith(id+':'))delete db.history[k]
 pruneRounds()
 if(!db.own.length&&filter===11)filter=-1
 if(!db.own.length&&topic===11)topic=-1
 save();library()
}
function learningSummary(){
 const now=Date.now(),tomorrow=new Date(now)
 tomorrow.setHours(24,0,0,0)
 const later=new Date(tomorrow);later.setDate(later.getDate()+1)
 const dates=Object.values(db.history).map(dueOf).filter(Number.isFinite)
 const words=all().filter(isWord)
 const stable=words.filter(c=>{
  const seen=['speak','read'].map(m=>db.history[c.id+':'+m]).filter(Boolean)
  return seen.length&&seen.every(h=>h.level>=2&&h.last!==0)
 }).length
 return {stable,words:words.length,due:dates.filter(t=>t<=now).length,today:dates.filter(t=>t>now&&t<+tomorrow).length,tomorrow:dates.filter(t=>t>=+tomorrow&&t<+later).length,next:dates.reduce((a,t)=>t>now&&t<a?t:a,Infinity)}
}
function learningOutlook(){
 const s=learningSummary()
 return `<h2 class="groupHead">Deine Wiederholungen</h2><div class="nums forecast27">
 ${btn('<b>'+s.due+'</b><small>Jetzt fällig</small>',"reviewMenu('due')",s.due?'dueNow':'')}
 <div><b>${s.today}</b><small>Später heute</small></div><div><b>${s.tomorrow}</b><small>Morgen</small></div></div>
 <p class="hint">${s.next===Infinity?'Weitere Termine entstehen beim Üben.':'Nächster Termin · '+stamp(s.next)}</p>
 <section class="outlook"><div class="line"><h2>Vokabeln gefestigt</h2><b>${s.stable} / ${s.words}</b></div>
 <progress aria-label="Gefestigte Vokabeln" value="${s.stable}" max="${s.words||1}"></progress>
 <small>Mindestens Stufe 2 in jeder bisher geübten Übersetzungsrichtung.</small></section>`
}
function stats(){
 let days=Object.entries(db.days),sum=k=>days.reduce((a,[,d])=>a+(d[k]||0),0),practiceSum=k=>days.reduce((a,[,d])=>a+(d.practice?.[k]||0),0)
 let n=sum('total'),recorded=practiceSum('record'),sp=['record','shadow','dialog','variation'].reduce((a,k)=>a+practiceSum(k),0),p=n+sp,daysCount=days.length
 let secure=all().filter(c=>{let h=cardStates(c);return h.length&&Math.min(...h)>=2}).length
 let counts=[[sp,'Sprechübungen'],[sum('dialogs'),'Ganze Dialoge'],[sum('calls'),'Durchsagen bewertet'],[secure,'Karten gefestigt']]
 let week=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()+i-6);return [d.toLocaleDateString('de-DE',{weekday:'short'}),db.days[day(d)]?.seconds||0]})
 let peak=Math.max(60,...week.map(r=>r[1]))
 let badges=[...shiftBadgeNames.map((name,i)=>[name,'Schichten',shiftTotal(),[1,5,10][i]]),['First Boarding Pass','Erste Übung',p,1],['Funkprofi','Sprechübungen',sp,20],['Ready for Take-off','Aufgaben',p,50],['Voice Professional','Aufnahmen',recorded,50],['Announcement Expert','Durchsagen bewertet',sum('calls'),30],['Frequent Flyer','Lerntage',daysCount,20],['Ground Service Expert','Bereiche mit bewerteten Karten',topics8.filter((_,i)=>cards.some(c=>c.t===i&&cardStates(c).length)).length,8],['Gate-Profi','Durchsagen bewertet',sum('calls'),10],['Vielfliegerin','Tage in Folge',bestRun(),3],['Reiseflughöhe','Selbst gewusst',sum('correct'),50],['Langstrecke','Minuten',Math.floor(sum('seconds')/60),100]]
 const m=minutes(),st=streak(),weekMin=Math.floor(week.reduce((s,r)=>s+r[1],0)/60)
 page(4,[stats],`<h1>Fortschritt</h1>
 <section class="goalCard"><div class="ringBox">${ringSvg(m,db.goal)}<span><b>${m}</b><small>/ ${db.goal} Min.</small></span></div>
 <div class="goalText"><b>${m>=db.goal?'Tagesziel erreicht':m?'Gut unterwegs':'Heute durchstarten'}</b><small>${weekMin} Min. in den letzten 7 Tagen</small>${st?`<small class="streak">${ic(15)} ${st} ${st===1?'Tag':'Tage'} in Folge</small>`:''}</div></section>
 <section class="weekCard"><div class="line"><b>Letzte 7 Tage</b><small>${weekMin} Min.</small></div>
 <div class="week">${week.map(([d,v])=>`<div><small>${v&&v<60?'<1':Math.floor(v/60)}</small><i style="height:${v?Math.max(4,80*v/peak):2}px"></i><small>${d}</small></div>`).join('')}</div></section>
 ${learningOutlook()}<h2 class="groupHead">Mehr</h2><details class="rowDetails"><summary><i>${ic(15)}</i><span>Deine Flugroute<small>${p} Aufgaben · ${['Frankfurt','London','New York','Tokio'][[0,25,75,150].filter(x=>p>=x).length-1]}</small></span></summary><section class="plain"><div class="tag">Deine Flugroute · ${p} Aufgaben</div><div class="route">${['FRA','LHR','JFK','HND'].map((a,i)=>`<span class="${p>=[0,25,75,150][i]?'landed':''}">${a}<small>${[0,25,75,150][i]}</small></span>`).join('')}<b style="left:${Math.min(100,p<25?p/25*33:p<75?33+(p-25)/50*34:67+(p-75)/75*33)}%">${ic(15)}</b></div><small>Frankfurt · London · New York · Tokio</small></section></details>
 <details class="rowDetails"><summary><i>${ic(12)}</i><span>Fortschritt am Arbeitsplatz<small>Acht Bereiche</small></span></summary>${topics8.map((t,i)=>`<p><b>${t}</b>${progressOf(i)}</p>`).join('')}<small>Gefestigt bedeutet mindestens Stufe 2 in jeder bisher geübten Richtung.</small></details>
 <details class="medals rowDetails"><summary><i>${ic(9)}</i><span>Auszeichnungen<small>${badges.filter(([,a,v,b])=>v>=b).length} von ${badges.length} erreicht</small></span></summary><div class="grid">${badges.map(([t,l,v,b])=>`<div class="tile ${v>=b?'earned':''}"><i>${ic(v>=b?9:15)}</i><span>${t}<small>${v>=b?'Erreicht':v+' / '+b} · ${l}</small></span></div>`).join('')}</div>
 </details><details class="rowDetails"><summary><i>${ic(4)}</i><span>Zahlen und Lerntage<small>${daysCount} Lerntage · ${shiftTotal()} Schichten</small></span></summary><p>Abgeschlossene Schichten · ${shiftTotal()}</p><div class="numbers">${counts.map(([v,t])=>`<div><b>${v}</b><small>${t}</small></div>`).join('')}</div><p class="hint">Aus Kartenübungen · ${sum('spoken')} selbst bewertete Sprechversuche mit Sätzen</p><p>${daysCount} Lerntage · ${Math.floor(sum('seconds')/60)} Min.</p><p>${sum('correct')} von ${n-sum('passive')} Bewertungen selbst gewusst · ${sum('passive')} nur gehört</p><p>${Object.values(db.history).filter(h=>dueOf(h)<=Date.now()).length} Wiederholungen fällig</p>${days.sort().reverse().map(([k,d])=>`<p>${k.split('-').reverse().join('.')} · ${Math.floor(d.seconds/60)} Min. · ${d.total+Object.values(d.practice||{}).reduce((a,b)=>a+b,0)} Aufgaben</p>`).join('')}</details>`)
}
function bestRun(){
 let best=0,n=0,prev=0
 for(let d of Object.keys(db.days).sort()){let t=Date.parse(d);n=t-prev===86400000?n+1:1;best=Math.max(best,n);prev=t}return best
}

function saveShelf(){
 try{localStorage.setItem(resumeKey+'-more',JSON.stringify(shelf))}catch{}
}
function pruneRounds(){
 shelf=shelf.filter(validResume)
 checkpoint(validResume(pending)?pending:null)
}
function clearRounds(){shelf=[];checkpoint(null)}
function parkRound(){
 if(validResume(pending)){
  shelf.unshift(pending)
  shelf=shelf.slice(0,4)
  checkpoint(null)
 }
}
function selectRound(i){
 const p=shelf.splice(i,1)[0]
 if(!validResume(p))return home()
 parkRound();checkpoint(p);resumeLast()
}
function resumeButton(){
 const other=shelf.filter(validResume)
 if(!other.length)return activeButton()
 return activeButton()+'<details '+(!pending?'open':'')+'><summary>Weitere Runden fortsetzen · '+other.length+'</summary>'+
 other.map(p=>{
  const label=p.type==='cards'?roundTitle(p)+' · '+esc(get(p.items[p.index][0]).title||get(p.items[p.index][0]).de.slice(0,34)):roundTitle(p)
  return btn(label+' · '+((p.index??p.i)+1)+' / '+p.items.length,'selectRound('+shelf.indexOf(p)+')','wide reviewItem')
 }).join('')+'</details>'
}
startCloud()// Version 27: Seitentitel im schlanken Kopf erscheint beim Scrollen.
window.addEventListener?.('scroll',()=>document.body.classList.toggle('scrolled',(window.scrollY||0)>48),{passive:true})
// Version 27: eine Ergebnis-Vorlage für alle Runden. Erster Knopf ist der Hauptknopf, der Rest steht als Liste darunter.
function resultView(title,sub,nums,body,actions){
 const [main,...rest]=actions
 const m=minutes()
 return `<div class="study result27"><div class="resultHead"><div class="ringBox">${ringSvg(m,db.goal)}<span>${ic(19)}</span></div>
 <h1>${title}</h1><p class="lead">${sub}</p><small class="goalLine">${m} von ${db.goal} Min. heute</small></div>
 ${nums.length?'<div class="nums">'+nums.map(([n,l])=>`<div><b>${n}</b><small>${l}</small></div>`).join('')+'</div>':''}
 ${body||''}
 ${rest.length?'<div class="list">'+rest.map(([l,fn,icon,sub2])=>item('navy',icon??17,l,sub2||'',fn)).join('')+'</div>':''}
 ${btn((main[2]===undefined?ic(8):ic(main[2]))+main[0],main[1],'yellow wide dock')}</div>`
}
function nextPlanAction(){
 const steps=dayPlan(),next=steps.findIndex(x=>!x.done)
 return next>=0?['Weiter mit Schritt '+(next+1)+' · '+steps[next].title,steps[next].go]:['Zur Startseite','home()',0]
}
