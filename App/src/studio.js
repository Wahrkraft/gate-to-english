let studio=null,studioEpoch=0,studioTimer=0,studioSound=null
function disposeClip(){
 let s=studio
 if(!s)return
 if(s.rec?.state==='recording')s.rec.stop()
 s.stream?.getTracks().forEach(t=>t.stop())
 if(s.player){s.player.onended=null;s.player.pause();s.player.removeAttribute('src');s.player=null}
 if(s.url)URL.revokeObjectURL(s.url)
 s.url=null;s.rec=null;s.stream=null
}
function haltStudio(){
 studioEpoch++;clearTimeout(studioTimer);studioSound=null
 if(studio?.player)studio.player.pause()
 stopSpeech()
}
function closeStudio(){
 if(!studio)return
 endTime();haltStudio();disposeClip();studio=null
}
function studioMessage(text){if(studio)el('studioHint').textContent=text}
function playLine(text,rate,then=()=>{}){
 let epoch=studioEpoch
 startHall()
 const next=then
 then=()=>{stopHall();next()}
 playEnglish(text,rate,()=>{if(epoch===studioEpoch)then()},()=>{
  if(!synth||!window.SpeechSynthesisUtterance){stopHall();studioMessage('Sprachausgabe nicht verfügbar. Prüfe die Stimme in den Audioeinstellungen.');return}
  const failed=()=>{if(studio&&epoch===studioEpoch){haltStudio();if(studio.kind==='shadow'){studio.paused=true;el('shadowSwitch').textContent='Fortsetzen'}studioMessage('Wiedergabe unterbrochen. Tippe auf „Anhören“ oder starte die Übung erneut.')}}
  try{
  let u=studioSound=new SpeechSynthesisUtterance(text)
  let v=chosenVoice();u.lang=v?.lang.replace("_","-")||(db.voice.startsWith("region:")?db.voice.slice(7):"en-US");if(v)u.voice=v;u.rate=rate
  u.onerror=failed
  u.onend=()=>{if(epoch!==studioEpoch||studioSound!==u)return;clearTimeout(studioTimer);studioSound=null;then()}
  studioTimer=setTimeout(failed,Math.max(20000,text.length*1200))
  synth.speak(u)
  }catch{failed()}
 })
}
const el=id=>$('#'+id)
function tick(active=true){
 let s=studio;if(!s)return
 let now=Date.now()
 if(s.clock)s.elapsed+=Math.min(120000,Math.max(0,now-s.clock))
 s.clock=active&&!document.hidden?now:0
}
function endTime(){
 let s=studio;if(!s)return
 tick(false)
 let seconds=Math.floor(s.elapsed/1000)-s.billed
 if(seconds>0&&s.done){studioDay().seconds+=seconds;s.billed+=seconds;save()}
}
function studioDay(){return db.days[day()]??={seconds:0,total:0,correct:0,passive:0,calls:0}}
function studioStart(kind,items,resume,story=null){
 let ids=items||studioPick()
 if(!ids.length)return toast('Hier gibt es noch keine ganzen Sätze. Bitte wähle ein anderes Thema.')
 if(!resume)parkRound()
 auto=false
 page(1,null,kind==='record'?recordFrame():`<div class="study"><div class="line">${roundBack}<h2>${kind==="dialog"?"Rollenspiel":studioNames[kind]}</h2><button class="homeExit" onclick="leaveRound()">${ic(0)}<span class="vh">Home</span></button></div><div id="workout"></div></div>`)
 focusPage()
 studio={kind,ids,story,i:resume?.i||0,done:resume?.done||0,elapsed:resume?.elapsed||0,billed:resume?.billed||0};studioRender(resume?.completed)
}
function studioRender(previous=false,silent=false){
 scrollTo(0,0)
 haltStudio();disposeClip();tick()
 let s=studio,c=s.ids[s.i]
 s.completed=previous;rememberSpeech()
 if(s.kind==='record')return recordRender(c)
 el('workout').innerHTML=`<div class="line count"><b>${s.i+1} von ${s.ids.length}</b><small id="completed">${s.done} abgeschlossen</small></div><progress value="${s.i+1}" max="${s.ids.length}"></progress><section class="workout">
 ${s.kind==='record'?recordView(c):s.kind==='shadow'?shadowView(c):s.kind==='variation'?variationView(c):dialogView(c)}
 <p id="studioHint" role="status"></p><div id="studioFoot" class="row"><button ${s.story?.path===null?'hidden disabled':''} onclick="studioNext()">${s.i+1===s.ids.length?'Runde abschließen':s.story?'Nächste Rückfrage':'Weiter'}</button></div></section>`
 if(s.kind==='shadow')shadowPlay()
 if(s.kind==='dialog'&&!silent)dialogPlay()
}
function studioNext(){
 if(!studio||studio.story?.path===null)return
 if(studio.story||claritySets.includes(studio.ids[0].group))completeStudio()
 if(++studio.i<studio.ids.length)return studioRender()
 studioEnd()
}
function studioEnd(){
 checkpoint(null)
 if(!studio)return
 endTime()
 let {kind,done,ids,billed,story}=studio
 const set=claritySets.indexOf(ids[0].group)
 if(set>=0)return page(1,[],resultView(ids[0].group[0],done+' von 5 Situationen abgeschlossen',[],
  '<p class="hint">'+(set?'Wiederhole wichtige Angaben und lass sie dir bestätigen. Nenne bei ähnlichen Zahlen auch die einzelnen Ziffern.':'Frage gezielt nach dem Teil, den du nicht verstanden hast. Bei Namen hilft Buchstabieren.')+'</p>',
  [[claritySets[1-set][0],"openSet('dialog',"+(9-set)+")"],['Noch einmal',"openSet('dialog',"+(8+set)+")",8],['Zur Auswahl','clarityMenu()'],['Zur Startseite','home()',0]]))
 if(story){
  const {area,person}=story
  return page(1,[],resultView('Gespräch beendet',stories[area][0]+' · '+passengerTypes[person][0]+' · '+done+' Antworten',[],
   '<p class="hint">Probiere jetzt einen anderen Gesprächsverlauf oder sprich frei mit ChatGPT.</p>',
   [['Noch einmal','startStory('+area+','+person+')'],['Andere Situation','talkMode=\'story\';talkMenu()',3],['Mit ChatGPT sprechen','voiceBrief('+area+','+person+')',3],['Zur Startseite','home()',0]]))
 }
 page(1,[],resultView(done?'Well done!':studioNames[kind],(done?studioNames[kind]+' · ':'')+done+' von '+ids.length+' abgeschlossen · '+Math.floor(billed/60)+' Min. '+(billed%60)+' Sek.',[],'',
  [nextPlanAction(),['Weitere Übungen','practice()',1],['Fortschritt','stats()',4],['Zur Startseite','home()',0]]))
}
function completeStudio(){
 if(!studio||studio.completed)return
 studio.completed=true;studio.done++;if(studio.kind==="dialog"&&studio.done===studio.ids.length){let d=studioDay();d.dialogs=(d.dialogs||0)+1}
 let x=studioDay();x.practice??={};x.practice[studio.kind]=(x.practice[studio.kind]||0)+1
 el('completed').textContent=studio.done+' abgeschlossen'
 endTime();rememberSpeech();tick();save()
}
function studioListen(rate=db.rate){
 if(studio.rec?.state==='recording')return;if(studio.kind!=='shadow'||!studio.paused)tick()
 haltStudio();playLine(studio.ids[studio.i].en,rate)
}
// Seit Version 38: Aufnehmen und vergleichen im Aufbau der Abfragekarte, mit großem Mikrofonknopf.
const mic32='M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',stop32='M7 7h10v10H7z',compare32='M4 8h13l-3-3M20 16H7l3 3'
function recordFrame(){
 return `<div class="study quiz31 rec32"><div class="line">${roundBack}<div class="lessonBar"><progress id="recProgress" aria-label="Aktuelle Aufgabe" value="1" max="1"></progress><b class="count" id="recCount"></b></div><button type="button" class="moreTools" aria-label="Merken und Hinweise" aria-expanded="false" onclick="toggleTools(this)">${svg31(more31)}</button><button class="homeExit" onclick="leaveRound()">${ic(0)}<span class="vh">Home</span></button></div><div class="modeTitle">${studioNames.record}</div><div id="workout"></div></div>`
}
function recordRender(c){
 const s=studio,last=s.i+1===s.ids.length
 if(el('recProgress')){el('recProgress').max=s.ids.length;el('recProgress').value=s.i+1}
 if(el('recCount')){el('recCount').textContent=(s.i+1)+'/'+s.ids.length;el('recCount').setAttribute?.('aria-label','Satz '+(s.i+1)+' von '+s.ids.length)}
 el('workout').innerHTML=`<small id="completed" hidden>${s.done} abgeschlossen</small><section class="quizCard">${recordView(c)}</section>
 <div id="micWrap" class="micWrap"><button type="button" id="micButton" class="mic32" aria-label="Aufnehmen" onclick="microphone()">${svg31(mic32)}</button><p id="micLabel">Tippen und den Satz nachsprechen</p></div>
 <div id="clipButtons" class="clip32" hidden><button type="button" onclick="playClip()">${svg31(play31)}Meine Aufnahme</button><button type="button" class="pri" onclick="compareClip()">${svg31(compare32)}Vergleichen</button><button type="button" onclick="microphone()">${svg31(mic32)}Neu aufnehmen</button></div>
 <p id="studioHint" role="status"></p><div id="studioFoot" class="row"><button type="button" class="next32" onclick="studioNext()">${last?'Runde abschließen':'Weiter'}</button></div>
 <details class="tools24"><summary>Merken und Hinweise</summary><div class="row tools21">${markButton(c)}</div><p class="hint">Maximal 120 Sekunden. Die App speichert die Aufnahme nur bis zum Kartenwechsel im Speicher dieses Geräts. Kein Upload. „Vergleichen“ spielt das Vorbild, deine Aufnahme und noch einmal das Vorbild.</p></details>`
}
function recordView(c){
 return `<div class="phrase" lang="en">${esc(c.en)}</div><p>${esc(c.de)}</p>
 <div class="row roundRow"><button type="button" id="listenRef" class="round" aria-label="Anhören" onclick="studioListen()">${svg31(speaker31)}</button><button type="button" id="listenSlow" class="round slow31" onclick="studioListen(Math.min(.65,db.rate))">Langsam</button></div>`
}
function deleteClip(){haltStudio();disposeClip();el('clipButtons').hidden=true;el('micWrap').hidden=false;micControls(false);studioMessage('Aufnahme gelöscht.')}
function micControls(active){
 el('listenRef').disabled=active;if(el('listenSlow'))el('listenSlow').disabled=active;el('micButton').disabled=false
 el('micButton').classList?.toggle('recording',active);el('micButton').innerHTML=svg31(active?stop32:mic32);el('micButton').setAttribute?.('aria-label',active?'Aufnahme stoppen':'Aufnehmen')
 if(el('micLabel'))el('micLabel').textContent=active?'Aufnahme läuft · zum Stoppen tippen':'Tippen und den Satz nachsprechen'
 el('studioFoot').hidden=active
}
async function microphone(){
 let s=studio
 if(!s)return
 if(s.rec?.state==='recording'){
 clearTimeout(studioTimer);el('micButton').disabled=true;s.rec.stop();s.stream.getTracks().forEach(t=>t.stop());return
 }
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return studioMessage('Aufnahme wird hier nicht unterstützt. Öffne den privaten Link direkt im Browser.')
 haltStudio();disposeClip();el('clipButtons').hidden=true;el('micWrap').hidden=false
 let epoch=studioEpoch
 el('micButton').disabled=true;el('listenRef').disabled=true
 el('studioFoot').hidden=true;studioMessage('Warte auf Mikrofonfreigabe …')
 try{
 let stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(epoch!==studioEpoch){stream.getTracks().forEach(t=>t.stop());return}
 s.stream=stream
 let rec=s.rec=new MediaRecorder(stream),parts=[]
 rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
 rec.onerror=()=>{if(epoch===studioEpoch){haltStudio();disposeClip();micControls(false);studioMessage('Aufnahme fehlgeschlagen. Versuche es erneut.')}}
 rec.onstop=()=>{
 stream.getTracks().forEach(t=>t.stop())
 if(epoch!==studioEpoch)return
 clearTimeout(studioTimer);micControls(false)
 if(!parts.length)return studioMessage('Kein Ton aufgenommen. Bitte erneut versuchen.')
 s.url=URL.createObjectURL(new Blob(parts,{type:rec.mimeType||parts[0].type}))
 s.player=new Audio(s.url);el('clipButtons').hidden=false;el('micWrap').hidden=true
 studioMessage('Vergleichen spielt das Vorbild, deine Aufnahme und noch einmal das Vorbild.')
 completeStudio()
 }
 rec.start();micControls(true);studioMessage('Aufnahme läuft …')
 studioTimer=setTimeout(()=>{if(epoch===studioEpoch&&rec.state==='recording')microphone()},120000);clockRecording(rec,el("micLabel"))
 }catch{if(epoch===studioEpoch){disposeClip();micControls(false);studioMessage('Kein Mikrofonzugriff. Erlaube das Mikrofon für diese Seite in den Browsereinstellungen.')}}
}
function playClip(after){
 if(!after)haltStudio()
 let s=studio,epoch=studioEpoch
 if(!s?.player)return
 s.player.currentTime=0
 studioMessage('Deine Aufnahme')
 s.player.onended=()=>{if(epoch===studioEpoch){if(after)after();else studioMessage('Du kannst die Aufnahme wiederholen.')}}
 s.player.play().catch(()=>{if(epoch===studioEpoch)studioMessage('Tippe auf „Meine Aufnahme“, um sie direkt abzuspielen.')})
}
function compareClip(){
 haltStudio();studioMessage('Englisch · Vorbild')
 let c=studio.ids[studio.i]
 playLine(c.en,db.rate,()=>playClip(()=>{studioMessage('Englisch · noch einmal');playLine(c.en,db.rate,()=>studioMessage('Vergleiche Betonung und Rhythmus.'))}))
}
function suspendStudio(){
 if(!studio)return
 haltStudio();endTime();save()
 if(studio.kind==='record'&&!studio.url){disposeClip();micControls(false)}
 if(studio.kind==='shadow'){el('shadowSwitch').textContent='Fortsetzen';studio.paused=true}
 studioMessage('Pausiert. Starte die Wiedergabe erneut.')
}
document.addEventListener?.('visibilitychange',()=>{if(document.hidden)suspendStudio();else if(studio)tick()})
window.addEventListener?.('pagehide',suspendStudio)
const shadowPhases=[
 ['Zuhören',1],['Nachsprechen',1],['Nachsprechen',1],['Gleichzeitig mitsprechen',1],['Selbstständig sprechen',1]
]
// Seit Version 39: Shadowing hat ein eigenes Tempo. Nur die erste Wiedergabe der Runde läuft mit 90 %,
// danach bleibt alles bis zum Ende der Übung bei 100 %, unabhängig vom allgemeinen Sprechtempo.
const shadowWarmRate=.9
const shadowRate=()=>studio.warm?1:shadowWarmRate
function shadowView(c){
 studio.step=0;studio.paused=false
 return `<div class="tutorBox">${markButton(c)}</div>
 <div id="phases"></div><div class="tag" id="shadowPhase"></div><div class="phrase" id="shadowLine">${esc(c.en)}</div><p>${esc(c.de)}</p>
 <div class="row"><button id="shadowSwitch" class="primary" onclick="toggleShadow()">Anhalten</button><button onclick="studio.step=0;shadowPlay()">Von vorn</button><button onclick="repeatShadow()">Anhören</button></div>
 <small>Nach der fünften Phase folgt die nächste Karte automatisch.</small>`
}
function toggleShadow(){
 if(studio.paused){tick();return shadowPlay()}
 haltStudio();tick(false);studio.paused=true;el('shadowSwitch').textContent='Fortsetzen';studioMessage('Pausiert')
}
function repeatShadow(){
 if(!studio.paused)toggleShadow()
 studioListen(1)
}
function shadowPlay(){
 haltStudio()
 let s=studio,c=s.ids[s.i],token=studioEpoch
 tick();s.paused=false;el('shadowSwitch').textContent='Anhalten'
 let j=s.step,[label,phaseRate]=shadowPhases[j],rate=j===0?Math.min(phaseRate,shadowRate()):phaseRate
 el('phases').innerHTML=shadowPhases.map((_,i)=>'<i class="'+(i<=j?'on':'')+'"></i>').join('');el('shadowPhase').textContent=(j+1)+' / 5 · '+label+' · '+Math.round(rate*100)+' %'
 el('shadowLine').textContent=j===4?'…':c.en
 studioMessage(j===4?'Sag den Satz ohne Hilfe.':label)
 function wait(n,msg,done){
 if(token!==studioEpoch)return
 if(n<=0)return done()
 studioMessage(msg+' · '+n+' s');studioTimer=setTimeout(()=>wait(n-1,msg,done),1000)
 }
 function advance(){s.step++;shadowPlay()}
 let delay=Math.min(48,Math.max(4,Math.ceil(c.en.trim().split(/\s+/).length*.65)+2))
 if(j===4)return wait(delay,'Jetzt du',()=>{
 el('shadowLine').textContent=c.en;studioMessage('Vergleiche mit dem Vorbild.')
 playLine(c.en,1,()=>{completeStudio();wait(3,'Geschafft',studioNext)})
 })
 playLine(c.en,rate,()=>{s.warm=true;j===1||j===2?wait(delay,'Jetzt nachsprechen',advance):wait(2,'Weiter',advance)})
}
const studioNames={record:'Aufnehmen und vergleichen',shadow:'Shadowing',variation:'Sätze verändern',dialog:'Dialogtraining'}
let studioTopic=-1
function studioCards(){return all().filter(c=>!emergency(c)&&isSentence(c)&&(studioTopic<0?c.t!==10&&c.t!==12:c.t===studioTopic))}
// Seit Version 48: Aufnehmen und Shadowing nutzen nur ganze Sätze. Eigene Karten zählen mit Satzzeichen am Ende oder ab vier Wörtern.
function isSentence(c){
 if(c.t!==11)return !isWord(c)
 const text=c.en.trim(),count=text.split(/\s+/).length
 return count>3||count>1&&/[.!?]["”’)]*$/.test(text)
}
// Zuletzt mit „Nochmal“ bewertete Sätze zuerst, dann „Schwer“, danach die übrigen. Innerhalb der Gruppen zufällig.
function studioPick(){
 const rank=new Map()
 for(const {c,m} of reviews('weak')){
  const r=weight({c,m}).last===1?1:0
  rank.set(c.id,Math.min(r,rank.get(c.id)??r))
 }
 const of=c=>rank.get(c.id)??2
 return randomOrder(studioCards()).sort((a,b)=>of(a)-of(b)).slice(0,10)
}
function openSet(k,i){
 let group=(k==='dialog'?allDialogs:variations)[i]
 studioStart(k,group.at(-1).map(row=>({row,group,en:k==='dialog'?row[0]:group[1]})))
}
function variationView(c){
 let [name,base,de]=c.group,[tip,task]=c.row
 return `<div class="tag">${name}</div><h2>${base}</h2><p>${de}</p><button class="mid" onclick="studioListen()">Ausgangssatz hören</button><hr><p>${tip}</p><h2>${task}</h2>${exampleButton()}`
}
function dialogView(c){
 let [name,role]=c.group
 if(claritySets.includes(c.group))role=c.row[4]
 return `<div class="tag">${name}</div><h3>${role}</h3>${studio.story?'<p class="hint">'+storyAdvice[studio.story.person]+'</p>':''}<div class="row"><button onclick="dialogPlay()">Anhören</button><button onclick="dialogPlay(.62)">Langsam</button></div>
 <details><summary>Gesprächspartner einblenden</summary><h2>${c.row[0]}</h2><p>${c.row[1]}</p></details><hr>${studio.story&&studio.i===0?storyChoice():(claritySets.includes(c.group)?'<p>Antworte laut auf Englisch.</p>':germanCue(c.row[3]))+exampleButton()}`
}
function germanCue(de){return de?'<p class="shiftTip answerCue">Sag auf Englisch<br><b lang="de">'+esc(de)+'</b></p>':'<p>Antworte laut auf Englisch.</p>'}
function dialogPlay(rate=db.rate){studioListen(rate)}
function exampleButton(){return '<button class="wide soft" onclick="exampleAnswer()">'+ic(7)+'Musterantwort hören</button><div id="example"></div>'}
function exampleAnswer(){
 if(studio.story?.path===null)return
 let c=studio.ids[studio.i]
 el('example').innerHTML='<div class="phrase answer" lang="en">'+esc(c.row[2])+'</div>'+(studio.kind==='dialog'?'<p>'+esc(c.row[3])+'</p>':'')+'<button onclick="slowExample()">Langsam hören</button>'
 haltStudio();playLine(c.row[2],db.rate);completeStudio()
}
function slowExample(){haltStudio();playLine(studio.ids[studio.i].row[2],.65)}

// The first reply selects a route. The last passenger turn reflects the chosen profile.
// Each route stores a model reply ID and two follow-up question IDs.
const storyAdvice=[
 'Antworte freundlich und biete weitere Hilfe an.',
 'Beruhige den Fluggast und bestätige wichtige Details.',
 'Zeige Verständnis und schlage einen konkreten nächsten Schritt vor.',
 'Nenne die wichtigste Information zuerst und halte dich kurz.',
 'Nutze kurze Sätze und erkläre immer nur einen Schritt.'
]
const passengerTypes=[
 ['Freundlich und geduldig','friendly and patient; thank me and ask one polite follow-up','4-14','Danke für Ihre Hilfe.'],
 ['Nervös und unsicher','nervous and unsure; ask me to confirm a detail','4-11','Können Sie mir das aufschreiben?'],
 ['Verärgert und ungeduldig','frustrated and impatient but respectful; ask what I can do next','4-1','Das ist wirklich frustrierend!'],
 ['In großer Eile','in a hurry; keep questions short and ask about timing','4-7','Warum dauert das so lange?'],
 ['Wenig Englisch','a beginner in English; use very short phrases and ask me to slow down','6-7','Bitte sprechen Sie langsamer.']
]
const stories=[
 ['Online eingecheckt','0-2','Ich habe schon online eingecheckt.',
  ['Nach Gepäck gefragt','0-2','0-3','Wo lege ich das hin?','0-4','Ist meine Tasche zu schwer?'],
  ['Nach Dokumenten gefragt','0-1','0-10','Mein Handy ist leer.','0-14','Ist das alles?']],
 ['Boarding mit Familie','1-0','Können wir jetzt einsteigen?',
  ['Boardingzeit erklärt','1-0','1-1','Wann bin ich dran?','1-3','Ich bin in Gruppe fünf.'],
  ['Um die Bordkarte gebeten','1-5','1-2','Wo finde ich meine Gruppe?','1-13','Können meine Kinder mitkommen?']],
 ['Flug verpasst','2-6','Ich habe meinen Flug verpasst.',
  ['Nach der Buchung gefragt','2-6','2-7','Können Sie mein Ticket ändern?','2-4','Wann würde ich ankommen?'],
  ['Einen späteren Flug angeboten','2-7','2-2','Gibt es einen Direktflug?','2-3','Ich muss heute noch ankommen.']],
 ['Koffer nicht da','3-0','Mein Koffer ist nicht angekommen.',
  ['Nach dem Flug gefragt','3-0','3-1','Ist das das richtige Band?','3-2','Alle anderen haben ihre Koffer.'],
  ['Um eine Beschreibung gebeten','3-4','3-6','Er ist dunkelblau.','3-7','Er hat ein rotes Band.']],
 ['Lange Wartezeit','4-0','Ich warte schon seit Stunden!',
  ['Für die Wartezeit entschuldigt','4-0','4-8','Was unternehmen Sie dagegen?','2-13','Wann wissen wir mehr?'],
  ['Andere Möglichkeiten angeboten','4-2','2-1','Kann ich später fliegen?','2-8','Können wir beide mitfliegen?']],
 ['Arbeiten in der Lounge','5-4','Wo kann ich arbeiten?',
  ['Schreibtische gezeigt','5-4','5-6','Kann ich mein Handy aufladen?','5-5','Wie komme ich ins Internet?'],
  ['Einen ruhigen Platz empfohlen','5-3','5-10','Rufen Sie meinen Flug auf?','5-11','Wie weit ist es bis zu meinem Gate?']],
 ['Hilfe auf dem Weg','6-1','Ich kann nicht sehr weit laufen.',
  ['Einen Rollstuhl angeboten','6-1','6-2','Ich habe Unterstützung gebucht.','6-3','Wo soll ich warten?'],
  ['Zum Treffpunkt gebeten','6-3','6-14','Ich habe Angst, mich zu verlaufen.','6-4','Ich kann keine Treppen benutzen.']],
 ['Abflug finden','7-0','Wo ist der Abflugbereich?',
  ['Den Aufzug empfohlen','7-0','7-9','Wo finde ich meinen Flug?','7-2','Wo ist Gate A4?'],
  ['Das Terminal genannt','7-4','7-5','Wie komme ich dorthin?','7-14','Gibt es einen Plan?']]
]
let storyArea=0,passenger=0
function storyMenu(){
 page(1,[storyMenu],heading('Gespräche mit Rückfragen')+
  pick('Situation','storyArea',stories.map(([title],i)=>[i,topics[i]+' · '+title]),storyArea,'storyArea=+this.value')+
  pick('Fluggast','passenger',passengerTypes.map(([name],i)=>[i,name]),passenger,'passenger=+this.value')+
  '<section><h2>Hier üben</h2><p>Antworte laut. Tippe danach an, was du gesagt hast. Deine Wahl bestimmt die Rückfragen. Die App hört nicht mit.</p>'+
  btn(ic(3)+'Gespräch starten','startStory(storyArea,passenger)','yellow wide')+'</section>'+
  '<section><h2>Frei mit ChatGPT sprechen</h2><p>Im Sprachmodus reagiert der Fluggast auf deine eigenen Worte. Am Ende erhältst du Feedback auf Englisch.</p>'+
  btn('Gesprächsauftrag vorbereiten','voiceBrief(storyArea,passenger)','primary wide')+'</section>')
}
function voiceBrief(area,person=passenger){
 storyArea=area;passenger=person
 const prompt=[
  'Play one fictional passenger at Munich Airport. I work in ground service. Speak only slow, simple English at A2 to B1 level. Stay in character.',
  'You are '+passengerTypes[person][1]+'. Your first line is: “'+get(stories[area][1]).q+'”',
  'Begin with that line only. Wait for my spoken reply. For each of the next three turns, respond to a specific detail in my last answer and ask just one relevant short question. Keep the facts consistent. If you did not understand, ask me to clarify. Never supply my lines.',
  'Use fictional names and flights only. Do not request real personal details, invent airline rules or give operational instructions.',
  'Do not correct or coach me during the role-play. After my fourth reply or if I say “end lesson”, leave the role and give feedback in simple English. Mention one thing I did well, then up to two corrections based on my actual words. Give one improved phrase and invite me to repeat it.'
 ].join(' ')
 page(1,[voiceBrief,area],heading('Mit ChatGPT sprechen')+
  '<section><div class="tag">'+passengerTypes[person][0]+'</div><h2>'+stories[area][0]+'</h2>'+
  '<p>1. Kopiere den Auftrag.</p>'+btn('Auftrag kopieren','copyPrompt()','yellow wide')+
  '<p>2. Öffne in ChatGPT einen neuen Chat. Füge den Auftrag ein und sende ihn ab.</p><a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT öffnen</a>'+
  '<p>3. Starte im selben Chat den Sprachmodus und antworte dem Fluggast auf Englisch.</p></section>'+
  '<p class="hint">Nutze fiktive Daten. Die App sendet nichts automatisch. Das freie Gespräch und sein Feedback bleiben außerhalb des Lernstands.</p>'+
  '<details id="prompt"><summary>Auftrag ansehen</summary><textarea readonly aria-label="Gesprächsauftrag" id="text"></textarea></details>')
 $('#text').value=prompt
}
function storyItems({area,person,path}){
 const g=stories[area],route=g[3+(path??0)],profile=passengerTypes[person]
 function line(id,de,answer=id){
  const c=get(id),a=get(answer)
  return {id,en:c.q,row:[c.q,de,a.en,a.de],group:[topics[area]+' · '+g[0],profile[0]]}
 }
 return [line(g[1],g[2],route[1]),line(route[2],route[3]),line(route[4],route[5]),line(profile[2],profile[3])]
}
function startStory(area,person,resume){
 const plan=resume?.story||{area,person,path:null}
 storyArea=area;passenger=person
 studioStart('dialog',storyItems(plan),resume,plan)
}
function storyChoice(){
 const s=studio.story,g=stories[s.area]
 return '<p>Antworte laut auf Englisch. Du kannst eine der beiden Antworten wählen. Tippe danach an, was du gesagt hast.</p>'+
  [0,1].map(i=>btn(esc(g[3+i][0])+'<small class="choiceDe" lang="de">'+esc(get(g[3+i][1]).de)+'</small>','choosePath('+i+')','wide '+(s.path===i?'primary':'mid'))).join('')+
  '<div id="chosenReply">'+(s.path===null?'':exampleButton())+'</div>'
}
function choosePath(i){
 if(!studio?.story||studio.i!==0||![0,1].includes(i))return
 studio.story.path=i
 studio.ids=storyItems(studio.story)
 studioRender(studio.completed,true)
}
function validStory(p){
 const s=p.story
 return p.kind==='dialog'&&Number.isInteger(s.area)&&!!stories[s.area]&&Number.isInteger(s.person)&&!!passengerTypes[s.person]&&
  ([0,1].includes(s.path)||s.path===null&&p.i===0)&&p.items.length===4&&p.done<=4
}

const claritySets=[
 ['Höflich nachfragen','',[["I missed my flight.","Ich habe meinen Flug verpasst.","Could you say that again, please?","Könnten Sie das bitte noch einmal sagen?","Bitte um Wiederholung."],
  ["Will my bags follow me?","Wird mein Gepäck mir nachgeschickt?","I'm sorry, I didn't quite catch that.","Entschuldigung, das habe ich nicht ganz verstanden.","Sag höflich, dass du es nicht ganz verstanden hast."],
  ["I missed my flight to Prague. Can you help?","Ich habe meinen Flug nach Prag verpasst. Können Sie helfen?","Could you speak a little more slowly, please?","Könnten Sie bitte etwas langsamer sprechen?","Bitte um langsameres Sprechen."],
  ["Alex Green.","Alex Green.","Could you spell your last name for me, please?","Könnten Sie mir bitte Ihren Nachnamen buchstabieren?","Bitte darum, den Nachnamen zu buchstabieren."],
  ["Here you are. Can we sit together?","Hier bitte. Können wir zusammensitzen?","I'm sorry. Could you repeat the last part?","Entschuldigung. Könnten Sie den letzten Teil wiederholen?","Du hast nur den Anfang verstanden. Frag nach dem letzten Teil."]]],
 ['Angaben absichern','',[["I flew in from Paris this morning.","Ich bin heute Morgen aus Paris angekommen.","Let me make sure I understood you correctly. You flew in from Paris, right?","Ich möchte sichergehen, dass ich Sie richtig verstanden habe. Sie sind aus Paris gekommen, richtig?","Lass dir den Abflugort bestätigen."],
  ["Is that gate thirteen?","Ist das Gate dreizehn?","Did you say thirteen or thirty?","Haben Sie dreizehn oder dreißig gesagt?","Frage nach, ob du 13 oder 30 gehört hast."],
  ["Fifteen. One five.","Fünfzehn. Eins fünf.","One five or five zero?","Eins fünf oder fünf null?","Frage zur Sicherheit nach beiden möglichen Zahlen in einzelnen Ziffern."],
  ["Sorry, did you say forty?","Entschuldigung, sagten Sie vierzig?","Fourteen. One four.","Vierzehn. Eins vier.","Du meintest 14. Korrigiere das Missverständnis und nenne die Ziffern einzeln."],
  ["Is that a zero?","Ist das eine Null?","It's the letter O as in Oscar.","Das ist der Buchstabe O wie Oscar.","Kläre die Verwechslung mit dem Buchstaben O. Nutze das Buchstabieralphabet."]]]
]
const allDialogs=[...dialogues,...claritySets]
function clarityMenu(){
 page(1,[clarityMenu],heading('Nachfragen und absichern')+
 '<p class="lead">Höre den Fluggast und antworte laut auf Englisch. Danach vergleichst du mit dem Beispiel. Fünf Situationen pro Runde.</p>'+
 '<div class="list">'+playItem('amber',3,'Höflich nachfragen','Wiederholen, langsamer sprechen, buchstabieren',"openSet('dialog',8)")+
 playItem('amber',21,'Angaben absichern','Orte, Zahlen und Buchstaben klären',"openSet('dialog',9)")+'</div>'+
 hallPanel())
}
