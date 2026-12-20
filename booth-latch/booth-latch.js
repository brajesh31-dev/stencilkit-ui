(() => {
 const tag='stencilkit-ui-booth-latch';
 if(customElements.get(tag))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const travel=137;
 class BoothLatch extends HTMLElement {
  static observedAttributes=['checked','disabled'];
  #button;#tongue;#flag;#flagText;#live;#tongueMotion;#flagMotion;
  #preference=()=>{if(reduced.matches)this.#stop()};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
   <style>
    :host{display:block;width:min(100%,40rem);color:#241b17;font-family:system-ui,sans-serif}
    button{display:block;width:100%;padding:0;border:0;background:transparent;color:inherit;cursor:pointer;text-align:start}
    button:disabled{opacity:.7;cursor:default}
    button:focus-visible{outline:3px solid #991f17;outline-offset:3px;border-radius:7px}
    svg{display:block;width:100%;height:auto;overflow:visible}
    .flag{transform-box:fill-box;transform-origin:center}
    .control-line{display:flex;justify-content:space-between;align-items:center;gap:.65rem;margin:0 4% .42rem;border-top:1.5px solid #34261c;padding:.6rem .1rem .25rem;text-transform:uppercase;letter-spacing:.09em;font-size:clamp(.69rem,3vw,.96rem);font-weight:900}
    output{color:#8e241b;text-align:right;min-width:8ch}
   </style>
   <button type="button" aria-label="Booth lock" aria-pressed="false">
   <svg viewBox="0 0 640 315" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="grain" width="13" height="8" patternUnits="userSpaceOnUse"><path d="M1 2h3m4 3h4M3 7h2" opacity=".39" stroke="#3c2a20" stroke-width=".55"/></pattern>
     <pattern id="stripes" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><rect width="18" height="18" fill="#ab3325"/><rect width="7" height="18" fill="#76231c"/></pattern>
     <pattern id="grip" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 0v5" opacity=".53" stroke="#14100e"/></pattern>
     <linearGradient id="plate" x2="0" y2="1"><stop stop-color="#e9d5ab"/><stop offset=".37" stop-color="#a88e70"/><stop offset=".74" stop-color="#c9b297"/><stop offset="1" stop-color="#83705a"/></linearGradient>
     <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#d7a85f"/><stop offset=".21" stop-color="#f1cb80"/><stop offset=".52" stop-color="#b37c42"/><stop offset=".89" stop-color="#86552e"/><stop offset="1" stop-color="#c2915b"/></linearGradient>
     <linearGradient id="slot" x2="0" y2="1"><stop stop-color="#1d1715"/><stop offset=".47" stop-color="#514031"/><stop offset="1" stop-color="#261d17"/></linearGradient>
     <clipPath id="window"><path d="M385 83h169v38H385Z"/></clipPath>
    </defs>
    <path d="m28 30 575-12 15 206-13 27-577 13-14-19Z" fill="#aa3121" opacity=".79"/>
    <path d="M32 27h571l16 17v184l-19 22H30l-14-18V47Z" fill="#241a14" stroke="#231915" stroke-width="3"/>
    <path d="M32 24h566l16 15v181l-17 21H31l-11-17V40Z" fill="url(#plate)" stroke="#2c211b" stroke-width="3"/>
    <path d="M33 26h564l15 14v181l-17 18H33l-11-16V41Z" fill="url(#grain)"/>
    <path d="M417 26h3v210h-3Z" fill="#514236" opacity=".55"/>
    <path d="M422 26h2v209h-2Z" fill="#e7d6b9" opacity=".59"/>
    <path d="m68 52 254 5-2 48-253-7Z" fill="#2f1e18" opacity=".42"/>
    <path d="m65 47 251 6-2 48-250-7Z" fill="#efe0b9" stroke="#61412b" stroke-width="1.7"/>
    <path d="m67 49 247 5-2 44-246-6Z" fill="url(#grain)"/>
    <text x="80" y="69" fill="#963025" font-size="9.5" font-weight="900" letter-spacing="3">DEAD AIR FM / ACCESS 02</text>
    <text x="80" y="89" fill="#2a1d16" font-size="20" font-weight="900" letter-spacing="2">BOOTH LATCH</text>
    <path d="M376 76h185l11 10v39l-10 7H376l-10-9V86Z" fill="#544333" stroke="#291c14" stroke-width="2.5"/>
    <path d="M384 82h171v40H384Z" fill="#241a14"/>
    <g clip-path="url(#window)"><g class="flag"><path d="M386 86h168v32H386Z" fill="url(#stripes)"/><path d="M404 91h132v22H404Z" fill="#281a15"/><text class="flag-text" x="470" y="108" text-anchor="middle" fill="#fce6be" font-size="16" font-weight="900" letter-spacing="3">OPEN</text></g></g>
    <path d="M72 141h287l13 12v65l-10 12H73l-9-9v-71Z" fill="#564334" stroke="#291c14" stroke-width="3"/>
    <path d="M94 158h248l10 10v37l-10 8H94l-8-8v-39Z" fill="url(#slot)" stroke="#30241d" stroke-width="2"/>
    <path d="M93 157h257m-259 58h253" stroke="#e0c1a1" opacity=".57" stroke-width="1.8"/>
    <path d="M460 143h93l14 14v54l-14 15h-94l-14-13v-55Z" fill="#503c2b" stroke="#261a13" stroke-width="3"/>
    <path d="M465 146h86l11 11v51l-11 12h-87l-12-10v-50Z" fill="url(#brass)" stroke="#493020" stroke-width="2"/>
    <path d="M459 160h47v46h-47l-12-10v-25Z" fill="#241a16" stroke="#744d34" stroke-width="2"/>
    <path d="M462 163h39v39h-39l-9-8v-24Z" fill="url(#slot)"/>
    <g class="tongue" transform="translate(0 0)">
     <path d="M148 164h204l21 10v20l-21 10H148Z" fill="url(#brass)" stroke="#332117" stroke-width="2.5"/>
     <path d="M158 168h193l17 7M165 197h187" stroke="#f9d399" stroke-width="1.65" opacity=".64"/>
     <path d="M301 171h54v26h-54Z" fill="url(#grain)" opacity=".68"/>
     <path d="M144 152l61 1 12 12v43l-11 11-61-1-12-12v-41Z" fill="#382920" stroke="#241912" stroke-width="2.8"/>
     <path d="M146 158h57l8 9v37l-8 9h-57l-8-9v-36Z" fill="url(#plate)" stroke="#241912" stroke-width="2"/>
     <path d="M144 166h61v38h-61Z" fill="url(#grip)" opacity=".87"/>
     <path d="M165 166h6v39h-6Z" fill="#b33626"/>
    </g>
    <path d="M507 161h41v46h-42v-8l8-7v-17l-7-5Z" fill="url(#brass)" stroke="#483021" stroke-width="2"/>
    <path d="M515 165h30" stroke="#f7d39c" stroke-width="1.4"/>
    ${[[43,48],[590,47],[42,215],[591,215],[551,184],[78,184]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*39})"><circle r="6.4" fill="#9b8161" stroke="#32251e" stroke-width="1.5"/><path d="M-3 0h6" stroke="#372b24" stroke-width="1.7"/></g>`).join('')}
    <path d="m428 269 132-6 11 16-135 8Z" fill="#e9d2a7" stroke="#5f442f" stroke-width="1.7"/>
    <text x="442" y="279" fill="#783126" font-size="9" font-weight="900" letter-spacing="1.3">ENGAGE TO ISOLATE</text>
   </svg>
   <span class="control-line"><span>Booth latch · toggle</span><output aria-live="off">Open</output></span>
   </button>`;
   this.#button=root.querySelector('button');this.#tongue=root.querySelector('.tongue');this.#flag=root.querySelector('.flag');this.#flagText=root.querySelector('.flag-text');this.#live=root.querySelector('output');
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
  connectedCallback(){reduced.addEventListener('change',this.#preference);this.#draw(false)}
  disconnectedCallback(){reduced.removeEventListener('change',this.#preference);this.#stop()}
  attributeChangedCallback(name,old,next){if(this.isConnected&&old!==next)this.#draw(name==='checked')}
  #stop(){this.#tongueMotion?.cancel();this.#flagMotion?.cancel()}
  #draw(animate){
   const to=this.checked?travel:0;
   const from=getComputedStyle(this.#tongue).transform;
   this.#stop();
   this.#button.disabled=this.disabled;
   this.#button.setAttribute('aria-pressed',String(this.checked));
   this.#tongue.style.transform='translateX('+to+'px)';
   this.#flagText.textContent=this.checked?'LOCKED':'OPEN';
   this.#live.value=this.checked?'Locked':'Open';
   if(!animate||this.disabled||reduced.matches)return;
   const s=this.checked?1:-1;
   this.#tongueMotion=this.#tongue.animate([
    {transform:from},{transform:'translateX('+(to-s*19)+'px)',offset:.47,easing:'cubic-bezier(.35,0,.84,.84)'},
    {transform:'translateX('+(to+s*4)+'px)',offset:.68},{transform:'translateX('+(to-s*1.6)+'px)',offset:.85},
    {transform:'translateX('+to+'px)'}
   ],{duration:412,easing:'ease-out'});
   this.#flagMotion=this.#flag.animate([
    {transform:'translateY(-22px)',opacity:0,offset:0},{transform:'translateY(-22px)',opacity:0,offset:.53},
    {transform:'translateY(2px)',opacity:1,offset:.81},{transform:'translateY(0px)',opacity:1}
   ],{duration:412,easing:'ease-out'});
  }
 }
 customElements.define(tag,BoothLatch);
})();
