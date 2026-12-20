// Baut die statische Fassung für GitHub Pages nach dist/.
// Ergebnis: index.html, Skripte, Styles und je Sprachtext vier WebM/Opus-Clips unter speech/<pack>/<nummer>.webm
const fs=require('node:fs'),crypto=require('node:crypto')
const assets=Object.fromEntries(fs.readdirSync('src').map(n=>[n,fs.readFileSync('src/'+n,'utf8')]))
const lines=JSON.parse(fs.readFileSync('audio/lines.json','utf8'))
const audio=JSON.parse(fs.readFileSync('audio/clips.json','utf8'))
if(new Set(lines).size!==lines.length||audio.length!==4*lines.length||
   audio.some(s=>!s.startsWith('GkXf')||s.length<500))throw Error('Unvollständiges Sprachpaket')
const pack=crypto.createHash('sha256').update(JSON.stringify([lines,audio])).digest('hex').slice(0,12)
assets['app.js']='const voicePack='+JSON.stringify({pack,lines})+';\n'+assets['app.js']
for(const [name,data] of Object.entries(assets))if(name.endsWith('.js'))new Function(data)
// Kurzer Versionsanhang an Skripten und Styles, damit Safari nach einer Aktualisierung keine alten Dateien mischt.
const build=crypto.createHash('sha256').update(JSON.stringify(assets)).digest('hex').slice(0,10)
assets['index.html']=assets['index.html'].replace(/(src|href)="([a-z]+\.(?:js|css))"/g,(m,a,f)=>a+'="'+f+'?v='+build+'"')
// Offline-Modus (seit Version 41): sw.js bekommt Build, Sprachpaket und die Liste aller App-Dateien dieser Fassung.
// Neue Build-Kennung = neuer Service Worker, der die alten Dateien ersetzt. Die Stimmen lädt offline.js nach.
const icons=fs.readdirSync('icons').map(n=>'icons/'+n)
const files=['index.html',...Object.keys(assets).filter(n=>/\.(js|css)$/.test(n)&&n!=='sw.js'&&assets['index.html'].includes(n+'?v='+build)).map(n=>n+'?v='+build),
 ...Object.keys(assets).filter(n=>/\.(webmanifest|svg)$/.test(n)),...icons]
const swHead="const BUILD='dev',PACK='dev',FILES=[]",buildHead="const appBuild='dev'"
if(!assets['sw.js'].includes(swHead)||!assets['offline.js'].includes(buildHead))throw Error('Offline-Dateien ohne Platzhalter')
assets['sw.js']=assets['sw.js'].replace(swHead,'const BUILD='+JSON.stringify(build)+',PACK='+JSON.stringify(pack)+',FILES='+JSON.stringify(files))
assets['offline.js']=assets['offline.js'].replace(buildHead,'const appBuild='+JSON.stringify(build))
fs.rmSync('dist',{recursive:true,force:true})
fs.mkdirSync('dist/speech/'+pack,{recursive:true})
for(const [name,data] of Object.entries(assets))fs.writeFileSync('dist/'+name,data)
audio.forEach((clip,i)=>fs.writeFileSync('dist/speech/'+pack+'/'+i+'.webm',Buffer.from(clip,'base64')))
// App-Icons (Home-Bildschirm, Favicon) als Binärdateien unverändert übernehmen.
fs.cpSync('icons','dist/icons',{recursive:true})
fs.writeFileSync('dist/.nojekyll','')
console.log('dist gebaut: '+Object.keys(assets).length+' Dateien, '+audio.length+' Clips, Sprachpaket '+pack+', Build '+build)
