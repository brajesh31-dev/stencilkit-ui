(() => {
 const tag='stencilkit-ui-dubbing-pair';
 if(customElements.get(tag))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const angle=(i,linked)=>linked?0:i===0?-67:67;
 const rotate=n=>'rotate('+n+'deg)';
 class DubbingPair extends HTMLElement {
  static observedAttributes=['checked','disabled'];
  #button;#arms;#art;#readout;#motion=[];
  #preference=()=>{if(reduce.matches)this.#stop()};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
    <style>
     :host{display:block;width:min(100%,40rem);font-family:system-ui,sans-serif;color:#271d19;container-type:inline-size}
     button{display:block;width:100%;cursor:pointer;background:none;border:0;padding:0;color:inherit;text-align:left}
     button:focus-visible{outline:3px solid #8c2a20;outline-offset:2px}
     button:disabled{opacity:.62;cursor:default}
     svg{display:block;width:100%;height:auto;overflow:visible}
     .left{transform-origin:250px 165px;transform:rotate(-67deg)}
     .right{transform-origin:390px 165px;transform:rotate(67deg)}
     .wire{stroke:#5d423a}
     .nodes{fill:#664f42}
     .linked .wire{stroke:#b13426}
     .linked .nodes{fill:#c73c2a}
     .labels{display:flex;justify-content:space-between;align-items:center;gap:.6rem;margin:0 3% .5rem;padding:.55rem .1rem 0;border-top:1.5px solid #493125;font-weight:900;letter-spacing:.13em;text-transform:uppercase;font-size:clamp(.63rem,3cqw,.86rem)}
     output{color:#87231c;text-align:right}
    </style>
    <button type="button" aria-label="Link dubbing pair" aria-pressed="false">
    <svg viewBox="0 0 640 322" aria-hidden="true" focusable="false">
     <defs>
      <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 .5h16M.5 0v16" fill="none" stroke="#7f5142" stroke-width=".65" opacity=".5"/></pattern>
      <pattern id="ink" width="9" height="11" patternUnits="userSpaceOnUse"><path d="M1 1h2m3 5h2M2 9h2" stroke="#2c201c" stroke-width=".7" opacity=".47"/></pattern>
      <linearGradient id="bronze" x2="0" y2="1"><stop stop-color="#f0d193"/><stop offset=".38" stop-color="#c19355"/><stop offset=".83" stop-color="#846144"/><stop offset="1" stop-color="#bd9059"/></linearGradient>
      <radialGradient id="rim" cx=".39" cy=".32"><stop stop-color="#725646"/><stop offset=".72" stop-color="#372921"/><stop offset="1" stop-color="#261b17"/></radialGradient>
     </defs>
     <path d="m26 42 578-17 18 260-597 15Z" fill="#ae3527" opacity=".78"/>
     <path d="M19 34 600 22l17 254-594 17Z" fill="#e6d0a1" stroke="#34251d" stroke-width="2.3"/>
     <path d="M21 35 599 23l17 252-592 17Z" fill="url(#grid)"/>
     <path d="m33 43 177-3-1 29-173 5Z" fill="#2b201a"/>
     <text x="43" y="61" fill="#f7e4bd" font-size="12" font-weight="900" letter-spacing="2.7">DEAD AIR FM / DUB</text>
     <text x="431" y="61" fill="#84291d" font-size="12" font-weight="900" letter-spacing="2">A + B / LINK PATCH</text>
     <path d="M97 226c0 31 188 31 223-17 35 48 223 48 223 17" class="wire" stroke-width="3" fill="none" stroke-dasharray="3.2 5"/>
     ${[[154,'A','SOURCE'],[486,'B','COPY']].map(([x,name,caption])=>`<g transform="translate(${x} 172)">
      <path d="M-83-72 76-72 90-58 90 62 73 78-76 78-90 63-90-58Z" fill="#35251d" stroke="#281a14" stroke-width="3"/>
      <path d="M-78-66H74l12 13V60L70 72H-72l-13-12V-53Z" fill="url(#bronze)" stroke="#3a2a21" stroke-width="2"/>
      <path d="M-78-65H74l12 13V60L70 72H-72l-13-12V-53Z" fill="url(#ink)"/>
      ${[[-68,-52],[67,-52],[-68,55],[67,55]].map(([a,b],i)=>`<g transform="translate(${a} ${b}) rotate(${i*55})"><circle r="5.3" fill="#a08663" stroke="#38291f" stroke-width="1.5"/><path d="M-3 0h6" stroke="#3a291f" stroke-width="1.5"/></g>`).join('')}
      <circle r="53" fill="#241813" stroke="#a78a60" stroke-width="2"/><circle r="44" fill="url(#rim)" stroke="#786452" stroke-width="2"/>
      <circle r="39" fill="none" stroke="#977661" stroke-width="1.1" stroke-dasharray="1.5 2.8"/>
      <path d="M-31-16q15-23 37-20M-36 6q6 22 25 28m28-2q18-13 19-34" fill="none" stroke="#a68969" stroke-width="2" opacity=".61"/>
      <circle r="26" fill="#edce96" stroke="#806047" stroke-width="2"/>
      <text text-anchor="middle" y="9" fill="#87281e" font-size="24" font-weight="950">${name}</text>
      <circle class="nodes" cx="-10" cy="56" r="4.5" stroke="#2e211a" stroke-width="1.5"/>
      <text x="0" y="60" fill="#33261d" font-size="9" font-weight="900" letter-spacing="1.35">${caption}</text>
     </g>`).join('')}
     <path d="M236 147h29v35h-28zm139 0h30v35h-29z" fill="#694631" stroke="#322119" stroke-width="2"/>
     <path d="M234 151h29v27h-29zm143 0h29v27h-29z" fill="url(#bronze)" stroke="#493725" stroke-width="2"/>
     <g class="left">
      <path d="M249 155h63l10 9-12 11h-61Z" fill="#cfab78" stroke="#3a291e" stroke-width="2"/>
      <path d="M251 158h59l5 5-5 7h-58Z" fill="url(#ink)"/>
      <path d="M263 164h38" class="wire" fill="none" stroke-width="1.7"/>
     </g>
     <g class="right">
      <path d="M391 155h-63l-10 9 12 11h61Z" fill="#cfab78" stroke="#3a291e" stroke-width="2"/>
      <path d="M388 158h-59l-5 5 5 7h59Z" fill="url(#ink)"/>
      <path d="M377 164h-38" class="wire" fill="none" stroke-width="1.7"/>
     </g>
     <circle cx="250" cy="165" r="5" fill="#392820" stroke="#b79367" stroke-width="1.5"/><circle cx="390" cy="165" r="5" fill="#392820" stroke="#b79367" stroke-width="1.5"/>
     <path d="m262 232 118-3-2 23-115 1Z" fill="#f0d8a5" stroke="#644939" stroke-width="1.5"/>
     <text x="320" y="247" text-anchor="middle" fill="#772e21" font-size="9" font-weight="900" letter-spacing="1.65">HEAD REGISTER</text>
    </svg>
    <span class="labels"><span>Head A → Head B</span><output aria-live="off">Independent</output></span>
    </button>`;
   this.#button=root.querySelector('button');this.#arms=[root.querySelector('.left'),root.querySelector('.right')];this.#art=root.querySelector('svg');this.#readout=root.querySelector('output');
   this.#button.addEventListener('click',()=>{
    if(this.disabled)return;
    this.checked=!this.checked;
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));
   });
  }
  get checked(){return this.hasAttribute('checked')}
  set checked(v){this.toggleAttribute('checked',Boolean(v))}
  get value(){return this.checked}
  set value(v){this.checked=v}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#preference);this.#draw(false)}
  disconnectedCallback(){reduce.removeEventListener('change',this.#preference);this.#stop()}
  attributeChangedCallback(name,old,value){if(this.isConnected&&old!==value)this.#draw(name==='checked')}
  #stop(){this.#motion.forEach(a=>a.cancel());this.#motion=[]}
  #draw(animate){
   const current=this.#arms.map(a=>getComputedStyle(a).transform);
   this.#stop();
   this.#button.disabled=this.disabled;
   this.#button.setAttribute('aria-pressed',String(this.checked));
   this.#art.classList.toggle('linked',this.checked);
   this.#readout.value=this.checked?'Linked':'Independent';
   this.#arms.forEach((arm,i)=>{
    const end=angle(i,this.checked),s=i===0?1:-1;
    arm.style.transform=rotate(end);
    if(!animate||this.disabled||reduce.matches)return;
    const direction=this.checked?s:-s;
    this.#motion.push(arm.animate([
     {transform:current[i]},
     {transform:rotate(end-direction*8),offset:.59,easing:'cubic-bezier(.49,0,.75,.6)'},
     {transform:rotate(end+direction*1.9),offset:.75},
     {transform:rotate(end-direction*.9),offset:.88},
     {transform:rotate(end)}
    ],{duration:432,easing:'ease-out'}));
   });
  }
 }
 customElements.define(tag,DubbingPair);
})();
