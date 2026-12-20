(() => {
 const tag='stencilkit-ui-line-check';
 if(customElements.get(tag))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const lines=[
  {id:'mic',name:'Booth microphone',index:'01',route:'A / MIC INPUT'},
  {id:'deck',name:'Deck return',index:'02',route:'B / LINE RETURN'},
  {id:'phone',name:'Phone patch',index:'03',route:'C / PHONE AUX'}
 ];
 const normalize=list=>lines.filter(line=>Array.isArray(list)&&list.includes(line.id)).map(line=>line.id);
 const move=y=>'translateY('+y+'px)';
 class LineCheck extends HTMLElement{
  static observedAttributes=['value','disabled'];
  #rows;#readout;#running=new Map();#prior=new Set();
  #preference=()=>{if(reduced.matches)this.#stop()};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
   <style>
    :host{display:block;width:min(100%,38rem);color:#2c211a;font-family:system-ui,sans-serif;container-type:inline-size}
    fieldset{margin:0;padding:0;border:0;min-width:0}
    legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .form{margin:.5rem 2% .65rem;padding:clamp(.5rem,3cqw,1.25rem) 4% 4%;position:relative;isolation:isolate}
    .form::before,.form::after{content:'';position:absolute;pointer-events:none;inset:0;z-index:-1}
    .form::before{inset:3px 0 0 .1rem;background:#ad3727;transform:rotate(1deg)}
    .form::after{inset:0 .24rem .15rem 0;background:repeating-linear-gradient(0deg,transparent 0 13px,#7353451d 13px 14px),#ead6a7;box-shadow:1px 2px #443023;transform:rotate(-.55deg)}
    header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.5rem;align-items:end;margin-bottom:.52rem;border-bottom:2px solid #3a2a20;padding-bottom:.4rem}
    .block strong{font-size:clamp(1.05rem,6.4cqw,2.55rem);text-transform:uppercase;letter-spacing:-.055em;font-weight:950;display:block;line-height:1}
    .block span, .stamp{font:900 clamp(.56rem,2.6cqw,.82rem)/1.15 ui-monospace,monospace;letter-spacing:.08em;color:#8a2c20;text-transform:uppercase}
    .stamp{display:inline-grid;align-items:center;justify-items:center;min-height:1.8rem;border:1.6px solid #9a3527;padding:.2rem .4rem;transform:rotate(5deg)}
    .row{display:grid;grid-template-columns:auto minmax(0,1fr) clamp(44px,18cqw,93px);gap:clamp(.35rem,2cqw,.78rem);align-items:center;padding:.3rem 2.5%;margin:.38rem 0;position:relative;min-height:51px;clip-path:polygon(0 0,100% 1%,99% 99%,.3% 100%);background:#f7e5bc;border-bottom:1px dashed #6e4d38;cursor:pointer}
    .row:has(input:focus-visible){box-shadow:inset 0 0 0 3px #963023}
    .row:has(:checked){background:#f0daaf}
    .row:has(:disabled){opacity:.64;cursor:default}
    .row:nth-of-type(even){transform:rotate(.38deg)}
    input{width:1rem;height:1rem;accent-color:#992a21;margin:0}
    .name{display:block;font-size:clamp(.73rem,4cqw,1.3rem);font-weight:900;line-height:1.13}
    .route{display:block;margin-top:.25rem;color:#6d3f32;font:800 clamp(.47rem,2.45cqw,.72rem)/1.1 ui-monospace,monospace;letter-spacing:.08em}
    svg{display:block;width:100%;height:auto;overflow:visible}
    .target{fill:#9e392b;opacity:.32}
    .mark{opacity:0}
    .row[data-marked] .mark{opacity:1}
    .row[data-marked] .target{opacity:0}
    output{display:block;margin:.5rem 3% 0;color:#832b22;font:900 .69rem/1.2 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
   </style>
   <fieldset>
    <legend>Line check</legend>
    <div class="form">
     <header aria-hidden="true"><span class="block"><span>Dead Air FM / production</span><strong>Line Check</strong></span><span class="stamp">Booth 02</span></header>
     ${lines.map(line=>`
     <label class="row" data-id="${line.id}">
      <input type="checkbox" value="${line.id}">
      <span><span class="name">${line.name}</span><span class="route">${line.index} · ${line.route}</span></span>
      <svg viewBox="0 0 105 60" aria-hidden="true" focusable="false">
       <path d="M9 39h83l8 12-7 7H14l-9-8Z" fill="#8b5b44" stroke="#4a2d23" stroke-width="2"/>
       <path d="M11 40h82l4 8-6 6H14l-6-7Z" fill="#c79165" stroke="#593a2c" stroke-width="1.5"/>
       <path d="M17 45h67" stroke="#eed0a6" opacity=".85" stroke-width="1.5" stroke-dasharray="1.5 2.3"/>
       <circle class="target" cx="72" cy="43" r="6" stroke="#6c423c"/>
       <g class="mark">
        <circle cx="72" cy="43" r="7.1" fill="#382622"/>
        <path d="m65 44 5 5 11-13" fill="none" stroke="#bd3b28" stroke-width="2.5"/>
        <path d="M60 42h4m14 6h5" stroke="#922a23" opacity=".8" stroke-width="1.3"/>
       </g>
       <g class="hammer">
        <path d="M19 11h60l8 5v11l-5 4H14l-7-6v-8Z" fill="#443127" stroke="#3a261e" stroke-width="2"/>
        <path d="M19 12h59l7 5v7l-6 4H15l-6-5v-5Z" fill="#ad8d68" stroke="#39271e" stroke-width="1.35"/>
        <path d="M22 16h47m-47 4h37" stroke="#e7c18e" opacity=".64" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <circle cx="18" cy="22" r="3" stroke="#4f3426" fill="#a98a64"/>
        <path d="M67 28h10v11l-3 4-6-2Z" fill="#b78656" stroke="#4a3022" stroke-width="1.7"/>
       </g>
      </svg>
     </label>`).join('')}
    </div>
   </fieldset>
   <output aria-live="polite"></output>`;
   this.#rows=[...root.querySelectorAll('.row')].map(row=>({row,input:row.querySelector('input'),hammer:row.querySelector('.hammer'),mark:row.querySelector('.mark'),id:row.dataset.id}));
   this.#readout=root.querySelector('output');
   root.addEventListener('change',e=>{
    const row=this.#rows.find(r=>r.input===e.target);
    if(!row)return;
    e.stopPropagation();
    if(this.disabled)return;
    const ids=this.value;
    const next=row.input.checked?[...ids,row.id]:ids.filter(id=>id!==row.id);
    if(normalize(next).join(' ')===ids.join(' '))return;
    this.#set(next,true);
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));
   });
  }
  #userEdit=false;
  get value(){return normalize((this.getAttribute('value')||'').trim().split(/\s+/))}
  set value(v){this.#set(v,false)}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduced.addEventListener('change',this.#preference);this.#draw(false)}
  disconnectedCallback(){reduced.removeEventListener('change',this.#preference);this.#stop()}
  attributeChangedCallback(name,old,next){if(this.isConnected&&old!==next)this.#draw(name==='value'&&this.#userEdit)}
  #set(value,user){
   this.#userEdit=user;
   try{this.setAttribute('value',normalize(value).join(' '))}
   finally{this.#userEdit=false}
  }
  #stop(){
   for(const running of this.#running.values())running.forEach(animation=>animation.cancel());
   this.#running.clear();
  }
  #draw(animate){
   const selected=new Set(this.value);
   for(const {row,input,hammer,mark,id} of this.#rows){
    const next=selected.has(id),prior=this.#prior.has(id);
    input.disabled=this.disabled;input.checked=next;
    if(prior===next&&!this.disabled)continue;
    const from=getComputedStyle(hammer).transform;
    this.#running.get(id)?.forEach(animation=>animation.cancel());
    this.#running.delete(id);
    row.toggleAttribute('data-marked',next);
    if(prior===next||!animate||this.disabled||reduced.matches)continue;
    const stamp=next?[
     {transform:from},{transform:move(-4),offset:.27},{transform:move(5.5),offset:.61},
     {transform:move(-1.7),offset:.81},{transform:move(0)}
    ]:[
     {transform:from},{transform:move(4.4),offset:.27},{transform:move(-4.4),offset:.57},
     {transform:move(1.4),offset:.81},{transform:move(0)}
    ];
    const state=next?[
     {opacity:0},{opacity:0,offset:.6},{opacity:1,offset:.64},{opacity:1}
    ]:[
     {opacity:1},{opacity:1,offset:.31},{opacity:0,offset:.55},{opacity:0}
    ];
    const options={duration:328,easing:'cubic-bezier(.2,.54,.31,1)'};
    const motions=[hammer.animate(stamp,options),mark.animate(state,options)];
    this.#running.set(id,motions);
    motions[0].onfinish=()=>{if(this.#running.get(id)===motions)this.#running.delete(id)};
   }
   this.#prior=selected;
   const status=selected.size+' of '+lines.length+' lines checked';
   if(this.#readout.value!==status)this.#readout.value=status;
  }
 }
 customElements.define(tag,LineCheck);
})();
