import { mkdir, readFile, writeFile, copyFile, realpath } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { scope, umbrella, version, parts, packageName } from './package-scope.mjs'

const root=await realpath(new URL('..',import.meta.url))
const output=resolve(process.argv[2]??join(root,'dist','packages'))
await mkdir(output,{recursive:true})
const repository={type:'git',url:'git+https://github.com/brajesh31-dev/stencilkit-ui.git'}
const license='MIT'
const records=[]

for(const slug of [umbrella,...parts]){
 const isUmbrella=slug===umbrella
 const name=packageName(slug)
 const dir=join(output,name)
 await mkdir(dir,{recursive:true})
 const included=isUmbrella?parts:[slug]
 const files=[]
 for(const part of included){
  const script=part+'.js'
  const data=await readFile(join(root,part,script),'utf8')
  const sourceForMediaCheck=data.replaceAll("document.createElementNS('http://www.w3.org/2000/svg',","document.createElementNS(SVG_NAMESPACE,")
  if(/data:(?:audio|image|font)|@font-face|https?:\/\//i.test(sourceForMediaCheck))throw new Error('Unexpected embedded or remote media in '+part)
  await writeFile(join(dir,script),data)
  files.push(script)
 }
 const exports=Object.fromEntries(included.map(part=>['./'+part,'./'+part+'.js']))
 exports['.']=isUmbrella?'./index.js':'./'+slug+'.js'
 if(isUmbrella){
  await writeFile(join(dir,'index.js'),included.map(part=>"import './"+part+".js';").join('\n')+'\n')
  files.push('index.js')
 }
 await copyFile(join(root,'LICENSE'),join(dir,'LICENSE'))
 await writeFile(join(dir,'README.md'),isUmbrella?'# StencilKit UI\n\nMedia-free release candidate. Includes '+parts.length+' original controls. Import `@brajesh31-dev/stencilkit-ui` in browser application code. The original twelve demos are not included in this candidate.\n':await readFile(join(root,slug,'README.md'),'utf8'))
 await writeFile(join(dir,'package.json'),JSON.stringify({name:scope+'/'+name,version,type:'module',description:isUmbrella?'Media-free Web Components for a radio studio.':('StencilKit studio control: '+slug),repository,license,files,exports,sideEffects:true,publishConfig:{access:'public'}},null,2)+'\n')
 const [packed]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination',output],{cwd:dir,encoding:'utf8',env:{...process.env,npm_config_update_notifier:'false'}}))
 const actual=packed.files.map(entry=>entry.path).sort()
 const expected=[...files,'README.md','LICENSE','package.json'].sort()
 if(JSON.stringify(actual)!==JSON.stringify(expected)||packed.name!==scope+'/'+name||packed.version!==version)throw new Error('Unexpected npm package contents: '+packed.name)
 records.push({name:packed.name,version,filename:packed.filename,integrity:packed.integrity,size:packed.size,files:actual})
}
await writeFile(join(output,'pack-manifest.json'),JSON.stringify(records,null,2)+'\n')
console.log(JSON.stringify(records,null,2))
