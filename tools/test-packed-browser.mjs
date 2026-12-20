import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import {chromium} from 'playwright-core'
import {scope,umbrella,parts,packageName,tarballName} from './package-scope.mjs'

const archives=resolve(process.argv[2]??'dist/packages')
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
 const errors=[]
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
 assert.deepEqual(errors,[])
 console.log('Browser installed umbrella and '+parts.length+' isolated component archives.')
}finally{
 await browser?.close()
 await new Promise(ok=>server.close(ok))
 await rm(temp,{recursive:true,force:true})
}
