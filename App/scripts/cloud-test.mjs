import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('drizzle/0001_flights.sql','utf8'))
const env={DB:{prepare:q=>({bind:(...p)=>({first:()=>db.prepare(q).get(...p),all:()=>({results:db.prepare(q).all(...p)}),run:()=>({meta:db.prepare(q).run(...p)})})}),batch:a=>a.map(x=>x.run())}}
const source=fs.readFileSync('dist/server/index.js','utf8').replace(/const LEGACY_OWNER='[0-9a-f]+'/,"const LEGACY_OWNER='"+(await import('node:crypto')).createHash('sha256').update('test@example.com').digest('hex')+"'")
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
const base='https://gate.test'
const req=(who,path,options={})=>worker.fetch(new Request(base+path,{...options,headers:{Origin:base,'oai-authenticated-user-id':who,'oai-authenticated-user-email':who==='a'?'test@example.com':'other@example.com',...options.headers}}),env)
assert.equal((await req('','/api/state')).status,401)
assert.equal((await req('a','/api/state')).status,403)
const wait=async run=>{for(let i=0;i<80;i++){if(!run('inFlight'))return;await new Promise(r=>setTimeout(r,10))}throw Error('timeout')}
async function device(who,data={}){
 let root=await (await req(who,'/')).text()
 const user=root.match(/data-user="(\w+)"/)[1],legacy=root.match(/data-legacy="(.)"/)[1]
 assert.equal(legacy,who==='a'?'1':'0')
 const nodes={},context=vm.createContext({console,crypto,structuredClone,fetch:(p,o)=>req(who,p,o),AbortSignal,document:{documentElement:{dataset:{user,legacy},style:{}},addEventListener(){},querySelector:k=>nodes[k]??={innerHTML:'',setAttribute(){},removeAttribute(){}}},window:{addEventListener(){}},scrollTo(){},confirm:()=>true,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v,removeItem:k=>delete data[k]},setInterval(){},clearTimeout(){},setTimeout(){}})
 let run=s=>vm.runInContext(s,context)
 for(let [,file] of root.matchAll(/<script src="([^"]+)"/g))run(await (await req(who,'/'+file)).text())
 await wait(run)
 return run
}
const shared={gateEnglish1:JSON.stringify({goal:11,rate:.83,voice:'',pause:5,own:[{id:'u1',en:'My phrase',de:'Mein Satz',q:'',t:11}],marks:[],days:{},history:{}})}
let a=await device('a',shared)
assert.equal(a('revision'),1)
let b=await device('b',shared)
assert.equal(b('db.own.length'),0)
assert.equal(b('revision'),0)
const x=await device('a')
assert.equal(x('db.goal'),11)
assert.equal(x('db.own.length'),1)
assert.equal((await req('b','/api/state',{headers:{'X-Gate-Account':a('account')}})).status,403)
await a('db.goal=21;db.voice="test";save();syncCloud()')
assert.equal(a('revision'),2)
await x('db.goal=32;save();syncCloud()')
assert.equal(x('remote.data.goal'),21)
assert.equal(x('db.goal'),32)
x('resolveCloud(false)')
await wait(x)
assert.equal(x('db.goal'),21)
assert.equal(x('db.voice'),'')
await x('db.goal=12;save();syncCloud()')
await a('syncCloud()')
assert.equal(a('db.goal'),12)
assert.equal(a('db.voice'),'test')
await a('inspectBackup(1)')
assert.equal(a('db.goal'),11)
assert.equal(a('revision'),4)
assert.equal((await b('requestCloud("/api/backups")')).length,0)
for(let i=0;i<14;i++)await a('db.goal++;save();syncCloud()')
assert.equal((await a('requestCloud("/api/backups")')).length,10)
assert.equal((await device('a'))('db.goal'),25)
console.log('PASS: migration, separate accounts, cross-device sync, conflict, restore, retention')
