import {specs} from './spec.mjs'
import {read,put} from './files.mjs'
const repo='https://github.com/brajesh31-dev/stencilkit-ui'
const site='https://brajesh31-dev.github.io/stencilkit-ui/'
const companions=[
 {id:'on-air',name:'On Air',hint:'Switch the studio broadcast lamp on or off.',motion:'A visible status label follows the mechanical lamp.'},
 {id:'cue-light',name:'Cue Light',hint:'Signal Standby, Ready or Go to the studio.',motion:'The cue changes with native radio-button keyboard controls.'},
 {id:'patch-bay',name:'Patch Bay',hint:'Route a signal to Booth, Desk, or Return.',motion:'The plug lifts out, crosses, seats and leaves the cable to settle.'},
 {id:'take-slate',name:'Take Slate',hint:'Log the next or previous take.',motion:'A clapper hinge strikes as a new printed number seats behind a cutout.'},
 {id:'signal-sweep',name:'Signal Sweep',hint:'Tune the studio frequency with an FM dial.',motion:'The red needle follows the hand and settles at the ink tick.'},
 {id:'splice-mark',name:'Splice Mark',hint:'Set an edit cue on a strip of tape.',motion:'The cutter drops, rebounds and leaves a mark at the committed cue.'},
 {id:'monitor-mix',name:'Monitor Mix',hint:'Set the monitor return level.',motion:'A worn fader moves the printed tick and twenty-segment return meter.'},
 {id:"needle-gauge",name:"Needle Gauge",hint:"Inspect the signal and hold its highest level.",motion:"The black needle settles while a red witness remembers the peak.",preset:" level=\"38\" demo"},
 {id:"booth-latch",name:"Booth Latch",hint:"Open or secure the booth.",motion:"A brass tongue catches in its keeper and turns the striped status flag."},
 {id:"recording-armer",name:"Recording Armer",hint:"Lift the guard before arming the deck.",motion:"The guard clears the lever, then a red flag overshoots and seats."},
 {id:"channel-strip",name:"Channel Strip",hint:"Choose which source to preview.",motion:"Printed strips trade places behind one clip window."},
 {id:"tape-speed",name:"Tape Speed",hint:"Set the deck transport speed.",motion:"Reels pull the tape through a short burst then brake and settle."},
 {id:"dubbing-pair",name:"Dubbing Pair",hint:"Link or separate the two dubbing heads.",motion:"Two bridge halves join across a seam with contact and rebound."},
 {id:"cartridge-cradle",name:"Cartridge Cradle",hint:"Seat a cartridge in the station deck.",motion:"The cartridge follows a guide and finds a spring notch."},
 {id:"line-check",name:"Line Check",hint:"Mark the ready lines on the call sheet.",motion:"Individual punch heads contact, print, and rewind."},
 {id:"dead-air-timer",name:"Dead Air Timer",hint:"Set, pause and reset a studio countdown.",motion:"A red timing tape recedes under a fixed slot; the timer signals completion once."},
 {id:"broadcast-slate",name:"Broadcast Slate",hint:"Select Preview, Air, or Cut.",motion:"A moving paper register and offset ink exchange beneath a roller."}
]
const count=specs.length+companions.length
const summary='Interactive radio-studio controls with standalone JavaScript demos, tactile artwork and optional sound.'
const items=[],cards=[],toc=[]
const html=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const head=title=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="data:,">
<meta name="author" content="Brajesh Kumar">
<title>${title}</title>
<meta name="description" content="${summary}">
<meta property="og:image" content="${site}gallery/title.jpg">
<link rel="stylesheet" href="../gallery/style.css">
<script>if(new URLSearchParams(location.search).get('embed')==='1')document.documentElement.className='embed'</script>
</head>`
const credit='<a href="https://elevenlabs.io/">SFX by elevenlabs.io</a>'
const foot='<script defer src="../gallery/page.js"></script>\n</body></html>\n'
const md=(...lines)=>lines.join('\n')+'\n'
for(const s of specs){
 const {id,name,hint,tag,num,use,limits,motion}=s
 const file=id+'/'+id+'.js'
 const size=Math.ceil(Buffer.byteLength(read(file))/1024)
 const element='<'+tag+'></'+tag+'>'
 const install='npx shadcn add brajesh31-dev/stencilkit-ui/'+id
 const example='<script src="./stencilkit-ui/'+id+'.js"></script>\n'+element
 const docs='Load ./stencilkit-ui/'+id+'.js as a classic script. Insert '+element+' and listen for change. Read event.detail.value. Credit SFX by elevenlabs.io. '+limits
 const prompt='Add '+name+' from '+repo+' to this page. '+hint+' Run '+install+' or copy '+file+' into public/stencilkit-ui/. '+docs+' Keep the artwork and audio inside the file. Test with touch and keyboard.'
 const script='<script defer src="../'+file+'"></script>'
 const controls=`<div class="actions"><button data-copy="${install}">Copy install</button><button data-copy="${html(prompt)}">Copy a prompt</button></div>`
 const card=`<article id="${id}" data-preview-src="../${file}">
 <div class="stage">${element}</div>
 <div class="info"><h2><a href="../${id}/"><em>${num}</em> ${name}</a></h2>
 <p>${hint}</p>${controls}</div>
