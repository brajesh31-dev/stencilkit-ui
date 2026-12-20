(() => {
 const tag='stencilkit-ui-cartridge-cradle';
 if(customElements.get(tag))return;
 const carts={
  empty:{name:'Empty',stamp:'EMPTY',tone:'#746353',line:'NO CARTRIDGE'},
  ident:{name:'Station Ident',stamp:'STATION IDENT',tone:'#a33727',line:'A01 / STATION ID'},
  bulletin:{name:'News Bulletin',stamp:'NEWS BULLETIN',tone:'#4f6258',line:'B12 / NEWS DESK'},
  signoff:{name:'Night Sign-off',stamp:'NIGHT SIGN-OFF',tone:'#775333',line:'C07 / CLOSE OUT'}
 };
 const normalize=v=>Object.hasOwn(carts,v)?v:'empty';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 class CartridgeCradle extends HTMLElement {
  static observedAttributes=['value','disabled'];
  #selector;#cartridge;#shadow;#clip;#lamp;#num;#station;#stamp;#status;
  #animation;#clipAnimation;#shadowAnimation;#shown='empty';#epoch=0;
  #onReduce=()=>{if(reduce.matches)this.#rest(this.value)};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
    <style>
     :host{display:block;width:min(100%,39rem);color:#2b1e17;font:750 1rem/1.24 system-ui,sans-serif}
     svg{display:block;width:100%;height:auto;overflow:visible}
     .bay{margin:0;position:relative;isolation:isolate}
     .cart{transform-origin:310px 166px}
     .clip{transform-origin:386px 145px}
     .toolbar{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.5rem;align-items:center;margin:.4rem 3% 0}
     label{font:900 clamp(.69rem,2.7vw,.95rem)/1.1 system-ui;letter-spacing:.035em}
     select{box-sizing:border-box;width:100%;min-height:44px;color:#2b1e17;background:#f6e8cb;border:2px solid #30221a;box-shadow:3px 3px #30221a;padding:.3em .5em;font:850 clamp(.71rem,2.85vw,1rem)/1.3 system-ui}
     select:focus-visible{outline:3px solid #a82c20;outline-offset:3px}
     select:disabled{opacity:.63}
     output{display:block;margin:.75rem 3% 0;text-transform:uppercase;color:#492b1f;letter-spacing:.075em;font:850 clamp(.68rem,2.7vw,.76rem)/1.2 ui-monospace,monospace}
    </style>
    <figure class="bay"><svg viewBox="0 0 630 354" aria-hidden="true" focusable="false">
     <defs>
      <pattern id="marks" width="9" height="11" patternUnits="userSpaceOnUse"><path d="M1 1h3m2 3h3M0 8h5M3 10h2" fill="none" stroke="#553a2a" stroke-width=".6" opacity=".52"/></pattern>
      <pattern id="screen" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 1h6m-4 3h2" fill="none" stroke="#ebc995" stroke-width=".5" opacity=".4"/></pattern>
      <linearGradient id="face" x2="0" y2="1"><stop stop-color="#e0c296"/><stop offset=".45" stop-color="#b19170"/><stop offset="1" stop-color="#92745f"/></linearGradient>
      <linearGradient id="cartridge" x2="0" y2="1"><stop stop-color="#625049"/><stop offset=".5" stop-color="#49342a"/><stop offset="1" stop-color="#27201e"/></linearGradient>
      <linearGradient id="heel" x2="0" y2="1"><stop stop-color="#e5c398"/><stop offset=".48" stop-color="#8c6e5a"/><stop offset="1" stop-color="#4e3a2d"/></linearGradient>
     </defs>
     <path d="m54 111 523-16 30 31 8 183-29 21-528 11-28-24L21 145z" fill="#a12c23"/>
     <path d="M46 104h530l28 20 5 177-21 24H49l-24-22V132Z" fill="#34241a" stroke="#201410" stroke-width="4"/>
     <path d="M48 106h526l25 20 4 168-22 24H51l-21-23V137Z" fill="url(#face)" stroke="#221611" stroke-width="3"/>
     <path d="M49 109h522l26 21 4 162-19 23H53l-21-22V137Z" fill="url(#marks)" stroke="#f3d5a6" stroke-opacity=".44"/>
     <path d="M55 129h142l-3 52-139-1z" fill="#35231d" stroke="#1d1411" stroke-width="2"/>
     <text x="64" y="151" font-size="12" font-weight="950" fill="#ffe6ba" letter-spacing="1.2">CART CRADLE</text>
     <text x="65" y="168" font-size="8.5" font-family="monospace" fill="#df7853" font-weight="900" letter-spacing="1">DEAD AIR FM  /  07</text>
     <path d="M59 210h133l5 15-6 53H56l-4-24Z" fill="#472d24" stroke="#201511" stroke-width="2.5"/>
     <path d="M65 219h118v48H64Z" fill="url(#screen)" stroke="#987257" stroke-width="1.7"/>
     <path d="M72 226h101v33H73Z" fill="#e6c297" stroke="#291b15"/>
     <text x="74" y="245" font-size="10" font-family="monospace" font-weight="900" fill="#321d16" class="num">EMPTY</text>
     <path d="M119 249h42" stroke="#70563e" stroke-dasharray="1 2"/>
     <path d="M229 124h176l31 27v118l-18 29H212l-15-18V155Z" fill="#2a1c18" stroke="#1b100e" stroke-width="3.5"/>
     <path d="M235 131h165l25 23v112l-14 25H219l-16-15V156Z" fill="#5a3e33" stroke="#ac8a6d" stroke-width="1.5"/>
     <path d="M241 140h154l19 17v101l-14 22H227l-13-15V160Z" fill="#211815"/>
     <path d="M234 143h167l15 19v98l-16 19H227l-15-15V161Z" fill="url(#screen)" opacity=".66"/>
     <path d="M225 154h18v101l-7 15h-14V172zm174 2h14l1 105-12 15h-15l10-22z" fill="#947455" stroke="#2b1f19" stroke-width="2.5"/>
     <path d="M222 253h164l17 11-11 16H228z" fill="#81634b" stroke="#201611" stroke-width="2"/>
     <path d="M227 269h158" stroke="#d3b188" stroke-width="1.6" opacity=".68"/>
     <ellipse class="cast-shadow" cx="315" cy="258" rx="75" ry="19" fill="#130e0c" opacity=".71"/>
     <g class="cart">
      <path d="M235 91h148l8 13v103l-14 18H239l-13-14V105Z" fill="#271d19" stroke="#1b110e" stroke-width="3"/>
      <path d="M241 91h137l13 14v96l-14 15H241l-10-11V106Z" fill="url(#cartridge)" stroke="#2e211d" stroke-width="2.5"/>
      <path d="M244 96h130l12 14v94l-12 7H246l-10-9v-94Z" fill="url(#screen)"/>
      <path d="m249 113 120-1 4 10-3 42-125 1z" fill="#e8d3ab" stroke="#1e1511" stroke-width="2.4"/>
      <path class="stripe" d="M249 117h116v11H249z" fill="#a33727"/>
      <text class="stamp" x="252" y="146" font-size="12" font-weight="950" fill="#2c1e18" letter-spacing="1">STATION IDENT</text>
      <path d="M253 154h77" stroke="#865239" stroke-width=".8" stroke-dasharray="1 2"/>
      <path d="M248 175h125v25H248Z" fill="#211610" stroke="#9a7860" stroke-width="1.4"/>
      <path d="m254 178 24 0v8h-24zm84 0h23v8h-23z" fill="#b69c79"/>
      <path d="M267 195h77" stroke="#a08369" stroke-width="2.7" stroke-dasharray="2 3"/>
      <path d="M376 188h14v11h-14z" fill="#211615"/>
     </g>
     <path d="M225 259h164l10 8-10 14H228l-8-14Z" fill="url(#heel)" stroke="#1e1513" stroke-width="2.5"/>
     <g class="clip">
      <path d="M393 186h17v32l-9 12-15-5v-18l7-5z" fill="#b98d64" stroke="#281a15" stroke-width="2"/>
      <path d="M390 219h12m-5-23h8" stroke="#473023" stroke-width="1.2"/>
     </g>
     <path d="M452 128h119l14 15v94l-14 16H455l-11-17v-94Z" fill="#453126" stroke="#2a1a16" stroke-width="2.6"/>
     <path d="m456 136 110 0 9 9v87l-10 11H458l-7-9v-86Z" fill="url(#screen)" stroke="#ad8b64" stroke-width="1.15"/>
     <circle class="lamp" cx="514" cy="178" r="13" fill="#604834" stroke="#2d1c16" stroke-width="3.2"/>
     <path d="m505 171 15 3" stroke="#f8c593" opacity=".52" stroke-width="1.2"/>
     <text class="station" x="513" y="212" text-anchor="middle" fill="#e8c292" font-family="monospace" font-size="8" font-weight="900" letter-spacing=".4">NO CARTRIDGE</text>
     ${[[44,124],[583,124],[43,299],[585,296]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="6.8" fill="#bca081" stroke="#201511" stroke-width="2"/><path d="m-3 3 6-6" stroke="#4c372b" stroke-width="1.5"/></g>`).join('')}
    </svg></figure>
    <div class="toolbar"><label for="cartridge-choice">Cartridge</label><select id="cartridge-choice">${Object.entries(carts).map(([key,cart])=>`<option value="${key}">${cart.name}</option>`).join('')}</select></div>
    <output aria-live="polite">Bay empty</output>
   `;
   this.#selector=root.querySelector('select');this.#cartridge=root.querySelector('.cart');this.#shadow=root.querySelector('.cast-shadow');
   this.#clip=root.querySelector('.clip');this.#lamp=root.querySelector('.lamp');this.#num=root.querySelector('.num');
   this.#station=root.querySelector('.station');this.#stamp=root.querySelector('.stamp');this.#status=root.querySelector('output');
   this.#selector.addEventListener('change',event=>{
    event.stopPropagation();
    if(this.disabled||this.value===event.target.value)return;
    this.value=event.target.value;
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));
   });
  }
  get value(){return normalize(this.getAttribute('value'))}
  set value(v){if(Object.hasOwn(carts,v))this.setAttribute('value',v)}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#onReduce);this.#update();this.#rest(this.value)}
  disconnectedCallback(){reduce.removeEventListener('change',this.#onReduce);this.#clear()}
  attributeChangedCallback(attr,old,next){
   if(!this.isConnected||old===next)return;
   this.#update();
   if(attr==='value'&&normalize(old)!==normalize(next))this.#drive(this.value);
   if(attr==='disabled'&&this.disabled)this.#rest(this.value);
  }
  #update(){
   const next=this.value,cart=carts[next],message=next==='empty'?'Bay empty':cart.name+' seated';
   this.#selector.value=next;this.#selector.disabled=this.disabled;
   if(this.#status.value!==message)this.#status.value=message;
   this.#lamp.setAttribute('fill',next==='empty'?'#604834':'#b73725');
   this.#num.textContent=next==='empty'?'EMPTY':cart.line.slice(0,3);
   this.#station.textContent=cart.line;
  }
  #paint(next){
   this.#shown=next;this.#stamp.textContent=carts[next].stamp;
   this.shadowRoot.querySelector('.stripe').setAttribute('fill',carts[next].tone);
  }
  #clear(){this.#epoch++;this.#animation?.cancel();this.#clipAnimation?.cancel();this.#shadowAnimation?.cancel()}
  #rest(next){
   this.#clear();this.#paint(next);
   this.#cartridge.style.transform='translate(0px, 40px) rotate(0deg)';this.#cartridge.style.opacity=next==='empty'?'0':'1';
   this.#shadow.style.opacity=next==='empty'?'.22':'.71';
  }
  #drive(next){
   if(reduce.matches||this.disabled){this.#rest(next);return}
   const from=getComputedStyle(this.#cartridge).transform, opacity=Number(getComputedStyle(this.#cartridge).opacity);
   this.#clear();
   const epoch=this.#epoch,shown=this.#shown;
   const park='translate(-34px,-51px) rotate(-12deg)', seat='translate(0px,40px) rotate(0deg)';
   const insert=initial=>{
    if(this.#epoch!==epoch||!this.isConnected)return;
    this.#paint(next);
    this.#cartridge.style.opacity='1';this.#cartridge.style.transform=seat;
    this.#shadow.style.opacity='.71';
    this.#animation=this.#cartridge.animate([
     {transform:initial,opacity:shown==='empty'?0:1},{transform:'translate(-21px,-42px) rotate(-10deg)',opacity:1,offset:.24},
     {transform:'translate(-3px,17px) rotate(-2deg)',opacity:1,offset:.61},
     {transform:'translate(1px,45px) rotate(.7deg)',opacity:1,offset:.82},
     {transform:seat,opacity:1}
    ],{duration:510,easing:'cubic-bezier(.21,.65,.28,1)'});
    this.#clipAnimation=this.#clip.animate([
     {transform:'translateX(0)'},{transform:'translateX(7px)',offset:.39},{transform:'translateX(-1.5px)',offset:.73},{transform:'translateX(0)'}
    ],{duration:165,delay:300,fill:'none',easing:'ease-out'});
    this.#shadowAnimation=this.#shadow.animate([{opacity:.28},{opacity:.71}],{duration:510});
   };
   if(opacity<=.01||shown==='empty'){if(next==='empty')this.#rest(next);else insert(park);return}
   if(next===shown){insert(from);return}
   this.#cartridge.style.opacity='0';this.#cartridge.style.transform=park;this.#shadow.style.opacity='.22';
   this.#animation=this.#cartridge.animate([
    {transform:from,opacity},{transform:'translate(1px,45px) rotate(.7deg)',opacity,offset:.14},
    {transform:'translate(-10px,0px) rotate(-5deg)',opacity,offset:.53},{transform:park,opacity:0}
   ],{duration:290,easing:'cubic-bezier(.3,.06,.65,1)'});
   this.#animation.onfinish=()=>{if(this.#epoch===epoch&&this.isConnected){if(next==='empty')this.#rest(next);else insert(park)}};
  }
 }
 customElements.define(tag,CartridgeCradle);
})();
