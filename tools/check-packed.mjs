import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'

const root=await realpath(new URL('..',import.meta.url))
const archives=resolve(process.argv[2]??join(root,'dist','packages'))
const packages=JSON.parse(await readFile(join(archives,'pack-manifest.json'),'utf8'))
const alpha=/^brajesh31-dev-stencilkit-(?:ui|on-air|cue-light)-1\.0\.0\.tgz$/
assert.equal(packages.length,3)
assert.equal(new Set(packages.map(item=>item.filename)).size,3)
assert.ok(packages.every(item=>alpha.test(item.filename)))

const fixture=await mkdtemp(join(tmpdir(),'stencilkit-install-'))
try{
 await mkdir(join(fixture,'.npm'))
 await writeFile(join(fixture,'package.json'),'{"name":"stencilkit-test","version":"1.0.0","private":true,"type":"module"}\n')
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...packages.map(item=>join(archives,item.filename))],{cwd:fixture,stdio:'inherit',env:{...process.env,npm_config_cache:join(fixture,'.npm')}})
 await writeFile(join(fixture,'resolve.mjs'),`import {access} from 'node:fs/promises';
for (const specifier of ['@brajesh31-dev/stencilkit-ui','@brajesh31-dev/stencilkit-ui/on-air','@brajesh31-dev/stencilkit-ui/cue-light','@brajesh31-dev/stencilkit-on-air','@brajesh31-dev/stencilkit-cue-light']) {
 await access(new URL(import.meta.resolve(specifier))); console.log('Resolved '+specifier);
}`)
 execFileSync(process.execPath,['resolve.mjs'],{cwd:fixture,stdio:'inherit'})
}finally{await rm(fixture,{recursive:true,force:true})}
