import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {copyFile,mkdir,readFile,readdir,writeFile} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {Script} from 'node:vm'
import {parts as simple,scope,umbrella,packageName} from './package-scope.mjs'
import {specs} from './spec.mjs'

export const version='1.1.0'
export const parts=[...simple,...specs.map(x=>x.id)]
export const tarballName=name=>scope.slice(1)+'-'+name+'-'+version+'.tgz'

const root=fileURLToPath(new URL('../',import.meta.url))
const [candidate,audio,dest]=process.argv.slice(2).map(x=>resolve(x))
assert.ok(candidate&&audio&&dest&&!dest.startsWith(root))
assert.equal(new Set(parts).size,29)
await mkdir(dest,{recursive:false})
const source=join(dest,'stencilkit-ui-v'+version)
await mkdir(source)
const notes=await readFile(join(root,'LICENSE'),'utf8')
const fontFiles=['anton-OFL.txt','archivoblack-OFL.txt']
const provenance=JSON.parse(await readFile(join(audio,'AUDIO-PROVENANCE.json'),'utf8'))
assert.equal(provenance.archive_sha256,'2f7e2036e35e983fd9459a805d25f96bb95d169edf07368d70253810abf13207')
assert.equal(provenance.license,'CC0-1.0')
const hashes=JSON.parse(await readFile(join(audio,'sha256.json'),'utf8'))
const old=JSON.parse(await readFile(join(root,'tools/audio.json'),'utf8'))
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const cueFile=JSON.parse(await readFile(join(audio,'cues.json'),'utf8'))

