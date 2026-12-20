import assert from 'node:assert/strict'
import {copyFile,mkdir,mkdtemp,readFile,readdir,realpath,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {basename,join,resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import {parts,scope,umbrella,version} from './package-scope.mjs'

const root=await realpath(new URL('..',import.meta.url))
const dest=resolve(process.argv[2]??join(root,'dist','packages'))
await mkdir(dest,{recursive:true})
const stage=await mkdtemp(join(tmpdir(),'stencilkit-source-'))
const name='stencilkit-media-free-v'+version
const out=join(stage,name)
const archive=join(dest,name+'.zip')
const expected=['README.md','LICENSE','index.html',...parts.flatMap(slug=>[slug+'/'+slug+'.js',slug+'/README.md'])]
const css='body{font-family:system-ui;background:#f5eedc;color:#261b16;margin:auto;padding:2rem;max-width:70rem}main{display:grid;gap:1.5rem}article{border-top:2px solid #2d211b;padding:1rem 0 2rem}h2{font-size:1.15rem;margin:0 0 .85rem}a{color:#87261c}'
const title=slug=>slug.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join(' ')
const scripts=parts.map(slug=>'<script defer src="./'+slug+'/'+slug+'.js"></script>').join('\n')
const cards=parts.map(slug=>'<article><h2>'+title(slug)+'</h2><stencilkit-ui-'+slug+'></stencilkit-ui-'+slug+'><p><a href="./'+slug+'/README.md">Component guide</a></p></article>').join('\n')

try{
 await mkdir(out)
 await copyFile(join(root,'LICENSE'),join(out,'LICENSE'))
 await writeFile(join(out,'README.md'),'# StencilKit UI: media-free source\n\nIncludes '+parts.length+' original components under MIT. Run `python3 -m http.server 8000` from this extracted folder and open `http://localhost:8000/`. The twelve older media-bearing demos stay in the live gallery and are not in this archive. The matching umbrella package name is `'+scope+'/'+umbrella+'`. See the top-level license and each component guide.\n')
 await writeFile(join(out,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Studio components · StencilKit</title><style>'+css+'</style>'+scripts+'<body><h1>StencilKit UI · Studio components</h1><p>Original media-free controls. The older archive art and audio are not included.</p><main>'+cards+'</main></body></html>\n')
 for(const slug of parts){
  assert.match(slug,/^[a-z][a-z-]+$/)
  await mkdir(join(out,slug))
  const source=join(root,slug,slug+'.js')
  const content=await readFile(source,'utf8')
  const media=content.replaceAll("document.createElementNS('http://www.w3.org/2000/svg',","document.createElementNS(SVG_NAMESPACE,")
  assert.ok(!/data:(?:audio|image|font)|@font-face|https?:\/\//i.test(media),slug+' has unapproved media')
  await copyFile(source,join(out,slug,slug+'.js'))
  await copyFile(join(root,slug,'README.md'),join(out,slug,'README.md'))
 }
 const walk=async(dir,prefix='')=>{
  const result=[]
  for(const entry of await readdir(dir,{withFileTypes:true})){
   const path=prefix+entry.name
   if(entry.isDirectory())result.push(...await walk(join(dir,entry.name),path+'/'))
   else {assert.ok(entry.isFile());result.push(path)}
  }
  return result.sort()
 }
 assert.deepEqual(await walk(out),expected.sort())
 const deterministicZip=[
  'import json,pathlib,sys,zipfile',
  'target,prefix,entries=sys.argv[1],sys.argv[2],json.loads(sys.argv[3])',
  'with zipfile.ZipFile(target,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:',
  ' for path in entries:',
  '  rel=prefix+"/"+path',
  '  info=zipfile.ZipInfo(rel,date_time=(2020,1,1,0,0,0))',
  '  info.external_attr=0o100644 << 16',
  '  z.writestr(info,pathlib.Path(rel).read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)'
 ].join('\n')
 execFileSync('python3',['-c',deterministicZip,archive,name,JSON.stringify(expected)],{cwd:stage})
 const result=execFileSync('python3',['-c',
  'import json,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); assert z.testzip() is None; print(json.dumps(sorted(n for n in z.namelist() if not n.endswith("/"))))',archive],{encoding:'utf8'})
 assert.deepEqual(JSON.parse(result),expected.map(path=>name+'/'+path))
 console.log('Verified '+basename(archive)+' ('+expected.length+' source files).')
}finally{await rm(stage,{recursive:true,force:true})}
