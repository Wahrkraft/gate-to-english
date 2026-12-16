const fs=require('node:fs')
const assets=Object.fromEntries(fs.readdirSync('src').map(n=>['/'+n,fs.readFileSync('src/'+n,'utf8')]))
const lines=JSON.parse(fs.readFileSync('audio/lines.json','utf8'))
const audio=JSON.parse(fs.readFileSync('audio/clips.json','utf8'))
if(new Set(lines).size!==lines.length||audio.length!==4*lines.length||
   audio.some(s=>!s.startsWith('GkXf')||s.length<500))throw Error('Unvollständiges Sprachpaket')
// Store repeated WebM block fields separately so gzip can compress them efficiently.
function encodeClip(s){
 const b=Buffer.from(s,'base64'), cluster=b.indexOf(Buffer.from('1f43b675','hex'))
 if(cluster<0)throw Error('Missing audio cluster')
 const heads=[],frames=[],gaps=[],times=[]
 let from=cluster
 for(let i=cluster;i+7<b.length;i++){
  if(b[i]!==163||b[i+1]<128||b[i+2]!==129||b[i+5]!==128)continue
  const end=i+2+(b[i+1]&127)
  if(end<=i+6||end>b.length||i-from>65535)continue
  heads.push(b[i+1]);gaps.push((i-from)>>8,(i-from)&255);times.push(b[i+3],b[i+4])
  frames.push(b.subarray(from,i),b.subarray(i+6,end))
  from=end;i=end-1
 }
 frames.push(b.subarray(from))
 return [Buffer.concat(frames).toString('base64'),Buffer.from([...heads,...gaps,...times]).toString('base64'),b.subarray(0,cluster).toString('base64')]
}
const encoded=audio.map(encodeClip)
const column=i=>JSON.stringify(encoded.map(row=>row[i]))
const pack=require('node:crypto').createHash('sha256').update(JSON.stringify([lines,audio])).digest('hex').slice(0,12)
assets['/app.js']='const voicePack='+JSON.stringify({pack,lines})+';\n'+assets['/app.js']
for(const [path,data] of Object.entries(assets))if(path.endsWith('.js'))new Function(data)
fs.mkdirSync('dist/server',{recursive:true})
fs.cpSync('drizzle','dist/drizzle',{recursive:true})
fs.cpSync('.openai','dist/.openai',{recursive:true})
fs.writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\nconst packPath="/speech/'+pack+'/", clips='+column(0)+',blocks='+column(1)+',webmHeaders='+column(2)+';\n'+fs.readFileSync('worker/index.js','utf8'))
