(() => {
 const TAG='stencilkit-ui-splice-mark';
 if(customElements.get(TAG))return;
 const MAX=300,X=88,W=465,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const clean=v=>Math.max(0,Math.min(MAX,Number.isFinite(Number(v))?Math.round(Number(v)):0));
 const time=n=>String(Math.floor(n/10)).padStart(2,'0')+'.'+(n%10);
 const x=n=>X+n*W/MAX;
 class SpliceMark extends HTMLElement{
  static observedAttributes=['value','disabled'];
  #rail;#input;#marker;#blade;#imprint;#digits;#time;#film;#drag;#motion;
  #onReduce=()=>{if(reduce.matches)this.#motion?.cancel()};
  constructor(){
   super();
   const s=this.attachShadow({mode:'open'});
   s.innerHTML=`
   <style>
    :host{display:block;width:min(100%,40rem);color:#221b17;font-family:system-ui,sans-serif}
    svg{display:block;width:100%;height:auto;overflow:visible}
    .rail{touch-action:none;cursor:ew-resize}
    :host([disabled]) .rail{cursor:default}
    .marker,.imprint{transition:transform 180ms cubic-bezier(.22,.7,.26,1)}
    :host([data-drag]) .marker,:host([data-drag]) .imprint{transition:none}
    @media(prefers-reduced-motion:reduce){.marker,.imprint{transition:none}}
    .bar{margin:.15rem 3%;padding:.35rem .7rem;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.55rem;border:2px solid #2b211b;background:#f6ead1;box-shadow:2px 3px #2b211b}
    label,output{font:850 clamp(.69rem,3vw,.95rem)/1.3 system-ui;letter-spacing:.035em}
    output{min-width:5.8ch;text-align:right;color:#9b2119}
    input{margin:0;min-width:0;width:100%;height:36px;accent-color:#a82d23}
    input:focus-visible{outline:2px solid #922216;outline-offset:3px}
    :host([disabled]) .bar{opacity:.65}
   </style>
   <svg viewBox="0 0 640 306" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="grain" width="11" height="9" patternUnits="userSpaceOnUse"><path d="M1 1h3m3 4h3M2 7h2" stroke="#352419" stroke-width=".65" opacity=".4"/></pattern>
     <pattern id="holes" width="15" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="3" x="2" y="3" fill="#38211a"/></pattern>
     <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#e6d1a7"/><stop offset=".43" stop-color="#ad9472"/><stop offset="1" stop-color="#cfb58b"/></linearGradient>
     <linearGradient id="tape" x2="0" y2="1"><stop stop-color="#5e4334"/><stop offset=".47" stop-color="#99715b"/><stop offset="1" stop-color="#6a4636"/></linearGradient>
    </defs>
    <path d="M35 70l560-7 25 31-12 154-572 14L20 226 17 104Z" fill="#b03926"/>
    <path d="M33 67h570l16 22v142l-22 18H30l-10-20V91Z" fill="#281c17" stroke="#20110d" stroke-width="3"/>
    <path d="M34 68h565l14 18v137l-20 18H34l-11-17V91Z" fill="url(#metal)" stroke="#241b15" stroke-width="3"/>
    <path d="M34 68h565l14 18v137l-20 18H34l-11-17V91Z" fill="url(#grain)"/>
    <path d="m51 79 188 1-1 32-186 2Z" fill="#27201a"/><text x="63" y="100" fill="#f9eed4" font-size="18" font-weight="900" letter-spacing="3">SPLICE MARK</text>
    <path d="m406 78 158 2-2 33-155 3Z" fill="#efe1be" stroke="#35261b" stroke-width="2"/>
    <text x="420" y="100" fill="#6c3a2a" font-size="10" font-weight="900" letter-spacing="2">CUE</text><text class="digits" x="540" y="103" text-anchor="end" fill="#a02720" font-size="24" font-family="monospace" font-weight="900">00.0</text>
    <path d="M54 136h533v68H54Z" fill="#241d19" stroke="#3b2c24" stroke-width="4"/>
    <path d="M55 148h532v39H55Z" fill="url(#tape)" stroke="#2b1d15" stroke-width="2"/><path d="M55 148h532v39H55Z" fill="url(#grain)" opacity=".62"/>
    <path d="M56 149h531v8H56zm0 29h531v8H56Z" fill="url(#holes)" opacity=".82"/>
    <path d="M58 168h527" stroke="#efe0b6" opacity=".51" stroke-dasharray="2.2 3.8" stroke-width="1.2"/>
    <path d="M100 163c8 0 8-6 15-6s8 12 17 12 8-8 14-8 5 12 13 12 7-9 17-9 7 6 13 6 6-12 16-12 10 14 19 14 8-7 13-7H508" fill="none" stroke="#eddfaa" stroke-width="1.5" opacity=".47"/>
    <path d="M53 129h535m-535 68h535" stroke="#f4dec0" opacity=".65" stroke-width="2"/>
    ${Array.from({length:31},(_,i)=>`<path d="M${x(i*10)} 209v${i%5===0?10:4}" stroke="#36241c" stroke-width="${i%5===0?2:1}"/>`+(i%5===0?`<text x="${x(i*10)}" y="231" text-anchor="middle" fill="#312019" font-size="8.5" font-weight="800">${i}s</text>`:'' )).join('')}
    <path d="M433 269l140-9 34 15-11 15-178-2Z" fill="#ecdab3" stroke="#38261e" stroke-width="1.5"/>
    <text x="441" y="283" fill="#922a20" font-size="9" font-weight="900" letter-spacing="1.7">DEAD AIR FM / EDIT DESK</text>
    <g class="imprint"><path d="M-1 155v30m-5-18h10m-7 21h4" stroke="#fff0c5" opacity=".83" stroke-width="2"/></g>
    <g class="marker"><g class="blade">
     <path d="M-22 119h38l9 11-5 17H-21l-8-12Z" fill="#241b17" stroke="#190e0a" stroke-width="2.5"/>
     <path d="m-22 119 41 2 6 8-9 8-37-1-7-5Z" fill="#ad3526" stroke="#351e16" stroke-width="2"/>
     <path d="M-7 143H6l-2 19-4 9-4-9Z" fill="#ecd8b6" stroke="#382719" stroke-width="1.5"/>
     <path d="m-12 127 23 1" stroke="#eac69a" opacity=".83" stroke-width="2" stroke-dasharray="3 2"/>
    </g></g>
    <rect class="rail" x="65" y="119" width="510" height="87" fill="transparent"/>
   </svg>
   <div class="bar"><label for="cue">Cue position</label><input id="cue" type="range" min="0" max="30" step=".1" value="0"><output aria-live="off">00.0 s</output></div>`;
   this.#film=s.querySelector('svg');this.#rail=s.querySelector('.rail');this.#input=s.querySelector('input');
   this.#marker=s.querySelector('.marker');this.#imprint=s.querySelector('.imprint');this.#blade=s.querySelector('.blade');
   this.#digits=s.querySelector('.digits');this.#time=s.querySelector('output');
   this.#input.addEventListener('input',e=>{e.stopPropagation();this.#render(this.#fromInput())});
   this.#input.addEventListener('change',e=>{e.stopPropagation();this.#commit(this.#fromInput())});
   this.#rail.addEventListener('pointerdown',e=>{
    if(this.disabled||e.button!==0||this.#drag)return;
    this.#drag={id:e.pointerId,next:this.#tenths};
    this.setAttribute('data-drag','');this.#rail.setPointerCapture(e.pointerId);this.#track(e);
   });
   this.#rail.addEventListener('pointermove',e=>this.#track(e));
   this.#rail.addEventListener('pointerup',e=>{
    if(this.#drag?.id!==e.pointerId)return;
    this.#track(e);const next=this.#drag.next;this.#cancel(false);this.#commit(next);
   });
   for(const type of ['pointercancel','lostpointercapture'])this.#rail.addEventListener(type,e=>{if(this.#drag?.id===e.pointerId)this.#cancel(true)});
  }
  get #tenths(){return clean(Number(this.getAttribute('value'))*10)}
  get value(){return this.#tenths/10}
  set value(v){this.setAttribute('value',String(clean(Number(v)*10)/10))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#onReduce);this.#render(this.#tenths)}
  disconnectedCallback(){reduce.removeEventListener('change',this.#onReduce);this.#cancel(false);this.#motion?.cancel()}
  attributeChangedCallback(){this.#cancel(false);this.#render(this.#tenths)}
  #fromInput(){return clean(Number(this.#input.value)*10)}
  #track(e){
   if(this.#drag?.id!==e.pointerId)return;
   const m=this.#film.getScreenCTM();if(!m)return;
   const {x:p}=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
   this.#drag.next=clean((p-X)*MAX/W);this.#render(this.#drag.next);
  }
  #cancel(restore){
   if(!this.#drag)return;
   const {id}=this.#drag;this.#drag=null;this.removeAttribute('data-drag');
   if(this.#rail.hasPointerCapture(id))this.#rail.releasePointerCapture(id);
   if(restore)this.#render(this.#tenths);
  }
  #render(n){
   this.#input.disabled=this.disabled;this.#input.value=String(n/10);
   this.#input.setAttribute('aria-valuetext',time(n)+' seconds');
   this.#digits.textContent=time(n);this.#time.value=time(n)+' s';
   this.#marker.style.transform='translateX('+x(n)+'px)';
   this.#imprint.style.transform='translateX('+x(this.#tenths)+'px)';
  }
  #commit(n){
   if(this.disabled){this.#render(this.#tenths);return}
   if(n===this.#tenths){this.#render(n);return}
   this.value=n/10;
   const from=getComputedStyle(this.#blade).transform;
   this.#motion?.cancel();
   if(!reduce.matches)this.#motion=this.#blade.animate([
    {transform:from},{transform:'translateY(-6px)',offset:.25},
    {transform:'translateY(9px)',offset:.61},{transform:'translateY(-2px)',offset:.81},
    {transform:'translateY(0px)'}
   ],{duration:315,easing:'cubic-bezier(.2,.6,.36,1)'});
   this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:n/10}}));
  }
 }
 customElements.define(TAG,SpliceMark);
})();
