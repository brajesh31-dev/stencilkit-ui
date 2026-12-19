document.addEventListener('change',e=>{
 if(e.target.localName==='stencilkit-ui-theme')document.body.classList.toggle('night',e.detail.value)
})
for(const button of document.querySelectorAll('[data-copy]')){
 const label=button.textContent
 let timer
 button.addEventListener('click',async()=>{
  const text=button.dataset.copy
  button.parentNode.querySelector('textarea')?.remove()
  try{
   await navigator.clipboard.writeText(text)
   button.textContent='Copied!'
   clearTimeout(timer)
   timer=setTimeout(()=>button.textContent=label,1500)
  }catch{
   const box=document.createElement('textarea')
   box.readOnly=true
   box.setAttribute('aria-label',label+' manually')
   box.value=text
   button.parentNode.append(box)
   box.select()
  }
 })
}

// A single demo page loads its own script. The gallery defers embedded
// media bundles until each preview is close to the viewport.
if(!document.body.classList.contains('solo')){
 const cards=[...document.querySelectorAll('[data-preview-src]')]
 const load=card=>{
  if(card.dataset.previewRequested)return
  card.dataset.previewRequested='true'
  const script=document.createElement('script')
  script.src=card.dataset.previewSrc
  script.addEventListener('error',()=>{
   const fallback=document.createElement('p')
   fallback.textContent='Preview could not load. Open the standalone demo below.'
   fallback.setAttribute('role','status')
   card.querySelector('.stage')?.append(fallback)
  },{once:true})
  document.head.append(script)
 }
 if(new URLSearchParams(location.search).get('eager')==='1'||!('IntersectionObserver' in window)){
  cards.forEach(load)
 }else{
  const watcher=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)if(isIntersecting){
    watcher.unobserve(target);load(target)
   }
  },{rootMargin:'250px 0px'})
  for(const card of cards)watcher.observe(card)
  for(const card of cards)card.addEventListener('focusin',()=>load(card),{once:true})
 }
}
