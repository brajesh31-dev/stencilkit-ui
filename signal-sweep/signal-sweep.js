(() => {
 const tag='stencilkit-ui-signal-sweep';
 if(customElements.get(tag))return;
 const min=880,max=1080,initial=975;
 const clamp=n=>Math.min(max,Math.max(min,n));
 const parse=v=>v===null||v===''||!Number.isFinite(Number(v))?initial:clamp(Math.round(Number(v)*10));
 const label=n=>(n/10).toFixed(1);
 const angle=n=>-135+(n-min)*270/(max-min);
 const radius=(deg,r)=>[180+Math.sin(deg*Math.PI/180)*r,147-Math.cos(deg*Math.PI/180)*r];
 class SignalSweep extends HTMLElement {
  static observedAttributes=['value','disabled'];
  #dial;#pointer;#range;#counter;#lock;#drag=null;
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
    <style>
     :host{display:block;width:min(100%,40rem);color:#271d19;font-family:system-ui,sans-serif}
     svg{display:block;width:100%;height:auto}
     .knob{touch-action:none;cursor:grab}
     .knob:active{cursor:grabbing}
     :host([disabled]) .knob{cursor:default}
     .pointer{transform-origin:180px 147px;transition:transform 135ms cubic-bezier(.18,.76,.28,1.13)}
     :host([data-drag]) .pointer{transition:none}
     @media(prefers-reduced-motion:reduce){.pointer{transition:none}}
     .bar{margin:0 3%;min-height:50px;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.55rem;padding:.2rem .75rem;border:2px solid #2b211d;background:#f9ecd4;box-shadow:2px 3px #2b211d}
     label,output{font:900 clamp(.63rem,2.9vw,.92rem)/1.3 system-ui,sans-serif;letter-spacing:.075em}
     input{width:100%;min-width:0;accent-color:#a32921;cursor:pointer;height:32px;margin:0}
     input:focus-visible{outline:2px solid #a32921;outline-offset:2px}
     :host([disabled]) .bar{opacity:.67}
     output{min-width:8ch;text-align:right;color:#8d221b}
    </style>
    <svg viewBox="0 0 640 309" aria-hidden="true" focusable="false">
     <defs>
      <pattern id="noise" width="9" height="10" patternUnits="userSpaceOnUse"><path d="M0 2h2m2 4h4M1 8h2" fill="none" stroke="#574337" stroke-width=".54" opacity=".47"/></pattern>
      <linearGradient id="plate" x2="0" y2="1"><stop stop-color="#d9c095"/><stop offset=".53" stop-color="#b79b75"/><stop offset="1" stop-color="#9f7b55"/></linearGradient>
      <radialGradient id="dial" cx=".42" cy=".24" r=".76"><stop stop-color="#5d493e"/><stop offset=".82" stop-color="#2d211d"/><stop offset="1" stop-color="#1b1514"/></radialGradient>
     </defs>
     <path d="m36 25 572-6 14 242-18 18L25 295 14 260Z" fill="#ab3324"/>
     <path d="M38 18h566l16 19v218l-19 25H30l-12-18V41Z" fill="#372721" stroke="#231814" stroke-width="3"/>
     <path d="M38 19h558l18 17v215l-18 18H35l-13-20V42Z" fill="url(#plate)" stroke="#251a16" stroke-width="3"/>
     <path d="M39 21h557l16 17v212l-18 17H36l-12-18V43Z" fill="url(#noise)"/>
     <g transform="translate(2 0)">
      <circle cx="180" cy="147" r="117" fill="#281d1c" stroke="#635042" stroke-width="5"/>
      <circle cx="180" cy="147" r="110" fill="#f0dcaf" stroke="#211916" stroke-width="2"/>
      <circle cx="180" cy="147" r="102" fill="url(#noise)"/>
      ${Array.from({length:41},(_,i)=>{
       const deg=-135+i*270/40, major=i%10===0,[x,y]=radius(deg,98),[u,v]=radius(deg,major?84:91);
       const [lx,ly]=radius(deg,76),f=88+i/2;
       return `<path d="M${x.toFixed(2)} ${y.toFixed(2)}L${u.toFixed(2)} ${v.toFixed(2)}" stroke="${major?'#9e291f':'#251b17'}" stroke-width="${major?2.6:1.2}"/>`+(major?`<text x="${lx.toFixed(2)}" y="${(ly+3).toFixed(2)}" text-anchor="middle" fill="#372420" font-size="10" font-weight="900">${f}</text>`:'');
      }).join('')}
      <text x="180" y="236" text-anchor="middle" font-size="11" letter-spacing="3" fill="#76261e" font-weight="900">F M</text>
      <g class="knob">
       <circle cx="180" cy="147" r="110" fill="transparent"/>
       <circle cx="181" cy="149" r="66" fill="#30201c" opacity=".58"/>
       <circle cx="180" cy="147" r="61" fill="url(#dial)" stroke="#211818" stroke-width="3"/>
       <circle cx="180" cy="147" r="54" fill="none" stroke="#785d48" stroke-width="2" stroke-dasharray="1.25 2.7"/>
       <circle cx="180" cy="147" r="47" fill="none" stroke="#78604f" stroke-width="1"/>
       <path class="pointer" d="M177 102h6v-9l-3-5-3 5Z" fill="#f65e43"/>
       <text x="180" y="153" text-anchor="middle" fill="#e7c99b" font-weight="900" font-size="12" letter-spacing="2">TUNE</text>
      </g>
     </g>
     <path d="m327 54 245-4-1 42-244 4Z" fill="#291e1b"/>
     <text x="343" y="78" fill="#fbecd2" font-size="17" font-weight="900" letter-spacing="3">SIGNAL SWEEP</text>
     <path d="M328 112h244v92H329Z" fill="#2a1d1a" stroke="#5f483c" stroke-width="4"/>
     <path d="m344 126 212 1-2 64-209-1Z" fill="#f4d8aa" stroke="#79513b" stroke-width="2"/>
     <path d="m345 127 211 1-2 62-209-1Z" fill="url(#noise)"/>
     <text class="digits" x="357" y="174" fill="#9d251b" font-size="44" font-family="monospace" font-weight="900">97.5</text>
     <text x="502" y="169" fill="#392923" font-size="13" font-weight="800">MHz</text>
     <path d="M331 225h241v17H331Z" fill="#a48964" stroke="#6b4f38"/>
     <text x="341" y="237" fill="#2b1b16" font-size="10" font-weight="900" letter-spacing="1.9">DEAD AIR FM  /  BAND SCAN</text>
     <circle class="lock" cx="559" cy="233" r="4.6" fill="#553b2f" stroke="#2c1916"/>
    </svg>
    <div class="bar"><label for="range">Frequency</label>
     <input id="range" type="range" min="88" max="108" step=".1" value="97.5">
     <output aria-live="off">97.5 MHz</output>
    </div>`;
   this.#dial=root.querySelector('.knob');
   this.#pointer=root.querySelector('.pointer');
   this.#range=root.querySelector('input');
   this.#counter=root.querySelector('.digits');
   this.#lock=root.querySelector('.lock');
   this.#range.addEventListener('input',e=>{e.stopPropagation();this.#sync(parse(e.target.value));this.#emit('input',parse(e.target.value))});
   this.#range.addEventListener('change',e=>{
    e.stopPropagation();const n=parse(e.target.value);
    if(n!==parse(this.getAttribute('value')))this.#commit(n);
   });
   this.#dial.addEventListener('pointerdown',e=>{
    if(this.disabled||e.button!==0||this.#drag)return;
    const matrix=this.#dial.getScreenCTM();if(!matrix)return;
    this.#drag={id:e.pointerId,start:parse(this.getAttribute('value')),next:parse(this.getAttribute('value'))};
    this.setAttribute('data-drag','');
    this.#dial.setPointerCapture(e.pointerId);
    this.#track(e,matrix);
   });
   this.#dial.addEventListener('pointermove',e=>{const matrix=this.#dial.getScreenCTM();if(matrix)this.#track(e,matrix)});
   this.#dial.addEventListener('pointerup',e=>{
    if(this.#drag?.id!==e.pointerId)return;
    const matrix=this.#dial.getScreenCTM();if(matrix)this.#track(e,matrix);
    const {start,next}=this.#drag;
    this.#drag=null;this.removeAttribute('data-drag');
    if(start!==next)this.#commit(next);
   });
   const cancel=e=>{if(this.#drag?.id===e.pointerId)this.#cancel()};
   this.#dial.addEventListener('pointercancel',cancel);
   this.#dial.addEventListener('lostpointercapture',cancel);
  }
  get value(){return parse(this.getAttribute('value'))/10}
  set value(v){this.setAttribute('value',label(parse(v)))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){this.#sync(parse(this.getAttribute('value')))}
  disconnectedCallback(){this.#cancel()}
  attributeChangedCallback(){if(this.isConnected){if(this.#drag)this.#cancel();this.#sync(parse(this.getAttribute('value')))}}
  #track(e,matrix){
   if(this.#drag?.id!==e.pointerId)return;
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
   const dx=p.x-180,dy=p.y-147;
   if(Math.hypot(dx,dy)<13)return;
   const deg=Math.atan2(dx,-dy)*180/Math.PI;
   // The dial has a 90-degree idle arc. Keep the current endpoint until the pointer returns to the numbered scale.
   if(deg < -135 || deg > 135)return;
   const n=clamp(Math.round(min+(deg+135)*(max-min)/270));
   if(n===this.#drag.next)return;
   this.#drag.next=n;this.#sync(n);this.#emit('input',n);
  }
  #cancel(){
   if(!this.#drag)return;
   const {id}=this.#drag;this.#drag=null;this.removeAttribute('data-drag');
   if(this.#dial.hasPointerCapture(id))this.#dial.releasePointerCapture(id);
   this.#sync(parse(this.getAttribute('value')));
  }
  #sync(n){
   this.#range.disabled=this.disabled;
   this.#range.value=label(n);
   this.#range.setAttribute('aria-valuetext',label(n)+' megahertz');
   this.#pointer.style.transform='rotate('+angle(n)+'deg)';
   this.#counter.textContent=label(n);
   this.shadowRoot.querySelector('output').value=label(n)+' MHz';
   this.#lock.setAttribute('fill',n%10===0?'#a52920':'#553b2f');
  }
  #commit(n){this.value=n/10;this.#emit('change',n)}
  #emit(type,n){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:n/10}}))}
 }
 customElements.define(tag,SignalSweep);
})();
