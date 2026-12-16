// Prüft die gebaute statische Fassung in dist/ für GitHub Pages.
import assert from 'node:assert/strict'
import fs from 'node:fs'
const html=fs.readFileSync('dist/index.html','utf8')
const refs=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1])
assert(refs.length>=9,'Skripte und Styles fehlen')
for(const ref of refs){
 assert(!ref.startsWith('/')&&!/^[a-z]+:/i.test(ref),'Pfad muss relativ sein (Pages-Unterordner): '+ref)
 const file=ref.split('?')[0]
 assert(fs.existsSync('dist/'+file),'Fehlt: '+file)
}
for(const f of fs.readdirSync('dist').filter(n=>n.endsWith('.js')))new Function(fs.readFileSync('dist/'+f,'utf8'))
const app=fs.readFileSync('dist/app.js','utf8')
const pack=JSON.parse(app.slice('const voicePack='.length,app.indexOf(';\n'))).pack
assert(!/['"]\/(speech|api)\//.test(fs.readdirSync('dist').filter(n=>n.endsWith('.js')).map(f=>fs.readFileSync('dist/'+f,'utf8')).join('')),'Absolute Server-Pfade gefunden')
const clips=fs.readdirSync('dist/speech/'+pack)
assert.equal(clips.length,JSON.parse(fs.readFileSync('audio/lines.json','utf8')).length*4)
assert(fs.existsSync('dist/.nojekyll'))
console.log('Statische Fassung gültig: '+refs.length+' Verweise, '+clips.length+' Clips in speech/'+pack)
