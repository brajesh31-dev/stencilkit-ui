(() => {
 const tag = 'stencilkit-ui-monitor-mix';
 if (customElements.get(tag)) return;
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 const clamp = value => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(Math.max(0, Math.min(100, n))) : 65;
 };
 const positions = Array.from({length: 20}, (_, i) => 110 + i * 22);
 class MonitorMix extends HTMLElement {
  static observedAttributes = ['value', 'disabled'];
  #range;
  #level;
  #lamp;
  #leds;
  #follower;
  #bell;
  #onMotion = () => this.#draw(Number(this.#range.value), false);
  constructor() {
   super();
   const root = this.attachShadow({mode:'open'});
   root.innerHTML = `
   <style>
    :host {display:block;width:min(100%,42rem);color:#251b17;font:750 1rem/1.3 system-ui,sans-serif}
    .panel {position:relative;isolation:isolate;margin:0}
    svg {width:100%;height:auto;display:block;overflow:visible}
    .screen-reader {position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .range {
     appearance:none;position:absolute;left:12%;top:38%;width:75%;height:28%;
     margin:0;padding:0;border:0;background:transparent;cursor:ew-resize;
     touch-action:pan-y;display:block;
    }
    .range:focus-visible {outline:3px dotted #a12921;outline-offset:3px;border-radius:.4rem}
    .range::-webkit-slider-runnable-track {height:100%;background:transparent}
    .range::-moz-range-track {height:100%;background:transparent}
    .range::-webkit-slider-thumb {
     appearance:none;width:clamp(34px,7.6vw,52px);height:100%;margin:0;
     border:2px solid #231d18;border-radius:5px;
     background:
       linear-gradient(90deg,transparent 45%,#e74831 45% 51%,transparent 51%) center/100% 19% no-repeat,
       repeating-linear-gradient(0deg,transparent 0 3px,#2b201e80 3px 4px) center/72% 64% no-repeat,
       linear-gradient(90deg,#665b50,#b9a48c 16%,#4d4037 31%,#84756a 77%,#342821);
     box-shadow:3px 5px #3a2b25a0,inset 0 3px #f1dfac9c,inset 0 -3px #1d1714;
     transition:transform 135ms cubic-bezier(.2,.74,.27,1);
    }
    .range::-moz-range-thumb {
     box-sizing:border-box;width:clamp(34px,7.6vw,52px);height:100%;
     border:2px solid #231d18;border-radius:5px;
     background:
       linear-gradient(90deg,transparent 45%,#e74831 45% 51%,transparent 51%) center/100% 19% no-repeat,
       repeating-linear-gradient(0deg,transparent 0 3px,#2b201e80 3px 4px) center/72% 64% no-repeat,
       linear-gradient(90deg,#665b50,#b9a48c 16%,#4d4037 31%,#84756a 77%,#342821);
     box-shadow:3px 5px #3a2b25a0,inset 0 3px #f1dfac9c,inset 0 -3px #1d1714;
     transition:transform 135ms cubic-bezier(.2,.74,.27,1);
    }
    .range:active::-webkit-slider-thumb {transform:translateY(2px) scale(.98)}
    .range:active::-moz-range-thumb {transform:translateY(2px) scale(.98)}
    .range:disabled {cursor:default;opacity:.62}
    .follower {transform:translateX(var(--trace,0px));transition:transform 240ms cubic-bezier(.18,.78,.34,1.17)}
    .led {fill:#5d4b3d;transition:fill 115ms linear}
    .led[data-hot] {fill:#df8d4e}
    .led[data-hot][data-peak] {fill:#db4632}
    .readouts {display:flex;justify-content:space-between;align-items:center;gap:.5rem;margin:.25rem 3% 0;color:#281c16;letter-spacing:.11em;text-transform:uppercase;font-size:.75rem}
    output {display:inline-block;min-width:4ch;text-align:right;border-bottom:2px solid #ad301f;color:#842417}
    @media(prefers-reduced-motion:reduce) {
     .follower,.led,.range::-webkit-slider-thumb {transition:none}
     .range::-moz-range-thumb {transition:none}
    }
   </style>
   <figure class="panel">
    <svg viewBox="0 0 640 236" aria-hidden="true" focusable="false">
     <defs>
      <pattern id="strokes" width="9" height="11" patternUnits="userSpaceOnUse"><path d="M0 2h5m1 2h2M2 6h6M0 9h3" fill="none" stroke="#573c23" stroke-width=".58" opacity=".44"/></pattern>
      <linearGradient id="plate" x2="0" y2="1"><stop stop-color="#d8c09a"/><stop offset=".4" stop-color="#c6ac83"/><stop offset="1" stop-color="#9e826b"/></linearGradient>
      <linearGradient id="rail" x2="0" y2="1"><stop stop-color="#3b2a23"/><stop offset=".46" stop-color="#241b17"/><stop offset=".63" stop-color="#121011"/><stop offset="1" stop-color="#3c3029"/></linearGradient>
     </defs>
     <path d="M34 26 614 13l13 181-28 23-553 11-27-29Z" fill="#a33124"/>
     <path d="M35 14h570l18 17v163l-24 21H43l-26-22V37Z" fill="url(#plate)" stroke="#201714" stroke-width="4"/>
     <path d="M41 19h557l19 17v151l-20 21H44l-21-20V39Z" fill="url(#strokes)" stroke="#f9dca0" stroke-opacity=".63"/>
     ${[[38,36],[604,36],[38,190],[604,186]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="8" fill="#b99c73" stroke="#3b281d" stroke-width="2"/><path d="m-3 3 6-6" stroke="#362820" stroke-width="1.8"/></g>`).join('')}
     <path d="m62 30 160 2-2 40-159 1Z" fill="#2b1d18"/>
     <text x="70" y="48" fill="#f2d7a9" font-size="13" font-weight="900" letter-spacing="1.2">MONITOR MIX</text>
     <text x="70" y="62" fill="#de7854" font-family="monospace" font-size="8" font-weight="900" letter-spacing="1.5">RETURN STRIP · 04</text>
     <path d="m234 36 341-2-2 24-340 1Z" fill="#2c211c" stroke="#725540" stroke-width="2"/>
     ${Array.from({length:20},(_,i)=>`<rect class="led" x="${242+i*15.9}" y="41" width="11" height="11" rx="1" ${i>=17?'data-peak':''}/>`).join('')}
     <text x="238" y="72" fill="#433127" font-family="monospace" font-size="9" font-weight="900" letter-spacing="1">LINE RETURN</text>
     <g transform="translate(490 67)"><circle class="bell" r="4.2" fill="#584033" stroke="#311d17"/><text x="9" y="3.5" fill="#463128" font-family="monospace" font-size="9" font-weight="900">SIGNAL</text></g>
     <path d="M72 87h497l14 11v46l-13 15H72l-14-15V99Z" fill="#a58f71" stroke="#382820" stroke-width="2.5"/>
     <path d="M83 108h475l10 10v9l-11 10H84l-10-9v-10Z" fill="url(#rail)" stroke="#2b211b" stroke-width="3"/>
     <path d="M83 137h474m-474-29h474" stroke="#4d3528" stroke-width="1.2"/>
     ${positions.map((x,i)=>`<path d="M${x} 143v${i%5===0?9:4}" stroke="#473527" stroke-width="${i%5===0?1.5:.9}"/>`).join('')}
     <path d="m78 172 490-1-1 23-492 2Z" fill="#ead4ad" stroke="#251c18" stroke-width="2"/>
     <path d="M102 181h433" stroke="#7b5b3f" stroke-dasharray="1.3 5.5" stroke-width="2"/>
     <g class="follower"><path d="m100 170 8 10-16 1Z" fill="#ae2b22"/><path d="M99 181h2v10h-2Z" fill="#6c2720"/></g>
     <text x="83" y="188" fill="#352317" font-family="monospace" font-size="8" font-weight="900">0</text>
     <text x="541" y="188" fill="#352317" font-family="monospace" font-size="8" font-weight="900">100</text>
    </svg>
    <label class="screen-reader" for="level">Monitor level</label>
    <input id="level" class="range" type="range" min="0" max="100" value="65">
   </figure>
   <div class="readouts"><span>Booth A · Monitor out</span><output aria-live="off" for="level">65%</output></div>
   `;
   this.#range=root.querySelector('input');
   this.#level=root.querySelector('output');
   this.#lamp=root.querySelector('.bell');
   this.#leds=[...root.querySelectorAll('.led')];
   this.#follower=root.querySelector('.follower');
   this.#range.addEventListener('input',event=>{
    event.stopPropagation();
    if(this.disabled)return;
    const next=Number(this.#range.value);
    this.#draw(next,false);
    this.#emit('input',next);
   });
   this.#range.addEventListener('change',event=>{
    event.stopPropagation();
    if(this.disabled)return;
    const next=Number(this.#range.value);
    if (next===this.value) return;
    this.value=next;
    this.#emit('change',next);
   });
   this.#range.addEventListener('pointercancel',()=>this.#draw(this.value,true));
  }
  get value(){return this.hasAttribute('value')?clamp(this.getAttribute('value')):65}
  set value(v){this.setAttribute('value',String(clamp(v)))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){motion.addEventListener('change',this.#onMotion);this.#draw(this.value,true)}
  disconnectedCallback(){motion.removeEventListener('change',this.#onMotion);this.#bell?.cancel()}
  attributeChangedCallback(name,old,next){if(this.isConnected&&old!==next)this.#draw(this.value,true)}
  #draw(level,commit){
   if(commit){this.#range.value=String(level);this.#range.disabled=this.disabled}
   this.#range.setAttribute('aria-valuetext',level+' percent');
   this.#level.value=level+'%';
   this.#follower.style.setProperty('--trace',(433*level/100)+'px');
   const lit=Math.ceil(level/5);
   this.#leds.forEach((led,i)=>led.toggleAttribute('data-hot',i<lit));
   this.#lamp.setAttribute('fill',level===0?'#584033':level>=85?'#e55336':'#dda361');
   this.#bell?.cancel();
   if(!commit&&!motion.matches&&!this.disabled&&level>0){
    this.#bell=this.#lamp.animate([{opacity:.56},{opacity:1}],{duration:115,fill:'none'});
   }
  }
  #emit(type,value){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value}}))}
 }
 customElements.define(tag,MonitorMix);
})();
