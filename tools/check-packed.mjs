import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { scope, umbrella, version, parts, packageName, tarballName, specs } from './package-scope.mjs'

const root=await realpath(new URL('..',import.meta.url))
const archives=resolve(process.argv[2]??join(root,'dist','packages'))
const packages=JSON.parse(await readFile(join(archives,'pack-manifest.json'),'utf8'))
const names=[umbrella,...parts].map(packageName)
assert.deepEqual(packages.map(p=>p.name),names.map(name=>scope+'/'+name))
assert.equal(packages.length,names.length)
for(let i=0;i<names.length;i++){
 const candidate=packages[i]
 assert.equal(candidate.version,version)
 assert.equal(candidate.filename,tarballName(names[i]))
 const bytes=await readFile(join(archives,candidate.filename))
 assert.equal(bytes.length,candidate.size)
 assert.equal('sha512-'+createHash('sha512').update(bytes).digest('base64'),candidate.integrity)
 const allowed=i===0?['index.js',...parts.map(p=>p+'.js')]:[parts[i-1]+'.js']
 assert.deepEqual(candidate.files,[...allowed,'README.md','LICENSE','package.json'].sort())
}

const fixture=await mkdtemp(join(tmpdir(),'stencilkit-install-'))
try{
 await mkdir(join(fixture,'.npm'))
 await writeFile(join(fixture,'package.json'),'{"name":"stencilkit-test","version":"1.0.0","private":true,"type":"module"}\n')
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...packages.map(item=>join(archives,item.filename))],{cwd:fixture,stdio:'inherit',env:{...process.env,npm_config_cache:join(fixture,'.npm')}})
 await writeFile(join(fixture,'resolve.mjs'),`import {access} from 'node:fs/promises';
for (const specifier of ${JSON.stringify(specs)}) {
 await access(new URL(import.meta.resolve(specifier))); console.log('Resolved '+specifier);
}`)
 execFileSync(process.execPath,['resolve.mjs'],{cwd:fixture,stdio:'inherit'})
}finally{await rm(fixture,{recursive:true,force:true})}
