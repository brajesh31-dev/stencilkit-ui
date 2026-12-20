(() => {
 const tag='stencilkit-ui-tape-speed';
 if(customElements.get(tag))return;
 const presets=[3.75,7.5,15],fallback=7.5;
 const parse=v=>presets.includes(Number(v))?Number(v):fallback;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 class TapeSpeed extends HTMLElement {
  static observedAttributes=['value','disabled'];
  #radios;#left;#right;#belt;#spring;#rate;#status;
  #frame=0;#phase=0;#from=fallback;#speed=fallback;#target=fallback;#start=0;
  #onReduce=()=>{if(reduce.matches)this.#stop()};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
   <style>
    :host{display:block;width:min(100%,42rem);color:#241a16;font-family:system-ui,sans-serif}
    svg{display:block;width:100%;height:auto}
    fieldset{border:0;min-width:0;padding:0;margin:0 3%}
    legend{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .select{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}
    label{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:.35em;min-height:44px;padding:.35em .12em;border:2px solid #2a1e18;background:#f5e6c9;box-shadow:3px 3px #291d19;color:#291d19;cursor:pointer;font:850 clamp(.67rem,2.75vw,1rem)/1.25 system-ui;white-space:nowrap}
    label:has(:checked){background:#302018;color:#ffebc6}
    label:has(:disabled){opacity:.62;cursor:default}
    label:focus-within{outline:3px solid #ae2e21;outline-offset:3px}
    input{width:.85rem;height:.85rem;margin:0;accent-color:#b73320}
    output{display:block;font:900 clamp(.67rem,2.6vw,.76rem)/1.2 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase;margin:.8rem 3% 0;color:#41271e}
   </style>
   <svg viewBox="0 0 680 318" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="grain" width="10" height="11" patternUnits="userSpaceOnUse"><path d="M0 2h3m2 5h4M1 9h2" stroke="#4e3326" stroke-width=".65" opacity=".43"/></pattern>
     <pattern id="mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1h7m-6 4h5" stroke="#e2bc85" stroke-opacity=".44" stroke-width=".55"/></pattern>
     <linearGradient id="paper" x2="0" y2="1"><stop stop-color="#e1c89d"/><stop offset="1" stop-color="#a78a6c"/></linearGradient>
     <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#eddbb3"/><stop offset=".51" stop-color="#99846d"/><stop offset="1" stop-color="#635349"/></linearGradient>
    </defs>
    <path d="m61 37 549-19 39 31 19 207-30 41-591 10-30-29 12-213z" fill="#a33023"/>
    <path d="M51 28h570l33 22v223l-23 22H49l-29-23V58Z" fill="#32231d" stroke="#231814" stroke-width="4"/>
    <path d="M52 28h568l29 25v214l-25 22H52l-25-20V59Z" fill="url(#paper)" stroke="#231814" stroke-width="3"/>
    <path d="M54 31h564l29 22v214l-25 19H53l-24-19V59Z" fill="url(#grain)" stroke="#f7db9f" stroke-opacity=".55"/>
    <path d="M65 65h536l27 27v121l-23 28H71l-19-26V90Z" fill="#2e211d" stroke="#211511" stroke-width="3"/>
    <path d="M72 72h525l24 23v112l-23 26H74l-14-21V92Z" fill="url(#mesh)" opacity=".71"/>
    <path d="m247 76 183 0 11 16-11 38-181-3-12-23Z" fill="#d0b186" stroke="#362822" stroke-width="2"/>
    <text x="342" y="98" text-anchor="middle" font-size="12" fill="#39241c" font-weight="950" letter-spacing="1.75">TAPE SPEED</text>
    <text x="341" y="114" class="rate" text-anchor="middle" fill="#9c2c20" font-family="monospace" font-size="11" font-weight="850" letter-spacing="1">7.5 IPS</text>
    <path d="M66 250h547l-2 22H72Z" fill="#ae9471" stroke="#4b3025" stroke-width="1.5"/>
    <text x="82" y="264" font-family="monospace" font-size="9" fill="#39291d" font-weight="900" letter-spacing="1.9">DEAD AIR FM · TAPE TRANSPORT / 07</text>
    <text x="592" y="264" text-anchor="end" font-family="monospace" font-size="9" fill="#39291d" font-weight="900" letter-spacing="1.2">SYNC CLUTCH</text>
    <path d="M174 216C219 239 266 202 288 187Q337 159 387 187C416 207 469 234 503 216" fill="none" stroke="#140e0d" stroke-linecap="round" stroke-width="12"/>
    <path d="M174 216C219 239 266 202 288 187Q337 159 387 187C416 207 469 234 503 216" fill="none" stroke="#aa6642" stroke-linecap="round" stroke-width="6"/>
    <path class="belt" d="M174 216C219 239 266 202 288 187Q337 159 387 187C416 207 469 234 503 216" fill="none" stroke="#edb37b" stroke-linecap="round" stroke-width="1.7" stroke-dasharray="2 10"/>
    <path d="M271 199h124l-9 19H278z" fill="#7e6a54" stroke="#231814" stroke-width="2.5"/>
    <path d="M279 213h104" stroke="#c5ac88" stroke-width="2" opacity=".7"/>
    <g class="spring"><circle cx="334" cy="193" r="16" fill="#352721" stroke="#221513" stroke-width="2"/><circle cx="334" cy="193" r="10" fill="url(#steel)" stroke="#241b17"/><path d="m330 195 8-4" stroke="#32241e" stroke-width="2"/></g>
    ${[[168,146,.98,'left'],[507,148,.87,'right']].map(([x,y,s,cls])=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="82" fill="#231915" stroke="#735541" stroke-width="3"/><circle r="75" fill="#141111" stroke="#211818" stroke-width="2.5"/>
    <g class="${cls}">
     <circle r="71" fill="url(#steel)" stroke="#211814" stroke-width="3"/>
     <circle r="66" fill="none" stroke="#473529" stroke-dasharray="1 2" stroke-width="2"/>
     <circle r="59" fill="#534035" stroke="#33261d" stroke-width="2"/>
     ${[0,72,144,216,288].map((a,i)=>`<g transform="rotate(${a})"><path d="M-13-13-34-53Q-18-63 0-64L13-18Z" fill="url(#steel)" stroke="#2a1e1a" stroke-width="1.8"/><path d="M-6-23-21-52" stroke="#eddbb3" opacity=".74" stroke-width="1.6"/>${i===0?'<path d="m-23-45 14-5 4 10-15 6z" fill="#a32f25"/>':''}</g>`).join('')}
     <circle r="21" fill="url(#steel)" stroke="#2b201a" stroke-width="2.8"/>
     <path d="m-10-7 9-6 11 5 3 12-10 8-12-4z" fill="#31251e"/>
     <circle r="5" fill="#b99571"/>
    </g></g>`).join('')}
    ${[[43,53],[631,53],[41,267],[630,266]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="7" fill="#bda47c" stroke="#2e2019" stroke-width="2"/><path d="m-4 2 8-4" stroke="#51382e" stroke-width="1.7"/></g>`).join('')}
   </svg>
   <fieldset><legend>Tape speed</legend><div class="select">${presets.map(n=>`<label><input type="radio" name="speed" value="${n}">${n} ips</label>`).join('')}</div></fieldset>
   <output aria-live="off">Transport · 7.5 ips</output>
   `;
   this.#radios=[...root.querySelectorAll('input')];this.#left=root.querySelector('.left');this.#right=root.querySelector('.right');
   this.#belt=root.querySelector('.belt');this.#spring=root.querySelector('.spring');this.#rate=root.querySelector('.rate');this.#status=root.querySelector('output');
   root.addEventListener('change',event=>{
    if(!this.#radios.includes(event.target))return;
    event.stopPropagation();
    if(!event.target.checked||this.disabled)return;
    const next=parse(event.target.value);if(next===this.value)return;
    this.value=next;
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:next}}));
   });
  }
  get value(){return parse(this.getAttribute('value'))}
  set value(v){if(presets.includes(Number(v)))this.setAttribute('value',String(Number(v)))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){
   this.#speed=this.#target=this.value;
   reduce.addEventListener('change',this.#onReduce);
   this.#update(false);this.#draw(0);
  }
  disconnectedCallback(){reduce.removeEventListener('change',this.#onReduce);this.#stop()}
  attributeChangedCallback(name,old,next){if(this.isConnected&&old!==next)this.#update(name==='value'&&parse(old)!==parse(next))}
  #update(animate){
   const n=this.value;
   this.#radios.forEach(r=>{r.disabled=this.disabled;r.checked=Number(r.value)===n});
   this.#rate.textContent=n+' IPS';this.#status.value='Transport · '+n+' ips';
   if(!animate){if(this.disabled)this.#stop();return;}
   cancelAnimationFrame(this.#frame);this.#frame=0;
   this.#from=this.#speed;this.#target=n;this.#start=performance.now();
   if(reduce.matches||this.disabled){this.#stop();return}
   let last=this.#start;
   const step=now=>{
    const t=Math.min(1,Math.max(0,(now-this.#start)/840));
    const q=Math.min(1,t/.72),ramp=q*q*(3-2*q);
    const brake=t>.66?(1-t)/.34:1;
    this.#speed=this.#from+(this.#target-this.#from)*ramp;
    this.#phase+=Math.max(0,Math.min(42,now-last))*this.#speed*.055*Math.max(0,brake);
    last=now;
    this.#draw(Math.sin(t*Math.PI*3)*Math.pow(1-t,2)*4.5);
    this.#frame=t<1?requestAnimationFrame(step):0;
   };
   this.#frame=requestAnimationFrame(step);
  }
  #stop(){cancelAnimationFrame(this.#frame);this.#frame=0;this.#speed=this.#target;this.#draw(0)}
  #draw(tension){
   this.#left.setAttribute('transform','rotate('+this.#phase+')');
   this.#right.setAttribute('transform','rotate('+(-this.#phase*1.147)+')');
   this.#belt.setAttribute('stroke-dashoffset',String(-this.#phase*.27));
   this.#spring.setAttribute('transform','translate(0 '+tension+')');
  }
 }
 customElements.define(tag,TapeSpeed);
})();
