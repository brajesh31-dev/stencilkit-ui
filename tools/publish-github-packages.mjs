import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {scope,umbrella,parts as baseParts,version as baseVersion,packageName,tarballName as baseTarballName} from './package-scope.mjs'
import {specs} from './spec.mjs'

const registry='https://npm.pkg.github.com'
const candidate=resolve(process.argv[2]??'dist/packages')
const verified=JSON.parse(await readFile(join(candidate,'pack-manifest.json'),'utf8'))
const full=process.argv[3]==='--full'
const parts=full?[...baseParts,...specs.map(x=>x.id)]:baseParts
const version=full?'1.1.0':baseVersion
const tarballName=full?name=>scope.slice(1)+'-'+name+'-'+version+'.tgz':baseTarballName
const names=[umbrella,...parts].map(packageName)
assert.equal(process.env.GITHUB_REPOSITORY,'brajesh31-dev/stencilkit-ui')
assert.equal(process.env.GITHUB_REF,'refs/heads/main')
assert.ok(process.env.NODE_AUTH_TOKEN,'GitHub Actions package authorization required')
assert.deepEqual(verified.map(p=>[p.name,p.version,p.filename]),names.map(name=>[scope+'/'+name,version,tarballName(name)]))

const npm=(args,quiet=false)=>spawnSync('npm',[...args,'--registry='+registry,'--ignore-scripts','--fetch-retries=1'],{
 encoding:'utf8',stdio:quiet?['ignore','pipe','pipe']:['ignore','inherit','inherit']
})
function status(p){
 const r=npm(['view',p.name+'@'+p.version,'dist.integrity','--json'],true)
 if(r.error)throw r.error
 if(r.status===0){
  assert.equal(JSON.parse(r.stdout),p.integrity,'Registry artifact differs; do not replace '+p.name+'@'+p.version)
  return 'already-exact'
 }
 let code
 try{code=JSON.parse(r.stdout).error?.code}catch{}
 if(code==='E404'||(r.stderr??'').includes('npm error code E404'))return 'missing'
 throw Error('Registry did not confirm availability for '+p.name+'@'+p.version+' (exit '+r.status+')')
}
const plan=verified.map(p=>[p,status(p)])
for(const [p,s] of plan){
 console.log(p.name+'@'+p.version+': '+s)
 if(s==='missing'){
  assert.equal('sha512-'+createHash('sha512').update(await readFile(join(candidate,p.filename))).digest('base64'),p.integrity)
  const r=npm(['publish',join(candidate,p.filename)])
  assert.equal(r.status,0,'GitHub registry publish did not complete for '+p.name)
  for(let i=0;i<4;i++){
   if(status(p)==='already-exact')break
   if(i===3)throw Error('Published artifact not yet verified: '+p.name)
   await new Promise(resolve=>setTimeout(resolve,3000))
  }
 }
}
console.log('Verified exact GitHub registry versions for '+verified.length+' packages. No npmjs.com operation.')
