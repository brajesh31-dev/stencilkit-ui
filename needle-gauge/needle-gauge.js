(() => {
 const tag='stencilkit-ui-needle-gauge';
 if(customElements.get(tag))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const parse=value=>{const n=Number(value);return Number.isFinite(n)?Math.round(Math.min(100,Math.max(0,n))):0};
 const angle=n=>-54+1.08*n;
 const rpoint=(a,r)=>[295+Math.sin(a*Math.PI/180)*r,223-Math.cos(a*Math.PI/180)*r];
 class NeedleGauge extends HTMLElement {
  static observedAttributes=['level','hold','disabled','demo'];
  #tracked=0;
  #last=0;
  #painted=0;
  #needle;
  #peak;
  #latch;
  #paper;
  #num;
  #mark;
  #motion;
  #onReduce=()=>this.#render(false);
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
   <style>
    :host{display:block;width:min(100%,39rem);color:#231915;font:700 1rem/1.25 system-ui,sans-serif}
    figure{margin:0;position:relative}
    svg{display:block;width:100%;height:auto}
    .needle,.peak{transform-origin:295px 223px}
    .latch{animation:none;transform-origin:294px 269px}
    .latch.on{transform:rotate(12deg)}
    .bar{display:flex;align-items:stretch;gap:.6rem;margin:.35rem 3% 0}
    button{flex:0 0 auto;background:#efe0bd;border:2px solid #32201a;box-shadow:3px 3px #32201a;min-height:44px;padding:.4rem .65rem;font:850 clamp(.7rem,3vw,.97rem)/1.15 system-ui;color:#261a16;cursor:pointer}
    button[aria-pressed="true"]{color:#fff3d7;background:#4c271e}
    button:focus-visible{outline:3px solid #ac2b22;outline-offset:3px}
    button:disabled{cursor:default;opacity:.65}
    .sample{display:grid;align-items:center;grid-template-columns:auto 1fr;gap:.55rem;margin:.75rem 3% 0;padding:0 .65rem;background:#f2e5c6;border:2px solid #32201a;min-height:44px;font-size:.76rem}.sample[hidden]{display:none}.sample input{min-width:0;width:100%;height:40px;accent-color:#a62e23}.sample input:focus-visible{outline:2px solid #a62e23}
    output{flex:1;display:grid;align-content:center;text-align:right;color:#3c261e;font:900 clamp(.72rem,3vw,.92rem)/1.15 ui-monospace,monospace}
   </style>
   <figure><svg viewBox="0 0 590 310" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="grit" width="8" height="9" patternUnits="userSpaceOnUse"><path d="M0 1h4m2 2h2M1 6h4m2 2h1" stroke-width=".6" opacity=".39" stroke="#4f3527" fill="none"/></pattern>
     <linearGradient id="case" x2="0" y2="1"><stop stop-color="#735344"/><stop offset=".44" stop-color="#37251d"/><stop offset="1" stop-color="#211813"/></linearGradient>
     <linearGradient id="card" x2="0" y2="1"><stop stop-color="#f3dfb7"/><stop offset=".78" stop-color="#d2b28a"/><stop offset="1" stop-color="#ba9674"/></linearGradient>
     <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#fff0c6" stop-opacity=".31"/><stop offset=".55" stop-color="#ffe69f" stop-opacity=".04"/><stop offset="1" stop-color="#5c3429" stop-opacity=".15"/></linearGradient>
     <clipPath id="window"><path d="M92 206Q103 85 169 51Q294-12 421 51Q486 85 498 206L475 233H113Z"/></clipPath>
    </defs>
    <path d="M63 50 535 29 550 265 511 292 72 293 46 266z" fill="#a83125"/>
    <path d="M58 43Q71 25 97 22h406q19 3 29 17l13 213-18 27-33 11H91l-41-16-10-21Z" fill="url(#case)" stroke="#211610" stroke-width="4"/>
    <path d="M61 46 94 27h405l29 18 13 202-24 24H77l-30-24Z" fill="url(#grit)" stroke="#a08a6d" stroke-opacity=".7" stroke-width="2"/>
    <path d="M88 207Q100 84 166 47Q293-18 425 47Q491 84 502 207L477 239H110Z" fill="#18110e" stroke="#9a7e61" stroke-width="3"/>
    <g clip-path="url(#window)">
     <path d="M85 42h420v195H85Z" fill="url(#card)"/>
     <path d="M85 42h420v195H85Z" fill="url(#grit)"/>
     <path d="M108 212Q146 53 295 53T482 212" fill="none" stroke="#8b563b" stroke-width="1.6" opacity=".55"/>
     ${Array.from({length:31},(_,i)=>{const a=-54+i*108/30,major=i%6===0,[x,y]=rpoint(a,159),[u,v]=rpoint(a,major?140:151),[tx,ty]=rpoint(a,127);return `<path d="M${x.toFixed(2)} ${y.toFixed(2)}L${u.toFixed(2)} ${v.toFixed(2)}" stroke="${i>=25?'#a12f24':'#412720'}" stroke-width="${major?3:1.5}"/>`+(major?`<text x="${tx}" y="${ty+6}" text-anchor="middle" fill="${i>=25?'#87251c':'#412720'}" font-family="monospace" font-size="14" font-weight="900">${Math.round(i*100/30)}</text>`:'')}).join('')}
     <text x="295" y="137" text-anchor="middle" fill="#633727" font-size="15" font-weight="950" letter-spacing="3">NEEDLE GAUGE</text>
     <text x="295" y="156" text-anchor="middle" fill="#68503a" font-size="9" font-family="monospace" font-weight="900" letter-spacing="1.6">DEAD AIR FM / RETURN 07</text>
     <path d="m113 178 115-19m134 0 116 19" fill="none" stroke="#5b3e2e" stroke-dasharray="1 2" opacity=".5"/>
     <g class="peak" visibility="hidden"><path d="M293.5 222 295 63l1.5 159z" fill="#a52e24"/><path d="M289 79 295 65l6 14z" fill="#a52e24"/></g>
     <g class="needle"><path d="M289 231 293 76l2-12 2 12 4 155Z" fill="#302119" stroke="#211914" stroke-width="1"/><path d="M293 211 295 79" stroke="#f7d9a3" stroke-opacity=".57" stroke-width="1.45"/></g>
     <circle cx="295" cy="223" r="12" fill="#38241d" stroke="#100d0d" stroke-width="2"/>
     <circle cx="295" cy="223" r="6" fill="#ac8967"/>
     <path d="M92 206Q103 85 169 51Q294-12 421 51Q486 85 498 206L475 233H113Z" fill="url(#glass)" pointer-events="none"/>
    </g>
    ${[[66,47],[525,47],[74,246],[518,246]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="7.5" fill="#a98a6c" stroke="#1f160f" stroke-width="1.6"/><path d="m-4 2 8-4" stroke="#482f21" stroke-width="2"/></g>`).join('')}
    <path d="m132 245 87-3 1 24-91 3z" fill="#e0c69c" stroke="#211713"/>
    <text class="mark" x="144" y="260" fill="#7c2b21" font-family="monospace" font-size="10" font-weight="900" letter-spacing="1.1">TRACK</text>
    <path d="M264 247h63v25h-63z" fill="#261a16" stroke="#96765c" stroke-width="2"/>
    <g class="latch"><path d="M293 271l-12-17 5-17 11-4 12 8-2 17z" fill="#aa8767" stroke="#241711" stroke-width="2"/><path d="M285 251h18" stroke="#e8ce9a" stroke-width="2"/></g>
    <path d="m367 244 90 0 2 24-92-2z" fill="#e0c69c" stroke="#211713"/>
    <text class="paper" x="377" y="260" fill="#563b2c" font-family="monospace" font-size="10" font-weight="900" letter-spacing="1">NO PEAK</text>
   </svg></figure>
   <div class="bar"><button type="button" aria-pressed="false">Peak hold</button><output aria-live="off">Level 0%</output></div><div class="sample" hidden><label for="sample">Demo signal</label><input id="sample" type="range" min="0" max="100" step="1"></div>
   `;
   this.#needle=root.querySelector('.needle');this.#peak=root.querySelector('.peak');this.#latch=root.querySelector('.latch');
   this.#paper=root.querySelector('.paper');this.#num=root.querySelector('output');this.#mark=root.querySelector('.mark');
   root.querySelector('.sample input').addEventListener('input',e=>{e.stopPropagation();this.level=Number(e.target.value)});
   root.querySelector('button').addEventListener('click',()=>{
    if(this.disabled)return;
    this.hold=!this.hold;
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.hold,peak:this.peak}}));
   });
  }
  get level(){return parse(this.getAttribute('level'))}
  set level(v){this.setAttribute('level',String(parse(v)))}
  get hold(){return this.hasAttribute('hold')}
  set hold(v){this.toggleAttribute('hold',Boolean(v))}
  get value(){return this.hold}
  set value(v){this.hold=v}
  get peak(){return this.hold?this.#tracked:this.level}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduced.addEventListener('change',this.#onReduce);this.#tracked=this.hold?Math.max(this.#tracked,this.level):this.level;this.#last=this.level;this.#render(false)}
  disconnectedCallback(){reduced.removeEventListener('change',this.#onReduce);this.#motion?.cancel()}
  attributeChangedCallback(name,old,next){
   if(!this.isConnected||old===next)return;
   if(name==='hold')this.#tracked=this.level;
   if(name==='level')this.#tracked=this.hold?Math.max(this.#tracked,this.level):this.level;
   this.#render(name==='level'&&this.level!==this.#last);
  }
  #render(animate){
   const root=this.shadowRoot,button=root.querySelector('button'),n=this.level,target=angle(n);
   const previous=this.#motion?.playState==='running'?getComputedStyle(this.#needle).transform:'rotate('+this.#painted+'deg)';
   this.#motion?.cancel();this.#needle.style.transform='rotate('+target+'deg)';
   if(animate&&!reduced.matches){
    const delta=target-this.#painted,overshoot=Math.max(-59,Math.min(59,target+delta*.12)),counter=target-delta*.036;
    this.#motion=this.#needle.animate([
     {transform:previous},{transform:'rotate('+overshoot+'deg)',offset:.61,easing:'ease-out'},
     {transform:'rotate('+counter+'deg)',offset:.82},{transform:'rotate('+target+'deg)'}
    ],{duration:380,easing:'cubic-bezier(.22,.68,.35,1)'});
   }
   this.#painted=target;this.#last=n;
   this.#peak.style.transform='rotate('+angle(this.peak)+'deg)';
   this.#peak.setAttribute('visibility',this.hold?'visible':'hidden');
   this.#latch.classList.toggle('on',this.hold);
   this.#mark.textContent=this.hold?'HOLD':'TRACK';this.#paper.textContent=this.hold?'PK '+this.peak+'%':'NO PEAK';
   const status='Level '+n+'%'+(this.hold?' · Peak '+this.peak+'%':'');
   if(this.#num.value!==status)this.#num.value=status;
   const sample=root.querySelector('.sample input');sample.value=String(n);sample.disabled=this.disabled;sample.parentElement.hidden=!this.hasAttribute('demo');
   button.disabled=this.disabled;button.setAttribute('aria-pressed',String(this.hold));
  }
 }
 customElements.define(tag,NeedleGauge);
})();