const assets=new Map()
const docs=new Map()
for(const part of parts){
 const legacy=specs.find(x=>x.id===part)
 const file=part+'.js'
 let code=await readFile(join(legacy?candidate:root,part,file),'utf8')
 if(legacy){
  const marker='// Original oscillator/noise cue candidate; visual provenance still needs review.'
  assert.equal(code.split(marker).length,2)
  code=code.replace(marker,'// Download edition audio: Kenney UI Audio (CC0-1.0). See notices and provenance.')
  const cues=JSON.parse(code.match(/^const samples=(.*)$/m)[1])
  assert.deepEqual(Object.keys(cues).sort(),[...new Set(legacy.sounds)].sort())
  for(const [k,b64] of Object.entries(cues)){
   assert.equal(b64,cueFile[k]);assert.equal(hash(Buffer.from(b64,'base64')),hashes[k]);assert.notEqual(hashes[k],old[k])
  }
  const images=JSON.parse(code.match(/^const images=(.*)$/m)[1])
  for(const key of legacy.assets){
   const data=images[key].match(/^data:image\/webp;base64,(.+)$/)[1]
   assert.deepEqual(Buffer.from(data,'base64'),await readFile(join(root,'assets',key+'.webp')))
  }
  if(part==='queue'){
   const beat=Buffer.from(images.beat.match(/^data:audio\/wav;base64,(.+)$/)[1],'base64')
   const full=await readFile(join(audio,'beat.wav'));assert.equal(hash(full),hashes['beat.wav'])
   assert.deepEqual(beat.subarray(44),full.subarray(44,beat.length))
   assert.notEqual(hash(beat.subarray(44)),hash((await readFile(join(root,'sounds/beat.wav'))).subarray(44,beat.length)))
  }
  assert.doesNotMatch(code,/elevenlabs|eleven-public-cdn/i)
  if(!['scratch','queue'].includes(part))assert.doesNotMatch(code,/data:audio\//)
 }else{
  assert.doesNotMatch(code,/data:(?:audio|image|font)|@font-face|elevenlabs/i)
 }
 new Script(code,{filename:file})
 assets.set(part,code)
 // Legacy guides describe the live edition’s recordings. Do not relabel recordings
 // that are not shipped here, or drop their attribution from the live source.
 const guide=legacy?'# '+legacy.name+'\n\n'+legacy.hint+'\n\n'+legacy.use+'\n\n'+legacy.motion+'\n\nUse `<'+legacy.tag+'>` with the matching component script or npm export. The download edition uses licensed CC0 replacement audio and preserves the original interaction.\n':await readFile(join(root,part,'README.md'),'utf8')
 docs.set(part,guide)
 await mkdir(join(source,part))
 await writeFile(join(source,part,file),code)
 await writeFile(join(source,part,'README.md'),guide)
}
const notice='# StencilKit UI download edition\n\nMIT covers project code. Original StencilKit artwork is by Brajesh Kumar. Embedded Anton and Archivo Black fonts are under SIL OFL 1.1; see their license texts. Download cues are adapted from [Kenney UI Audio](https://kenney.nl/assets/ui-audio), CC0 1.0; see the included original notice and per-file provenance. The audio in this download edition differs from the existing online demos. No ElevenLabs samples are included in these archives.\n'
const mediaFiles=['THIRD_PARTY_NOTICES.md','KENNEY-CC0.txt','AUDIO-PROVENANCE.json',...fontFiles]
const media=async dir=>{
 await writeFile(join(dir,'THIRD_PARTY_NOTICES.md'),notice)
 for(const f of fontFiles)await copyFile(join(root,'fonts',f),join(dir,f))
 for(const f of ['KENNEY-CC0.txt','AUDIO-PROVENANCE.json'])await copyFile(join(audio,f),join(dir,f))
}
await media(source)
await writeFile(join(source,'LICENSE'),notes)
const readme='# StencilKit UI v'+version+'\n\n'+parts.length+' radio-studio Web Components. Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000/. Install the full kit with `npm i '+scope+'/'+umbrella+'` or install a single control using its `'+scope+'/stencilkit-<component>` package. Import the full package or its named component in browser application code.\n\nSee [media and license details](THIRD_PARTY_NOTICES.md).\n'
await writeFile(join(source,'README.md'),readme)
const page=(names,scripts)=>'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>StencilKit UI</title><style>body{font:16px/1.55 system-ui;margin:2rem auto;max-width:70rem;padding:0 1rem;background:#f5eedc;color:#241912}article{border-top:2px solid #35231a;padding:1rem 0 2rem}h2{font-size:1.12rem;text-transform:capitalize}</style><body><h1>StencilKit UI</h1><p>29 studio controls · Download edition with CC0 audio</p>'+names.map(p=>'<article><h2>'+p.replaceAll('-',' ')+'</h2><stencilkit-ui-'+p+'></stencilkit-ui-'+p+'></article>').join('')+scripts+'</body></html>\n'
await writeFile(join(source,'index.html'),page(parts,parts.map(p=>'<script defer src="./'+p+'/'+p+'.js"></script>').join('')))
const registry={...JSON.parse(await readFile(join(root,'registry.json'),'utf8'))}
assert.deepEqual(registry.items.map(i=>i.name.replace(/^stencilkit-ui-/, '')).sort(),[...parts].sort())
for(const item of registry.items){
 const part=item.name.replace(/^stencilkit-ui-/, '')
 await writeFile(join(source,part+'.json'),JSON.stringify({...item,files:[{path:part+'/'+part+'.js',type:'registry:file',target:part+'/'+part+'.js',content:assets.get(part)}]},null,2)+'\n')
}
await writeFile(join(source,'registry.json'),JSON.stringify(registry,null,2)+'\n')
const records=[]
for(const part of [umbrella,...parts]){
 const all=part===umbrella
 const name=packageName(part)
 const dir=join(dest,'pack-'+name)
 await mkdir(dir)
 const included=all?parts:[part]
 const files=included.map(p=>p+'.js')
 const withMedia=all||!simple.includes(part)
 for(const p of included)await writeFile(join(dir,p+'.js'),assets.get(p))
 const exports=Object.fromEntries(included.map(p=>['./'+p,'./'+p+'.js']))
 exports['.']=all?'./index.js':'./'+part+'.js'
 if(all){files.push('index.js');await writeFile(join(dir,'index.js'),included.map(p=>"import './"+p+".js';").join('\n')+'\n')}
 if(withMedia){await media(dir);files.push(...mediaFiles)}
 await writeFile(join(dir,'LICENSE'),notes)
 await writeFile(join(dir,'README.md'),all?readme:docs.get(part))
 await writeFile(join(dir,'package.json'),JSON.stringify({
  name:scope+'/'+name,version,type:'module',
  description:all?'29 StencilKit radio studio controls.':'StencilKit studio control: '+part,
  repository:{type:'git',url:'git+https://github.com/brajesh31-dev/stencilkit-ui.git'},
  license:withMedia?'MIT AND OFL-1.1 AND CC0-1.0':'MIT',files,exports,sideEffects:true,publishConfig:{access:'public'}
 },null,2)+'\n')
 const [pack]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination',dest],{cwd:dir,encoding:'utf8',env:{...process.env,npm_config_update_notifier:'false'}}))
 assert.equal(pack.name,scope+'/'+name);assert.equal(pack.version,version);assert.equal(pack.filename,tarballName(name))
 assert.deepEqual(pack.files.map(f=>f.path).sort(),[...files,'package.json','README.md','LICENSE'].sort())
 const content=await readFile(join(dest,pack.filename))
 assert.equal(pack.integrity,'sha512-'+createHash('sha512').update(content).digest('base64'))
 records.push({name:pack.name,version,filename:pack.filename,integrity:pack.integrity,size:pack.size,files:pack.files.map(f=>f.path).sort()})
}
await writeFile(join(dest,'pack-manifest.json'),JSON.stringify(records,null,2)+'\n')
const entries=await readdir(source,{recursive:true,withFileTypes:true})
const expected=3+mediaFiles.length+parts.length*3+1
assert.equal(entries.filter(x=>x.isFile()).length,expected)
const zip=source+'.zip'
execFileSync('python3',['-c',[
 'import pathlib,sys,zipfile',
 'root=pathlib.Path(sys.argv[1])',
 'with zipfile.ZipFile(sys.argv[2],"w",compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:',
 ' for path in sorted(p for p in root.rglob("*") if p.is_file()):',
 '  info=zipfile.ZipInfo(root.name+"/"+path.relative_to(root).as_posix(),(2020,1,1,0,0,0))',
 '  info.external_attr=0o100644 << 16',
 '  z.writestr(info,path.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)',
 'with zipfile.ZipFile(sys.argv[2]) as z: assert z.testzip() is None'
].join('\n'),source,zip])
console.log('Verified '+records.length+' packages and '+expected+' clean browser-ready source files.')
