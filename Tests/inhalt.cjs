// Prüft, dass alle Wörter, Phrasen, Durchsagen, Dialoge und Sprachtexte vollständig vorhanden sind.
// Vergleich mit dem festgehaltenen Stand von Version 21 (Tests/inhalt-v21.json).
// Aufruf im App-Ordner (über Tests/start.cjs) oder: node Tests/inhalt.cjs --schreiben  (nur bei bewusst geänderten Inhalten)
const vm=require('vm'),fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('node:assert/strict')
const app=fs.existsSync('src/cards.js')?'.':path.join(__dirname,'../App')
const nodes={}
const ctx=vm.createContext({TextEncoder,document:{querySelector:k=>nodes[k]??={innerHTML:'',setAttribute(){},removeAttribute(){}}},window:{},scrollTo(){},localStorage:{getItem(){},setItem(){},removeItem(){}},clearTimeout(){},setTimeout(){}})
const run=s=>vm.runInContext(s,ctx)
for(const f of ['cards','library','app','scenarios','studio','cloud','flight'])run(fs.readFileSync(path.join(app,'src',f+'.js'),'utf8'))
const names=['topics','cards','words','calls','mucCalls','drillNames','drillData','sentenceCuts','callHints','flightPhrases','flightVariants','variations','dialogues','shadowPhases','studioNames','storyAdvice','passengerTypes','stories','claritySets','allDialogs','titles','situations']
const report={}
for(const n of names){
 const json=run('JSON.stringify('+n+')')
 const v=JSON.parse(json)
 report[n]={anzahl:Array.isArray(v)?v.length:Object.keys(v).length,sha256:crypto.createHash('sha256').update(json).digest('hex')}
}
const allCards=JSON.parse(run('JSON.stringify(all().map(c=>[c.id,c.en,c.de,c.q||"",c.a||""]))'))
report.alleKarten={anzahl:allCards.length,sha256:crypto.createHash('sha256').update(JSON.stringify(allCards)).digest('hex')}
const lines=fs.readFileSync(path.join(app,'audio/lines.json'),'utf8')
report.sprachtexte={anzahl:JSON.parse(lines).length,sha256:crypto.createHash('sha256').update(lines).digest('hex')}
const ref=path.join(__dirname,'inhalt-v21.json')
if(process.argv.includes('--schreiben')){fs.writeFileSync(ref,JSON.stringify(report,null,1)+'\n');console.log('Inhaltsstand geschrieben');process.exit()}
const expected=JSON.parse(fs.readFileSync(fs.existsSync(ref)?ref:'inhalt-v21.json','utf8'))
for(const [n,v] of Object.entries(expected))assert.deepEqual(report[n],v,'Inhalt verändert: '+n)
assert.deepEqual(Object.keys(report).sort(),Object.keys(expected).sort())
console.log('Inhalt vollständig:',report.alleKarten.anzahl,'Karten,',report.sprachtexte.anzahl,'Sprachtexte und',names.length,'Inhaltslisten wie in Version 21')
