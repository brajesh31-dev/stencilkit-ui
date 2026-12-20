(() => {
 const tag='stencilkit-ui-dead-air-timer';
 if(customElements.get(tag))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const limit=v=>v==null||v===''||!Number.isFinite(Number(v))?10:Math.min(120,Math.max(1,Math.round(Number(v))));
 const label=duration=>String(Math.floor(duration/60)).padStart(2,'0')+':'+String(duration%60).padStart(2,'0');
 const digits={
  '0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg',
  '5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg'
 };
 const segments={
  a:'7,3 47,3 53,8 47,13 7,13 2,8',b:'46,16 52,10 57,15 57,39 52,44 46,38',
  c:'46,54 52,48 57,53 57,77 52,82 46,76',d:'7,79 47,79 53,84 47,89 7,89 2,84',
  e:'0,53 6,48 11,54 11,76 6,82 0,77',f:'0,15 6,10 11,16 11,38 6,44 0,39',
  g:'8,41 45,41 50,46 45,51 8,51 3,46'
 };
 class DeadAirTimer extends HTMLElement {
  static observedAttributes=['duration','disabled'];
  #input;#buttons;#visible;#readout;#stateMark;#tape;#digits;#frame=0;#deadline=null;#remaining=10000;#state='ready';#last='';
  #preference=()=>this.#paint();
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
   <style>
    :host{display:block;width:min(100%,40rem);font-family:system-ui,sans-serif;color:#281d17;container-type:inline-size}
    svg{display:block;width:100%;height:auto;overflow:visible}
    .segment{fill:#714235;opacity:.43}
    .segment[data-lit]{fill:#e9553c;opacity:1}
    .controls{margin:.15rem 3% .45rem;display:grid;grid-template-columns:auto minmax(3.1rem,1fr) repeat(3,minmax(0,1fr));gap:clamp(.17rem,1.65cqw,.55rem);align-items:center}
    button,input{box-sizing:border-box;min-width:0;min-height:44px;background:#fcf1d3;color:#291c16;border:1.5px solid #38261e;font:830 clamp(.64rem,2.65cqw,.97rem)/1.2 system-ui}
    button{cursor:pointer;padding:.3rem .12rem}
    button:first-of-type{background:#36261f;color:#fff0ce}
    button:disabled,input:disabled{opacity:.58;cursor:default}
    button:focus-visible,input:focus-visible{outline:2px solid #a22f24;outline-offset:2px}
    input{padding:.2rem .15rem .2rem .35rem;width:100%}
    label{font:900 clamp(.57rem,2.8cqw,.82rem)/1 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.07em}
    .read{display:flex;justify-content:space-between;gap:.5rem;margin:.5rem 3% 0;color:#87281d;font:900 .69rem/1.2 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
   </style>
   <svg viewBox="0 0 640 296" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="grain" width="11" height="9" patternUnits="userSpaceOnUse"><path d="M1 1h3m3 4h3M2 7h2" stroke="#39271d" stroke-width=".66" opacity=".42"/></pattern>
     <pattern id="tape" width="13" height="11" patternUnits="userSpaceOnUse"><rect width="13" height="11" fill="#ab382d"/><path d="M0 1l5 6m3-7 5 7" stroke="#e78a62" opacity=".58" stroke-width="1.2"/></pattern>
     <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#d0ad7d"/><stop offset=".55" stop-color="#a68663"/><stop offset="1" stop-color="#795a42"/></linearGradient>
     <clipPath id="channel"><path d="M86 210h468v24H86Z"/></clipPath>
    </defs>
    <path d="m25 37 591-16 1 240-574 14-22-17Z" fill="#b13728" opacity=".76"/>
    <path d="M31 26h578l13 15v204l-16 17H32l-15-18V42Z" fill="#231a15" stroke="#35241d" stroke-width="3"/>
    <path d="M34 25h571l13 14v201l-14 17H33l-12-16V41Z" fill="url(#rim)" stroke="#2d211a" stroke-width="2.5"/>
    <path d="M34 26h570l12 14v201l-14 15H34l-12-15V41Z" fill="url(#grain)"/>
    <path d="m67 46 225 2-2 37-223-1Z" fill="#e9c995" stroke="#4c3526" stroke-width="1.7"/>
    <path d="m68 47 223 2-2 34-221-1Z" fill="url(#grain)"/>
    <text x="82" y="60" fill="#963522" font-size="8.5" font-weight="900" letter-spacing="2.1">DEAD AIR FM / TRANSMISSION</text>
    <text x="82" y="77" fill="#2e2118" font-size="19" font-weight="900" letter-spacing="1.6">DEAD AIR TIMER</text>
    <path d="M359 54h212l-2 26H359Z" fill="#2f211a"/>
    <circle class="lamp" cx="369" cy="67" r="4.4" stroke="#1f1512" fill="#a85b4e"/>
    <text class="panel-state" x="381" y="71" fill="#f1d7a8" font-size="11" font-weight="850" letter-spacing="2.4">READY</text>
    <path d="M82 95h475l11 12v75l-10 12H83l-11-12v-75Z" fill="#6b4d38" stroke="#382720" stroke-width="2.5"/>
    <path d="M91 101h458l10 10v63l-10 10H91l-11-10v-63Z" fill="#2b211d" stroke="#201614" stroke-width="2"/>
    ${[172,234,348,410].map((x,i)=>`<g transform="translate(${x} 111) scale(.72)" class="wheel" data-index="${i}">${Object.entries(segments).map(([id,points])=>`<polygon class="segment" data-segment="${id}" points="${points}"/>`).join('')}</g>`).join('')}
    <circle cx="320" cy="137" r="4.8" fill="#de5238"/><circle cx="320" cy="153" r="4.8" fill="#de5238"/>
    <path d="M74 207h490v33H74Z" fill="#49352a" stroke="#2b211a" stroke-width="2"/>
    <path d="M86 210h468v24H86Z" fill="#2b201b" stroke="#a77455" stroke-width="1.9"/>
    <g clip-path="url(#channel)"><rect class="tape" x="86" y="210" width="468" height="24" fill="url(#tape)"/>
     <path d="M86 217h468m-468 10h468" stroke="#dabc93" stroke-width="1.1" stroke-dasharray="3 7" opacity=".73"/>
    </g>
    ${[[41,47],[599,47],[41,234],[599,234]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*38})"><circle r="6" fill="#a48a68" stroke="#362920" stroke-width="1.5"/><path d="M-3 0h6" stroke="#33251e" stroke-width="1.5"/></g>`).join('')}
   </svg>
   <div class="controls"><label for="length">Sec</label><input id="length" type="number" aria-label="Countdown seconds" min="1" max="120" step="1" value="10">
    <button type="button" class="start">Start</button><button type="button" class="pause">Pause</button><button type="button" class="reset">Reset</button></div>
   <div class="read"><output class="status" aria-live="polite">Ready</output><span class="clock" role="timer" aria-label="Remaining time">00:10</span></div>`;
   this.#input=root.querySelector('input');this.#buttons=[...root.querySelectorAll('button')];
   this.#visible=root.querySelector('.clock');this.#readout=root.querySelector('.status');
   this.#stateMark=root.querySelector('.panel-state');this.#tape=root.querySelector('.tape');
   this.#digits=[...root.querySelectorAll('.wheel')].map(wheel=>[...wheel.querySelectorAll('.segment')]);
   this.#input.addEventListener('change',e=>{
    e.stopPropagation();
    const next=limit(this.#input.value), before=this.duration;
    if(this.disabled||next===before){this.#input.value=String(before);return}
    this.duration=next;
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:next}}));
   });
   this.#buttons[0].onclick=()=>this.start();this.#buttons[1].onclick=()=>this.pause();this.#buttons[2].onclick=()=>this.reset();
  }
  get duration(){return limit(this.getAttribute('duration'))}
  set duration(v){this.setAttribute('duration',String(limit(v)))}
  get value(){return this.duration}
  set value(v){this.duration=v}
  get remaining(){return Math.ceil(this.#milliseconds()/1000)}
  get state(){return this.#state}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#preference);this.#input.value=String(this.duration);this.#paint()}
  disconnectedCallback(){reduce.removeEventListener('change',this.#preference);this.#freeze();this.#paint()}
  attributeChangedCallback(name,old,next){
   if(old===next)return;
   if(name==='duration'){this.#input.value=String(this.duration);this.#reset()}
   else if(this.disabled){this.#freeze();this.#paint()}
   else this.#paint();
  }
  start(){
   if(this.disabled||!this.isConnected||this.#deadline!==null)return;
   if(this.#remaining<=0)this.#remaining=this.duration*1000;
   this.#deadline=performance.now()+this.#remaining;this.#state='running';
   this.#paint();this.#frame=requestAnimationFrame(this.#tick);
  }
  pause(){if(!this.disabled){this.#freeze();this.#paint()}}
  reset(){if(!this.disabled)this.#reset()}
  #reset(){this.#freeze();this.#remaining=this.duration*1000;this.#state='ready';this.#paint()}
  #milliseconds(){return this.#deadline===null?this.#remaining:Math.max(0,this.#deadline-performance.now())}
  #freeze(){
   if(this.#deadline!==null){this.#remaining=this.#milliseconds();this.#deadline=null;this.#state='paused'}
   cancelAnimationFrame(this.#frame);this.#frame=0;
  }
  #tick=()=>{
   if(this.#deadline===null)return;
   if(this.#milliseconds()<=0){
    this.#deadline=null;this.#remaining=0;this.#frame=0;this.#state='elapsed';this.#paint();
    this.dispatchEvent(new CustomEvent('elapsed',{bubbles:true,composed:true,detail:{duration:this.duration}}));
    return;
   }
   this.#paint();this.#frame=requestAnimationFrame(this.#tick);
  };
  #paint(){
   const milliseconds=this.#milliseconds(),seconds=Math.ceil(milliseconds/1000),format=label(seconds);
   if(format!==this.#last){
    this.#last=format;this.#visible.textContent=format;
    [...format.replace(':','')].forEach((n,i)=>{
     for(const segment of this.#digits[i])segment.toggleAttribute('data-lit',digits[n].includes(segment.dataset.segment));
    });
   }
   const fraction=(reduce.matches?seconds*1000:milliseconds)/(this.duration*1000);
   this.#tape.setAttribute('width',String(Math.max(0,Math.min(468,fraction*468))));
   const state=this.#state==='elapsed'?'TIME UP':this.#state.toUpperCase();
   if(this.#readout.value!==state){this.#readout.value=state;this.#stateMark.textContent=state;}
   this.shadowRoot.querySelector('.lamp').setAttribute('fill',this.#state==='elapsed'?'#f46442':this.#state==='running'?'#d3a359':'#a85b4e');
   this.#input.disabled=this.disabled;this.#buttons[0].disabled=this.disabled||this.#state==='running';
   this.#buttons[1].disabled=this.disabled||this.#state!=='running';this.#buttons[2].disabled=this.disabled;
  }
 }
 customElements.define(tag,DeadAirTimer);
})();
