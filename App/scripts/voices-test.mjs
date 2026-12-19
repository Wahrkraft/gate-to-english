import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
// Liest die statische Fassung aus dist/ wie GitHub Pages sie ausliefert.
const request=async path=>{const f='dist/'+path.replace(/^\//,'').split('?')[0];return fs.existsSync(f)?new Response(fs.readFileSync(f),{headers:{'content-type':f.endsWith('.webm')?'audio/webm':'text/javascript'}}):new Response(null,{status:404})}
const nodes={},spoken=[],played=[]
class Audio{
 play(){played.push([this.src,this.playbackRate]);return Promise.resolve()}
 pause(){}
}
const ctx=vm.createContext({document:{querySelector:k=>nodes[k]??={setAttribute(){},removeAttribute(){}}},Audio,
 window:{SpeechSynthesisUtterance:true,speechSynthesis:{speak:u=>spoken.push(u),cancel(){},getVoices:()=>[]}},
 SpeechSynthesisUtterance:class{constructor(t){this.text=t}},
 scrollTo(){},localStorage:{getItem(){},setItem(){}},clearTimeout(){},setTimeout(){}})
const run=s=>vm.runInContext(s,ctx)
for(const name of ['cards','library','app','scenarios','studio','cloud','flight'])run(await (await request('/'+name+'.js')).text())
run('settings()')
assert(!run('germanPanel()').includes('ki:'))
for(let i=0;i<4;i++){
 run("selectSpeaker('ki:"+i+"')")
 assert(played.at(-1)[0].endsWith('/'+i+'.webm'))
}
run("selectSpeaker('ki:mix');changeTempo('1');sampleVoice();sampleVoice();sampleVoice()")
assert.deepEqual(played.slice(-5).map(([url])=>url.split('/').pop()),['0.webm','1.webm','2.webm','3.webm','0.webm'])
assert.equal(played.at(-1)[1],1)
assert.equal(run('validate(JSON.parse(JSON.stringify({gate:1,db}))).voice'),'ki:mix')
run("changeTempo('.65');let completed=0;playLine(cards[0].en,db.rate,()=>completed++);narrator.onended()")
assert.equal(played.at(-1)[1],.65)
assert.equal(run('completed'),1)
run('say(cards[0].en,"en",()=>completed++);let old=narrator.onended;home();old()')
assert.equal(run('completed'),1)
run('say("My own sample text");say("Hallo","de");say(cards[0].en);narrator.onerror()')
assert.deepEqual(spoken.map(u=>u.rate),[.65,1,.65])
const lines=run('voicePack.lines')
for(const line of run('[...cards.flatMap(c=>[c.en,c.q,c.a]),...variations.flatMap(g=>[g[1],...g[3].map(r=>r[2])]),...dialogues.flatMap(g=>g[2].flatMap(r=>[r[0],r[2]]))].filter(Boolean)'))assert(lines.includes(line),line)
for(const phrase of run('flightPhrases.map(row=>row[2])'))assert(lines.includes(phrase))
// Seit Version 36: alle englischen Durchsagen der Wochenreise als KI-Clips.
for(const line of run('tripSpeechLines()'))assert(lines.includes(line),line)
run("db.voice='ki:1';tripListen(tripSpoken.push([tripCalls[2][0][0],tripHolding[0]])-1)")
assert(played.at(-1)[0].endsWith('/'+(4*lines.indexOf(run('speakable(tripCalls[2][0][0])'))+1)+'.webm'))
run('narrator.onended()')
assert(played.at(-1)[0].endsWith('/'+(4*lines.indexOf(run('speakable(tripHolding[0])'))+1)+'.webm'))
run("db.voice='ki:mix';drawFlights('pa')")
const firstVoice=+played.at(-1)[0].split('/').pop().split('.')[0]%4
for(let n=0;n<3;n++){
 assert(played.at(-1)[0].endsWith('/'+(4*lines.indexOf(run('current().c.parts['+n+']'))+firstVoice)+'.webm'))
 run('narrator.onended()')
}
run("drawFlights('make');coachStep(0,1);reveal()")
assert.equal(Math.floor(parseInt(played.at(-1)[0].split('/').pop())/4),lines.indexOf(run('current().c.parts[1]')))
const url=i=>'speech/'+run('voicePack.pack')+'/'+i+'.webm'
const clips=JSON.parse(fs.readFileSync('audio/clips.json'))
assert.equal(new Set(clips).size,lines.length*4)
assert(played.every(([src])=>src.startsWith('speech/')),'Clips müssen relativ zum Pages-Unterordner geladen werden')
assert.equal((await request(url(clips.length))).status,404)
for(let i=0;i<clips.length;i++){
 const r=await request(url(i))
 assert.equal(r.status,200)
 const bytes=Buffer.from(await r.arrayBuffer())
 assert.deepEqual(bytes,Buffer.from(clips[i],'base64'))
 assert(bytes.includes('OpusHead'))
}
console.log(clips.length,'clips, voice selection, mix, speed, fallback, cancellation and static files OK')

run("home();db.voice='ki:3';startShift(5,2)")
for(let i=0;i<2;i++){
 assert.equal(parseInt(played.at(-1)[0].split('/').pop())%4,i)
 run("narrator.onended();reveal();rate(2)")
}
assert.equal(run('db.voice'),'ki:3')
run("leaveRound()")

for(let area=0;area<8;area++)for(let person=0;person<5;person++)for(let path=0;path<2;path++){
 for(const {row} of run('storyItems({area:'+area+',person:'+person+',path:'+path+'})')){
  assert(row.every(Boolean))
  assert(lines.includes(row[0])&&lines.includes(row[2]))
 }
}

for(const group of run('claritySets'))for(const row of group.at(-1)){
 assert(row.length===5&&row.every(Boolean)&&lines.includes(row[0])&&lines.includes(row[2]))
}
let starts=0,stops=0
ctx.window.AudioContext=class{
 state='running'
 createBuffer(n,len){return {getChannelData:()=>new Float32Array(len)}}
 createGain(){return {gain:{},connect(){},disconnect(){}}}
 createBufferSource(){return {connect(){},disconnect(){},start(){starts++},stop(){stops++}}}
}
run("settings();setHall(1);narrator.onended()")
assert.equal(starts,1);assert.equal(stops,1)
run("openSet('dialog',8);exampleAnswer();leaveRound()")
assert.equal(starts,3);assert.equal(stops,3)
run("setHall(0);sampleVoice();stopSpeech()")
assert.equal(starts,3)
console.log('Clarification audio, ambient playback and cleanup OK')
