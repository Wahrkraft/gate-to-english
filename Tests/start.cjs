const fs = require('node:fs'), path = require('node:path'), os = require('node:os')
const {execFileSync} = require('node:child_process')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'app-test-'))
try {
  fs.cpSync(path.join(__dirname, '../App'), tmp, {recursive:true})
  fs.rmSync(path.join(tmp,'dist'), {recursive:true, force:true})
  fs.copyFileSync(path.join(__dirname,'inhalt-v21.json'), path.join(tmp,'inhalt-v21.json'))
  const checks = ['build.cjs', 'scripts/validate-artifact.mjs', 'scripts/cloud-test.mjs', 'scripts/voices-test.mjs', 'pruefung.cjs', 'fortsetzen.cjs', 'inhalt.cjs']
  for (const file of checks) {
    if (fs.existsSync(path.join(__dirname,file))) fs.copyFileSync(path.join(__dirname,file),path.join(tmp,file))
    console.log(file)
    execFileSync(process.execPath,[file],{cwd:tmp,stdio:'inherit'})
  }
  console.log('Alle Prüfungen bestanden.')
} finally {
  fs.rmSync(tmp,{recursive:true,force:true})
}
