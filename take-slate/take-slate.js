(() => {
 const tag='stencilkit-ui-take-slate';
 if (customElements.get(tag)) return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const limit=value=>{const n=Number(value);return Number.isFinite(n)?Math.max(1,Math.min(99,Math.trunc(n))):1};
 class TakeSlate extends HTMLElement {
  static observedAttributes=['value','disabled'];
  #arm;
  #ticket;
  #number;
  #live;
  #down;
  #up;
  #armMotion;
  #ticketMotion;
  #onReduce=()=>{if(reduce.matches)this.#stop()};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
   <style>
    :host{display:block;width:min(100%,38rem);color:#251c1a;font-family:system-ui,sans-serif}
    svg{display:block;width:100%;height:auto;overflow:visible}
    .arm{transform-origin:78px 94px;transform:rotate(0deg)}
    .face{transform:translateY(0)}
    .choices{display:grid;grid-template-columns:1fr minmax(6rem,auto) 1fr;align-items:stretch;gap:.4rem;margin:.25rem 3.5% .7rem}
    button{min-height:44px;padding:.3rem .25rem;color:#231a18;background:#fcf2dc;border:2px solid #261d1a;font:750 clamp(.72rem,2.5vw,1rem)/1.2 system-ui;box-shadow:2px 3px #261d1a;cursor:pointer}
    button:hover:not(:disabled){background:#e7cfab}
    button:focus-visible{outline:3px solid #ad301f;outline-offset:3px}
    button:disabled{opacity:.56;cursor:default}
    output{display:grid;place-items:center;margin:0;text-align:center;background:#241b19;color:#fcf2dc;padding:.35rem;font:900 .78rem/1.2 system-ui;letter-spacing:.10em;text-transform:uppercase}
   </style>
   <svg viewBox="0 0 630 320" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="grain" width="9" height="11" patternUnits="userSpaceOnUse"><path d="M1 2h3m2 4h2M2 10h2" opacity=".49" stroke="#423029" stroke-width=".6"/></pattern>
     <pattern id="stripe" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(31)"><rect width="32" height="64" fill="#e7d9bb"/><rect x="32" width="32" height="64" fill="#281d1a"/></pattern>
     <linearGradient id="board" x2="0" y2="1"><stop stop-color="#3b2a24"/><stop offset="1" stop-color="#211812"/></linearGradient>
     <linearGradient id="steel" y2="1" x2="0"><stop stop-color="#f4d9a7"/><stop offset=".5" stop-color="#887158"/><stop offset="1" stop-color="#c1ae88"/></linearGradient>
     <clipPath id="slot"><path d="M340 163h185v92H340Z"/></clipPath>
    </defs>
    <path d="m48 139 541-13 7 157-32 26-513-10-14-34Z" fill="#8e3020" opacity=".78"/>
    <path d="M55 100h520l14 18v150l-18 23H63l-23-22V113Z" fill="#1d1511" stroke="#231915" stroke-width="4"/>
    <path d="M57 101h516l12 15v148l-16 18H64l-20-19V114Z" fill="url(#board)" stroke="#251a16" stroke-width="2"/>
    <path d="M60 118h506v150H60Z" fill="url(#grain)" opacity=".8"/>
    <path d="M42 99h545v26H42Z" fill="url(#stripe)" stroke="#261a17" stroke-width="3"/>
    <path d="m84 144 227-4-3 101-226 4Z" fill="#efe0c0" stroke="#181110" stroke-width="3"/>
    <path d="m85 147 222-4-2 94-221 4Z" fill="url(#grain)" opacity=".55"/>
    <text x="103" y="171" fill="#a0281e" font-size="13" font-weight="900" letter-spacing="4">DEAD AIR FM</text>
    <text x="103" y="209" fill="#251a15" font-size="32" font-weight="950" letter-spacing="-1">TAKE LOG</text>
    <path d="M105 219h178" stroke="#42332a" opacity=".7" stroke-dasharray="2 2" stroke-width="1"/>
    <text x="105" y="232" fill="#483931" font-family="monospace" font-size="9" letter-spacing="2">BOOTH A / MASTER CUT</text>
    <path d="M331 154h204l12 12v77l-11 13H333l-11-12v-77Z" fill="#4d352a" stroke="#221612" stroke-width="3"/>
    <path d="M342 164h188v85H342Z" fill="#1c1310" stroke="#675044" stroke-width="3"/>
    <g clip-path="url(#slot)"><g class="face">
     <path d="m353 168 169 1-1 65-167 5Z" fill="#e6d2a4" stroke="#291c18" stroke-width="2"/>
     <path d="m353 169 169 1-1 64-167 5Z" fill="url(#grain)"/>
     <text class="number" x="438" y="222" text-anchor="middle" font-family="monospace" fill="#a0281c" font-size="56" font-weight="900">01</text>
     <path d="M363 230h151" stroke="#5c4836" opacity=".45" stroke-dasharray="1 2"/>
    </g></g>
    <path d="M334 245h202l-4 7H338Z" fill="#aa9472"/>
    <g class="arm">
     <path d="M57 65h519l8 8v23H58L48 84V72Z" fill="url(#stripe)" stroke="#291d18" stroke-width="3"/>
     <path d="M52 93h531v6H54Z" fill="#2d1d18"/>
     <path d="M61 69h507" stroke="#ede0c0" stroke-width="1.8" opacity=".63"/>
     <path d="M50 98V66l13-8 31 3 10 16-8 22Z" fill="url(#steel)" stroke="#211812" stroke-width="2"/>
     <circle cx="78" cy="91" r="9" fill="#231916" stroke="#ba9d71" stroke-width="2"/><path d="m74 93 8-4" stroke="#a38563" stroke-width="2"/>
    </g>
    <text x="81" y="269" fill="#dbc690" font-family="monospace" font-size="10" letter-spacing="2">SOUND DEPARTMENT</text>
    <path d="m502 264 48-9 4 12-49 8Z" fill="#a93221"/>
   </svg>
   <div class="choices" role="group" aria-label="Choose the take">
     <button type="button" aria-label="Previous take">− Previous</button>
     <output aria-live="polite">Take 01</output>
     <button type="button" aria-label="Next take">Next +</button>
   </div>`;
   this.#arm=root.querySelector('.arm');this.#ticket=root.querySelector('.face');
   this.#number=root.querySelector('.number');this.#live=root.querySelector('output');
   [this.#down,this.#up]=root.querySelectorAll('button');
   this.#down.onclick=()=>this.#step(-1);
   this.#up.onclick=()=>this.#step(1);
   root.querySelector('[role=group]').addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowLeft','ArrowUp','ArrowRight','Home','End'].includes(e.key)||this.disabled)return;
    e.preventDefault();
    if(e.key==='Home'||e.key==='End')this.#choose(e.key==='Home'?1:99);
    else this.#step(e.key==='ArrowDown'||e.key==='ArrowLeft'?-1:1);
   });
  }
  get value(){return limit(this.getAttribute('value'))}
  set value(v){this.setAttribute('value',String(limit(v)))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#onReduce);this.#sync(false)}
  disconnectedCallback(){reduce.removeEventListener('change',this.#onReduce);this.#stop()}
  attributeChangedCallback(name,old,value){if(this.isConnected&&old!==value)this.#sync(name==='value'&&limit(old)!==limit(value))}
  #choose(v){
   if(this.disabled||v===this.value)return;
   this.value=v;
   this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));
  }
  #step(delta){this.#choose(limit(this.value+delta))}
  #stop(){this.#armMotion?.cancel();this.#ticketMotion?.cancel()}
  #sync(animate){
   const n=this.value,label=String(n).padStart(2,'0');
   this.#number.textContent=label;
   if(this.#live.value!=='Take '+label)this.#live.value='Take '+label;
   this.#down.disabled=this.disabled;this.#up.disabled=this.disabled;
   this.#down.setAttribute('aria-disabled',String(this.disabled||n===1));
   this.#up.setAttribute('aria-disabled',String(this.disabled||n===99));
   if(this.disabled){this.#stop();return}
   if(!animate||reduce.matches)return;
   const armStart=getComputedStyle(this.#arm).transform,ticketStart=getComputedStyle(this.#ticket).transform;
   this.#stop();
   this.#armMotion=this.#arm.animate([
    {transform:armStart},{transform:'rotate(-6.5deg)',offset:.35,easing:'cubic-bezier(.4,0,.78,.28)'},
    {transform:'rotate(0deg)',offset:.68},{transform:'rotate(-1.15deg)',offset:.80},
    {transform:'rotate(0deg)'}
   ],{duration:530,easing:'ease-out'});
   this.#ticketMotion=this.#ticket.animate([
    {transform:ticketStart,opacity:.63},{transform:'translateY(-25px)',opacity:.32,offset:.36},
    {transform:'translateY(4px)',opacity:1,offset:.68},{transform:'translateY(-2px)',offset:.84},
    {transform:'translateY(0)'}
   ],{duration:530,easing:'ease-out'});
  }
 }
 customElements.define(tag,TakeSlate);
})();
