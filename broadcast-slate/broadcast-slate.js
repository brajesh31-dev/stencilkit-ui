(() => {
 const tag='stencilkit-ui-broadcast-slate';
 if(customElements.get(tag))return;
 const cards={
  preview:{code:'01',name:'Preview',legend:'CHECK THE FRAME',badge:'BEFORE TRANSMISSION',accent:'#7b552e',flash:'#7a7742'},
  air:{code:'02',name:'Air',legend:'PROGRAM ACTIVE',badge:'PRESENTATION MODE',accent:'#a22e22',flash:'#d73c2d'},
  cut:{code:'03',name:'Cut',legend:'SIGNAL CUT',badge:'STANDBY / NO OUTPUT',accent:'#463331',flash:'#7b4c45'}
 };
 const parse=value=>Object.hasOwn(cards,value)?value:'preview';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 class BroadcastSlate extends HTMLElement {
  static observedAttributes=['value','disabled'];
  #radios;#deck;#old;#stock;#incomingInk;#roller;#light;#status;#animations=[];
  #onReduce=()=>{if(reduce.matches)this.#rest(this.value)};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
    <style>
     :host{display:block;width:min(100%,43rem);color:#271a15;font:750 1rem/1.25 system-ui,sans-serif}
     svg{display:block;width:100%;height:auto;overflow:visible}
     .plate{position:relative;margin:0}
     fieldset{border:0;margin:.2rem 3% 0;padding:0;min-width:0}
     legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
     .choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.58rem}
     label{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:44px;gap:.42em;padding:.25em .15em;background:#f6e7c8;border:2px solid #2c1c15;box-shadow:3px 3px #2c1c15;color:#2c1c15;font:900 clamp(.67rem,2.7vw,1rem)/1.2 system-ui;letter-spacing:.07em;text-transform:uppercase;cursor:pointer}
     label:has(:checked){background:#35231e;color:#fff0cc}
     label:has(:disabled){opacity:.6;cursor:default}
     label:focus-within{outline:3px solid #ab2e21;outline-offset:3px}
     input{width:.83rem;height:.83rem;margin:0;accent-color:#b02f24}
     output{display:block;margin:.72rem 3% 0;color:#4c2d1f;font:900 clamp(.66rem,2.5vw,.78rem)/1.2 ui-monospace,monospace;letter-spacing:.10em;text-transform:uppercase}
     .roller{transform-origin:484px 259px}
    </style>
    <figure class="plate"><svg viewBox="0 0 680 327" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="flecks" width="9" height="10" patternUnits="userSpaceOnUse"><path d="M1 1h3m2 2h2M0 5h4m1 4h2" fill="none" stroke="#5b3b2f" stroke-width=".65" opacity=".46"/></pattern>
     <pattern id="rollers" width="7" height="8" patternUnits="userSpaceOnUse"><path d="M0 2h7m-5 4h3" stroke="#c68b65" stroke-width=".56" opacity=".51"/></pattern>
     <linearGradient id="case" x2="0" y2="1"><stop stop-color="#b28f6e"/><stop offset=".5" stop-color="#936c50"/><stop offset="1" stop-color="#655046"/></linearGradient>
     <linearGradient id="ticket" x2="0" y2="1"><stop stop-color="#f7dfac"/><stop offset=".53" stop-color="#eac995"/><stop offset="1" stop-color="#d3ad7f"/></linearGradient>
     <clipPath id="frame"><path d="M132 101h387l12 13v111l-14 13H130l-11-15V115Z"/></clipPath>
    </defs>
    <path d="m47 32 589-12 27 40 2 210-39 29-584 11-23-27 4-224z" fill="#a53524"/>
    <path d="M44 25h594l22 37v209l-27 25H47l-26-26V60Z" fill="#302219" stroke="#221710" stroke-width="4"/>
    <path d="M48 28h583l24 34v199l-25 28H50l-23-28V62Z" fill="url(#case)" stroke="#201612" stroke-width="3"/>
    <path d="M51 32h579l23 31v197l-24 26H53l-23-26V65Z" fill="url(#flecks)" stroke="#e3bd8c" stroke-opacity=".6" stroke-width="1.4"/>
    <path d="m76 41 513-2 7 41-521 2z" fill="#261b16" stroke="#1b110e" stroke-width="2.6"/>
    <text x="92" y="64" fill="#f5dbad" font-size="19" font-weight="950" letter-spacing="3.7">BROADCAST SLATE</text>
    <text x="576" y="61" text-anchor="end" fill="#df946a" font-size="10" font-family="monospace" font-weight="900" letter-spacing="1.9">DEAD AIR FM / PRESS 07</text>
    <path d="M118 90h412l17 20v121l-18 18H119l-17-19V111Z" fill="#2a1c17" stroke="#1c140f" stroke-width="4"/>
    <path d="M127 96h392l19 16v114l-15 18H126l-15-17V114Z" fill="#ad8d69" stroke="#4b3225" stroke-width="2.4"/>
    <g clip-path="url(#frame)">
     <path d="M108 95h429v157H108Z" fill="#422922"/>
     <path d="M108 95h429v157H108Z" fill="url(#rollers)" opacity=".74"/>
     <g class="stock">
      <path d="M122 105 528 104l-1 126-409 5V116Z" fill="url(#ticket)" stroke="#583527" stroke-width="2"/>
      <path d="M125 107h396v124H123Z" fill="url(#flecks)"/>
      <path d="m140 128 20 0m-10-10v19m328-10h20m-10-10v19m0 70v19m-10-9h20m-337-11v19m-10-9h20" stroke="#654737" stroke-width="1.5" opacity=".72"/>
      <path d="M168 141h306v57H168Z" fill="none" stroke="#78503b" stroke-width=".9" stroke-dasharray="1.6 2.1"/>
     </g>
     <g class="incoming-ink">
      <text class="code" x="174" y="135" font-family="monospace" font-size="10" font-weight="950" fill="#47291c">01</text>
      <path class="ink-badge" d="m340 117 127 2v19l-127 2z" fill="#7b552e"/>
      <text class="badge" x="452" y="131" text-anchor="end" font-family="monospace" font-size="7.7" font-weight="900" fill="#f9dfb0">BEFORE TRANSMISSION</text>
      <text class="scene" x="321" y="185" font-size="40" font-weight="950" text-anchor="middle" fill="#7b552e" letter-spacing="3">PREVIEW</text>
      <text class="legend" x="321" y="219" text-anchor="middle" fill="#4b3025" font-family="monospace" font-size="10" font-weight="900" letter-spacing="1.8">CHECK THE FRAME</text>
     </g>
     <g class="deck"></g>
    </g>
    <path d="m134 111 8-12h381l-9 5-366 6z" fill="#1c140f" opacity=".53"/>
    <path d="M123 239h400l-9 7H130Z" fill="#d0ab84"/>
    <path d="M62 115h28v108H61Z" fill="#432b1f" stroke="#211612" stroke-width="2"/>
    <path d="M67 122h18v96H67Z" fill="url(#rollers)"/>
    <path d="M574 100h40l8 7v126h-47l-9-11V111Z" fill="#37241c" stroke="#1f1410" stroke-width="2"/>
    <circle class="light" cx="594" cy="133" r="12" fill="#7a7742" stroke="#1c130f" stroke-width="3"/>
    <path d="m589 128 8 2" stroke="#fed3a0" stroke-width="1.8" opacity=".65"/>
    <path d="M578 159h33v65h-33z" fill="url(#rollers)"/>
    <path d="M585 180h17m-17 8h17m-17 8h17" stroke="#d4ab7d" stroke-width="1.5"/>
    <path d="M141 250h397l-9 25H137Z" fill="#4b3429" stroke="#2b1c15"/>
    <text x="157" y="267" fill="#eecb9b" font-family="monospace" font-size="9" font-weight="850" letter-spacing="1.8">RUN ORDER / PREVIEW · AIR · CUT</text>
    <g class="roller"><circle cx="484" cy="259" r="14" fill="#443329" stroke="#221710" stroke-width="2.8"/><circle cx="484" cy="259" r="10" fill="#a17e60" stroke="#30241e"/><path d="M478 256h12v5h-12z" fill="#221714"/></g>
    ${[[48,60],[634,60],[43,259],[635,251]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="7.2" fill="#bb9a78" stroke="#221715" stroke-width="1.8"/><path d="m-3 2 6-4" stroke="#52352a" stroke-width="1.5"/></g>`).join('')}
    </svg></figure>
    <fieldset><legend>Broadcast mode</legend><div class="choices">${Object.entries(cards).map(([key,card])=>`<label><input type="radio" name="scene" value="${key}">${card.name}</label>`).join('')}</div></fieldset>
    <output aria-live="polite">Preview · Check the frame</output>
   `;
   this.#radios=[...root.querySelectorAll('input')];this.#deck=root.querySelector('.deck');
   this.#stock=root.querySelector('.stock');this.#incomingInk=root.querySelector('.incoming-ink');
   this.#roller=root.querySelector('.roller');this.#light=root.querySelector('.light');this.#status=root.querySelector('output');
   root.addEventListener('change',event=>{
    if(!this.#radios.includes(event.target))return;
    event.stopPropagation();
    if(!event.target.checked||this.disabled||event.target.value===this.value)return;
    this.value=event.target.value;
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));
   });
  }
  get value(){return parse(this.getAttribute('value'))}
  set value(v){if(Object.hasOwn(cards,v))this.setAttribute('value',v)}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#onReduce);this.#sync();this.#rest(this.value)}
  disconnectedCallback(){reduce.removeEventListener('change',this.#onReduce);this.#clear()}
  attributeChangedCallback(attr,old,next){
   if(!this.isConnected||old===next)return;
   this.#sync();
   if(attr==='value'&&parse(old)!==parse(next)){
    if(reduce.matches||this.disabled)this.#rest(this.value);
    else this.#print(parse(old),this.value);
   }
   if(attr==='disabled'&&this.disabled)this.#rest(this.value);
  }
  #sync(){
   const next=this.value,card=cards[next];
   this.#radios.forEach(input=>{input.checked=input.value===next;input.disabled=this.disabled});
   this.#status.value=card.name+' · '+card.legend.toLowerCase();
   this.#light.setAttribute('fill',card.flash);
  }
  #apply(node,next){
   const card=cards[next];
   node.querySelector('.code').textContent=card.code;
   node.querySelector('.badge').textContent=card.badge;
   node.querySelector('.ink-badge').setAttribute('fill',card.accent);
   node.querySelector('.scene').textContent=card.name.toUpperCase();
   node.querySelector('.scene').setAttribute('fill',card.accent);
   node.querySelector('.legend').textContent=card.legend;
  }
  #clear(){for(const anim of this.#animations)anim.cancel();this.#animations=[];this.#deck.replaceChildren();this.#old=null}
  #rest(next){this.#clear();this.#apply(this.#incomingInk,next)}
  #print(previous,next){
   // If the paper still occludes the window, choose that visible print rather than resurrecting an intermediate state.
   const covering=this.#old&&this.#animations[0]?.currentTime<210?this.#old:null;
   const sourceStock=covering?.firstElementChild??this.#stock, sourceInk=covering?.lastElementChild??this.#incomingInk;
   const oldStock=sourceStock.cloneNode(true),oldInk=sourceInk.cloneNode(true);
   const start=covering?getComputedStyle(covering).transform:'translateY(0) skewX(0deg)';
   for(const [cloned,source] of [[oldStock,sourceStock],[oldInk,sourceInk]]){
    const pose=getComputedStyle(source);
    cloned.style.transform=pose.transform;cloned.style.opacity=pose.opacity;
   }
   this.#clear();
   const old=document.createElementNS('http://www.w3.org/2000/svg','g');
   old.append(oldStock,oldInk);this.#deck.append(old);this.#old=old;
   if(!covering)this.#apply(oldInk,previous);
   this.#apply(this.#incomingInk,next);
   const easing='cubic-bezier(.22,.67,.34,1)';
   const occlude=old.animate([
    {transform:start,opacity:1},
    {transform:'translateY(-7px) skewX(-2deg)',opacity:1,offset:.19},
    {transform:'translateY(16px) skewX(1.5deg)',opacity:1,offset:.52},
    {transform:'translateY(133px) skewX(3deg)',opacity:1}
   ],{duration:385,easing,fill:'both'});
   const stock=this.#stock.animate([
    {transform:'translateY(-38px)'},{transform:'translateY(5px)',offset:.76},{transform:'translateY(0)'}
   ],{duration:420,delay:78,fill:'backwards',easing});
   const ink=this.#incomingInk.animate([
    {transform:'translate(-8px,-12px)',opacity:0},{transform:'translate(3px,1px)',opacity:.86,offset:.61},
    {transform:'translate(0,0)',opacity:1}
   ],{duration:285,delay:233,fill:'backwards',easing});
   const roller=this.#roller.animate([
    {transform:'rotate(0deg)'},{transform:'rotate(-7deg)',offset:.16},{transform:'rotate(123deg)',offset:.76},{transform:'rotate(117deg)'}
   ],{duration:490,easing});
   this.#animations=[occlude,stock,ink,roller];
   occlude.onfinish=()=>{if(this.#old===old){old.remove();this.#old=null;occlude.cancel()}};
  }
 }
 customElements.define(tag,BroadcastSlate);
})();
