import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { readFile } from 'node:fs/promises'

const engines={chromium,firefox,webkit}
const engine=process.argv[2]
const base=new URL(process.argv[3]??'http://127.0.0.1:8000/')
if(!engines[engine])throw new Error('Choose chromium, firefox, or webkit')
const {items}=JSON.parse(await readFile(new URL('../registry.json',import.meta.url),'utf8'))
const ids=items.map(item=>item.name)
assert.equal(ids.length,14)
const browser=await engines[engine].launch(process.env.CHROME&&engine==='chromium'?{executablePath:process.env.CHROME}:{})
try{
 const page=await browser.newPage({viewport:{width:320,height:680},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 for(const id of ids){
  const tag='stencilkit-ui-'+id
  const res=await page.goto(new URL(id+'/',base).href)
  assert.ok(res?.ok(),id+' demo failed to load')
  await page.waitForFunction(tag=>!!document.querySelector(tag)?.shadowRoot,tag)
  assert.ok(await page.locator(tag).isVisible(),id+' control not visible')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' exceeds 320px viewport')
  assert.deepEqual(errors,[],id+' emitted a page error')
 }
 const gallery=new URL('gallery/',base)
 const res=await page.goto(gallery.href)
 assert.ok(res?.ok())
 assert.equal(await page.locator('main article').count(),14)
 await page.waitForFunction(()=>!!document.querySelector('stencilkit-ui-assignee')?.shadowRoot)
 const cue=page.locator('stencilkit-ui-cue-light')
 await page.locator('#cue-light').scrollIntoViewIfNeeded()
 const first=cue.getByRole('radio',{name:/Standby/i})
 await first.press('ArrowRight')
 assert.equal(await cue.getByRole('radio',{name:/Ready/i}).isChecked(),true)
 const onAir=page.locator('stencilkit-ui-on-air')
 const button=onAir.getByRole('button',{name:'On air'})
 await page.locator('#on-air').scrollIntoViewIfNeeded()
 await button.press('Space')
 assert.equal(await button.getAttribute('aria-pressed'),'true')
 assert.deepEqual(errors,[])
 console.log(engine+': 14 demos and gallery smoke passed')
}finally{await browser.close()}