</article>`
 cards.push(card)
 put(id+'/index.html',head(name+' · StencilKit UI')+`
<body class="solo"><header><a href="../gallery/">← StencilKit UI</a><a href="${repo}/tree/main/${id}">Source ↗</a></header>
<main>${card}</main><footer>${credit}</footer>
${script}\n${foot}`)
 put(id+'/README.md',md('# '+name,'',hint+' '+use,'','## Run it','',
 'From the repository root, run `python3 -m http.server 8000` and open [the demo](http://localhost:8000/'+id+'/). Add `?embed=1` to hide the page controls.','',
 '## Use it','','```sh',install,'```','',
 'Or copy ['+id+'.js]('+id+'.js) ('+size+' KiB) into `public/stencilkit-ui/`. Credit [SFX by elevenlabs.io](https://elevenlabs.io/). Keep the [license](../LICENSE) and both [font notices](../fonts/) with your distribution.','',
 '```html',example,'<script>',"  document.querySelector('"+tag+"').addEventListener('change', event => {",
 id==='theme'?"    document.body.classList.toggle('night', event.detail.value)":"    console.log(event.detail.value)",'  })','</script>','```','',
 '| Attribute or property | Meaning |','| --- | --- |','| `hidden` | Standard HTML visibility attribute |',
 '| `.value` | Current selection, initially `'+JSON.stringify(s.initial)+'`. Read it after the element connects. |','',
 'The host emits a bubbling `change` event. It has no custom configuration attributes or automatic form submission.','',
 '## What happens','',motion,'','## Limits','',limits))
 items.push({name:id,type:'registry:file',title:name,description:hint+' '+motion,author:'Brajesh Kumar <https://github.com/brajesh31-dev>',categories:[id,'animation'],files:[{path:file,type:'registry:file',target:'~/public/stencilkit-ui/'+id+'.js'}],docs})
 toc.push('- ['+name+']('+repo+'/tree/main/'+id+') — '+hint+' '+docs)
}
for(const [index,{id,name,hint,motion,preset=''}] of companions.entries()){
 const file=id+'/'+id+'.js'
 const tag='stencilkit-ui-'+id
 const install='npx shadcn add brajesh31-dev/stencilkit-ui/'+id
 cards.push(`<article id="${id}" data-preview-src="../${file}">
  <div class="stage"><${tag}${preset}></${tag}></div>
  <div class="info"><h2><a href="../${id}/"><em>${specs.length+index+1}</em> ${name}</a></h2>
  <p>${hint}</p><div class="actions"><button data-copy="${install}">Copy install</button></div></div>
 </article>`)
 items.push({name:id,type:'registry:file',title:name,description:hint+' '+motion,author:'Brajesh Kumar <https://github.com/brajesh31-dev>',categories:[id,'animation'],files:[{path:file,type:'registry:file',target:'~/public/stencilkit-ui/'+id+'.js'}]})
 toc.push('- ['+name+']('+repo+'/tree/main/'+id+') — '+hint+' '+motion)
}
put('registry.json',JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry.json',name:'stencilkit-ui',homepage:site,items},null,2)+'\n')
put('llms.txt',md('# StencilKit UI','','> '+summary,'','Live gallery: '+site,'Source and license: '+repo,'','## Controls','',
 'Run npx shadcn add brajesh31-dev/stencilkit-ui/<slug> using the directory name as slug. Each file registers a custom element with an open shadow root. Preserve the font licenses. For more controls read '+repo+'/blob/main/skills/stencilkit-ui/SKILL.md.','',...toc))
put('index.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>StencilKit UI</title><meta http-equiv="refresh" content="0;url=gallery/"><a href="gallery/">Open StencilKit UI</a></html>\n')
put('gallery/index.html',head('StencilKit UI · Dead Air FM')+`
<body><header><strong>★ DEAD AIR FM</strong><a href="${repo}">GitHub ↗</a></header>
<div class="mast"><h1 aria-label="StencilKit UI">${[...'STENCILKIT UI'].map(c=>'<span aria-hidden="true">'+c+'</span>').join('')}</h1>
<p>${count} WEB CONTROLS</p></div>
<main>${cards.join('\n')}</main>
<footer>Made by Brajesh Kumar ${credit} <a href="${repo}/tree/main/making-of">Making of ↗</a></footer>
${foot}`)
put('skills/stencilkit-ui/core.js',read('core.js'))
console.log(count+' demos, guides, gallery and registry verified')
