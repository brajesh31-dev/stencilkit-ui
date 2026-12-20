import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import {chromium} from 'playwright-core'
import {scope,umbrella,parts as mediaFree,packageName,tarballName as mediaFreeTarball} from './package-scope.mjs'

const archives=resolve(process.argv[2]??'dist/packages')
const full=process.argv[3]==='--full'
const manifest=full?JSON.parse(await readFile(join(archives,'pack-manifest.json'),'utf8')):null
const parts=full?manifest.slice(1).map(x=>x.name.slice((scope+'/stencilkit-').length)):mediaFree
if(full){
 assert.equal(parts.length,29)
 assert.deepEqual(parts.filter(p=>mediaFree.includes(p)),mediaFree)
 assert.equal(new Set(parts).size,29)
 const fixtureJson=JSON.parse(await readFile(join(archives,'stencilkit-ui-v1.1.0','registry.json'),'utf8'))
 assert.deepEqual(fixtureJson.items.map(o=>o.name.replace(/^stencilkit-ui-/, '')).sort(),[...parts].sort())
 for(const row of manifest){
  assert.equal(row.version,'1.1.0')
  assert.match(row.filename,/^brajesh31-dev-stencilkit-[a-z-]+-1\.1\.0\.tgz$/)
 }
}
const tarballName=full?name=>manifest.find(row=>row.name===scope+'/'+name).filename:mediaFreeTarball
const temp=await mkdtemp(join(tmpdir(),'stencilkit-packed-browser-'))
const fixture=(names,script)=>'<!doctype html><meta charset="utf-8">'+names.map(name=>'<stencilkit-ui-'+name+'></stencilkit-ui-'+name+'>').join('')+'<script type="module" src="'+script+'"></script>'
const bodies=new Map([['/',fixture(parts,'/umbrella/index.js')]])
const modules=new Map([['/umbrella/index.js',join(temp,'node_modules',scope,umbrella,'index.js')]])
for(const part of parts){
 const file=part+'.js'
 bodies.set('/single/'+part,fixture([part],'/component/'+file))
 modules.set('/umbrella/'+file,join(temp,'node_modules',scope,umbrella,file))
 modules.set('/component/'+file,join(temp,'node_modules',scope,packageName(part),file))
}
const server=createServer(async(req,res)=>{
 try{
  if(bodies.has(req.url)){res.setHeader('Content-Type','text/html; charset=UTF-8');res.end(bodies.get(req.url));return}
  if(modules.has(req.url)){res.setHeader('Content-Type','application/javascript; charset=UTF-8');res.end(await readFile(modules.get(req.url)));return}
  res.statusCode=req.url==='/favicon.ico'?204:404;res.end()
 }catch{res.statusCode=500;res.end()}
})
let browser
try{
 await writeFile(join(temp,'package.json'),'{"name":"packed-browser-fixture","private":true,"type":"module"}\n')
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...[umbrella,...parts].map(part=>join(archives,tarballName(packageName(part))))],{cwd:temp,stdio:'inherit',env:{...process.env,npm_config_cache:join(temp,'.npm')}})
 await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok)})
 const url='http://127.0.0.1:'+server.address().port
 browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{})
 const page=await browser.newPage({reducedMotion:'reduce'})
 if(full)await page.addInitScript(()=>{
  window.stencilkitAudioStarts=[]
  const original=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){
   window.stencilkitAudioStarts.push(this.buffer?.length??0)
   return original.apply(this,args)
  }
 })
 const errors=[]
 const external=[]
 page.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:'))external.push(r.url())})
 page.on('pageerror',e=>errors.push(e.message))
 const ready=name=>page.waitForFunction(name=>Boolean(document.querySelector('stencilkit-ui-'+name)?.shadowRoot&&customElements.get('stencilkit-ui-'+name)),name)
 await page.goto(url)
 for(const name of parts)await ready(name)
 assert.equal(await page.locator('stencilkit-ui-broadcast-slate').getByRole('radio',{name:'Preview',exact:true}).isChecked(),true)
 for(const name of parts){
  assert.equal((await page.goto(url+'/single/'+name)).status(),200)
  await ready(name)
  assert.deepEqual(await page.evaluate(names=>names.filter(part=>customElements.get('stencilkit-ui-'+part)),parts),[name])
 }
 if(full){
  await page.goto(url+'/single/mute')
  await ready('mute')
  const mute=page.locator('stencilkit-ui-mute')
  await mute.locator('button').first().click()
  assert.equal(await mute.evaluate(el=>el.value),true)
  await page.waitForFunction(()=>window.stencilkitAudioStarts.some(n=>n>32))
  await mute.locator('button').first().press('Space')
  assert.equal(await mute.evaluate(el=>el.value),false)
  await page.goto(url+'/single/queue')
  await ready('queue')
  const queue=page.locator('stencilkit-ui-queue')
  const track=queue.locator('.songHit0')
  for(const key of ['Space','ArrowDown','Enter'])await track.press(key)
  assert.deepEqual(await queue.evaluate(el=>el.value),[1,0,2])
 }
 assert.deepEqual(errors,[])
 assert.deepEqual(external,[])
 console.log('Browser installed umbrella and '+parts.length+' isolated component archives.')
}finally{
 await browser?.close()
 await new Promise(ok=>server.close(ok))
 await rm(temp,{recursive:true,force:true})
}
