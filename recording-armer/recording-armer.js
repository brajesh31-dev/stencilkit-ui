(() => {
 const tag='stencilkit-ui-recording-armer';
 if(customElements.get(tag))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 class RecordingArmer extends HTMLElement {
  static observedAttributes=['armed','guard-open','disabled'];
  #guard;#arm;#shield;#lever;#flag;#label;#light;#status;
  #guardMotion;#flagMotion;#leverMotion;
  #onReduce=()=>{if(reduce.matches)this.#stop()};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
    <style>
     :host{display:block;width:min(100%,39rem);color:#241914;font-family:system-ui,sans-serif}
     svg{display:block;width:100%;height:auto;overflow:visible}
     .operating{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem;margin:.05rem 3% 0}
     button{min-height:44px;padding:.5em .2em;border:2px solid #291c18;color:#291c18;background:#f6e7c8;box-shadow:3px 3px #291c18;font:850 clamp(.72rem,2.9vw,1rem)/1.15 system-ui;cursor:pointer}
     button:not(:disabled):hover{background:#f7dba7}
     button:focus-visible{outline:3px solid #aa2b23;outline-offset:3px}
     button[aria-pressed="true"]{background:#42231e;color:#fff1d1}
     button:disabled{opacity:.61;cursor:default}
     output{display:block;color:#452e25;font:850 .75rem/1.3 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;margin:.8rem 3% 0}
    </style>
    <svg viewBox="0 0 620 333" aria-hidden="true" focusable="false">
     <defs>
      <pattern id="grain" width="9" height="11" patternUnits="userSpaceOnUse"><path d="M0 2h3m2 3h3M1 9h3" stroke="#4c3428" stroke-width=".66" opacity=".42"/></pattern>
      <pattern id="metal" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M0 1h8M1 3h5m-3 3h4" stroke="#e5bf9a" stroke-width=".7" opacity=".45"/></pattern>
      <linearGradient id="panel" x2="0" y2="1"><stop stop-color="#e2c399"/><stop offset=".42" stop-color="#b8a084"/><stop offset="1" stop-color="#ad8c6c"/></linearGradient>
      <linearGradient id="guard" x2="0" y2="1"><stop stop-color="#d66c49"/><stop offset=".43" stop-color="#a83e2c"/><stop offset="1" stop-color="#63271e"/></linearGradient>
      <linearGradient id="handle" x2="0" y2="1"><stop stop-color="#e8d0a1"/><stop offset=".56" stop-color="#675449"/><stop offset="1" stop-color="#312520"/></linearGradient>
      <clipPath id="flag-slot"><path d="M350 159h198v74H350Z"/></clipPath>
     </defs>
     <path d="M47 102l526-11 31 29 4 180-26 21-548-2-22-22V131z" fill="#a52e24"/>
     <path d="M37 99h542l24 25v170l-21 20H42l-23-22V122Z" fill="#30221a" stroke="#211610" stroke-width="4"/>
     <path d="M40 101h536l22 24v162l-19 18H44l-21-19V126Z" fill="url(#panel)" stroke="#160f0e" stroke-width="3"/>
     <path d="M40 101h536l22 24v162l-19 18H44l-21-19V126Z" fill="url(#grain)"/>
     <path d="M358 118l189-2v31l-191 2z" fill="#281915" stroke="#45332a" stroke-width="2"/>
     <text x="371" y="136" fill="#f1d7a5" font-size="13" font-weight="900" letter-spacing="2.2">RECORDING ARMER</text>
     <path d="M59 117h238l24 20v116l-17 18H64l-17-16V134z" fill="#30211c" stroke="#201511" stroke-width="3"/>
     <path d="M68 132h224l15 20v91l-13 17H70l-11-12V148Z" fill="#594537" stroke="#886a51" stroke-width="2"/>
     <path d="M78 142h204l11 13v89H73v-90Z" fill="url(#metal)" opacity=".59"/>
     <g transform="translate(181 197)">
      <circle r="35" fill="#29201f" stroke="#b38e65" stroke-width="3"/><circle r="28" fill="#514033" stroke="#211614" stroke-width="2"/>
      <ellipse rx="19" ry="17" fill="#231918" stroke="#8c654e" stroke-width="2"/>
     </g>
     <g class="lever" style="transform-origin:181px 197px">
      <path d="M173 193 169 170l6-11h13l8 10-5 25 1 19-8 9h-7l-8-10z" fill="url(#handle)" stroke="#261914" stroke-width="2.8"/>
      <path d="M174 170h17m-17 5h16" stroke="#27201c" stroke-width="1.4"/>
      <path d="M172 211h16" stroke="#a83225" stroke-width="3"/>
     </g>
     <path d="M61 254h241v19H61Z" fill="#241915"/>
     <path d="M70 259h231" stroke="#b3a284" stroke-dasharray="1 4" stroke-width="1.2"/>
     <path d="M344 154h210l11 11v69l-11 12H343l-10-12v-66Z" fill="#482f28" stroke="#211713" stroke-width="3"/>
     <path d="M349 159h200v76H348Z" fill="#281a16" stroke="#957256" stroke-width="2"/>
     <g clip-path="url(#flag-slot)">
      <path d="M349 159h200v75H349Z" fill="#382620"/>
      <path d="M350 164h200v62H350Z" fill="url(#grain)"/>
      <g class="flag">
       <path d="m360 171 188-5-4 56-184 4-7-10v-32Z" fill="#a52e24" stroke="#2c1714" stroke-width="2"/>
       <path d="m361 171 185-4-3 54-183 4Z" fill="url(#grain)"/>
       <text x="449" y="207" text-anchor="middle" font-size="24" font-weight="950" fill="#fae6be" letter-spacing="3">ARMED</text>
       <path d="M371 212h151" stroke="#7b2e27" stroke-dasharray="1.2 3"/>
      </g>
      <text class="standby" x="448" y="204" text-anchor="middle" font-size="15" font-weight="900" fill="#e9c68f" letter-spacing="2">SAFE</text>
     </g>
     <path d="M357 251h197l-4 20-192 1z" fill="#dcbf93" stroke="#38251e"/>
     <text x="368" y="264" fill="#443227" font-size="9" font-family="monospace" font-weight="900" letter-spacing="1.3">BOOTH A / RECORD BUS</text>
     <circle class="light" cx="537" cy="261" r="4.5" fill="#5f4738" stroke="#291b18"/>
     ${[[40,121],[576,125],[42,285],[579,287]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="7.5" fill="#ac906e" stroke="#201611" stroke-width="2"/><path d="m-3 3 6-6" stroke="#443028" stroke-width="1.6"/></g>`).join('')}
     <path d="M76 126h203v20H76Z" fill="#47342b" stroke="#231711" stroke-width="2"/>
     <path d="M95 127h164v6H95Z" fill="#ab9077"/>
     <g class="shield" style="transform-origin:178px 137px">
      <path d="M88 145h180l17 21v72l-19 18H92l-17-14v-75Z" fill="#37251b" stroke="#211412" stroke-width="3"/>
      <path d="M91 146h176l14 20v67l-16 16H94l-16-14v-69Z" fill="url(#guard)" stroke="#291715" stroke-width="3"/>
      <path d="M98 153h161l13 17v49l-12 15H99l-10-13v-49Z" fill="url(#metal)" opacity=".52"/>
      <path d="M100 166h160v51H100Z" fill="#823229" stroke="#d78362" stroke-width="1.2"/>
      <text x="178" y="190" text-anchor="middle" font-size="15" font-weight="900" fill="#f7d5a0" letter-spacing="2.3">SAFETY</text>
      <path d="M140 202h76m-65 6h54" stroke="#efaa7a" stroke-width="2.8" opacity=".67"/>
      <path d="M104 229h149v11H104Z" fill="#34201b" stroke="#200f0f" stroke-width="2"/>
     </g>
    </svg>
    <div class="operating">
     <button type="button" class="guard-button" aria-controls="arm-control" aria-expanded="false">Open safety guard</button>
     <button type="button" id="arm-control" aria-pressed="false" disabled>Arm recording</button>
    </div>
    <output aria-live="polite">Safe · Guard closed</output>
   `;
   this.#guard=root.querySelector('.guard-button');this.#arm=root.querySelector('#arm-control');
   this.#shield=root.querySelector('.shield');this.#flag=root.querySelector('.flag');
   this.#lever=root.querySelector('.lever');this.#label=root.querySelector('.standby');
   this.#light=root.querySelector('.light');this.#status=root.querySelector('output');
   this.#guard.addEventListener('click',()=>{if(!this.disabled)this.guardOpen=!this.guardOpen});
   this.#arm.addEventListener('click',()=>{
    if(this.disabled||!this.guardOpen)return;
    this.value=!this.value;
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));
   });
  }
  get value(){return this.hasAttribute('armed')}
  set value(v){this.toggleAttribute('armed',Boolean(v))}
  get guardOpen(){return this.hasAttribute('guard-open')}
  set guardOpen(v){this.toggleAttribute('guard-open',Boolean(v))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#onReduce);this.#update('')}
  disconnectedCallback(){reduce.removeEventListener('change',this.#onReduce);this.#stop()}
  attributeChangedCallback(name,old,next){if(this.isConnected&&old!==next)this.#update(name)}
  #stop(){this.#guardMotion?.cancel();this.#leverMotion?.cancel();this.#flagMotion?.cancel()}
  #update(kind){
   const open=this.guardOpen,on=this.value;
   this.#guard.disabled=this.disabled;
   this.#guard.textContent=open?'Close safety guard':'Open safety guard';
   this.#guard.setAttribute('aria-expanded',String(open));
   this.#arm.disabled=this.disabled||!open;
   this.#arm.textContent=on?'Disarm recording':'Arm recording';
   this.#arm.setAttribute('aria-pressed',String(on));
   this.#label.setAttribute('visibility',on?'hidden':'visible');
   this.#light.setAttribute('fill',on?'#ed4a32':'#5f4738');
   const status=(on?'Armed':'Safe')+' · Guard '+(open?'open':'closed');
   if(this.#status.value!==status)this.#status.value=status;
   this.#setGuard(kind==='guard-open',open);
   this.#setArmed(kind==='armed',on);
  }
  #setGuard(animate,open){
   if(!animate&&this.#guardMotion?.playState==='running')return;
   const from=getComputedStyle(this.#shield).transform;
   const pose=(y,angle,scale)=>'translateY('+y+'px) rotate('+angle+'deg) scaleY('+scale+')';
   const goal=open?pose(0,-8,-.72):pose(0,0,1);
   this.#guardMotion?.cancel();this.#shield.style.transform=goal;
   if(!animate||reduce.matches)return;
   this.#guardMotion=this.#shield.animate([
    {transform:from},
    {transform:open?pose(3,1,1.025):pose(-3,-10,-.80),offset:.17,easing:'ease-in'},
    {transform:pose(0,-4,-.04),offset:.54},
    {transform:open?pose(-1,-9,-.75):pose(2,1,1.025),offset:.83},
    {transform:goal}
   ],{duration:440,easing:'cubic-bezier(.22,.69,.34,1)'});
  }
  #setArmed(animate,on){
   if(!animate&&(this.#flagMotion?.playState==='running'||this.#leverMotion?.playState==='running'))return;
   const from=getComputedStyle(this.#flag).transform,leverFrom=getComputedStyle(this.#lever).transform;
   const goal=on?'translateX(0)':'translateX(205px)',leverGoal=on?'rotate(28deg)':'rotate(0deg)';
   this.#flagMotion?.cancel();this.#leverMotion?.cancel();
   this.#flag.style.transform=goal;this.#lever.style.transform=leverGoal;
   if(!animate||reduce.matches)return;
   this.#leverMotion=this.#lever.animate([
    {transform:leverFrom},{transform:on?'rotate(-5deg)':'rotate(32deg)',offset:.21},
    {transform:on?'rotate(32deg)':'rotate(-3deg)',offset:.72},{transform:leverGoal}
   ],{duration:200,easing:'ease-out'});
   this.#flagMotion=this.#flag.animate([
    {transform:from},{transform:on?'translateX(-9px)':'translateX(208px)',offset:.70},
    {transform:on?'translateX(3px)':'translateX(202px)',offset:.85},{transform:goal}
   ],{duration:370,delay:90,fill:'backwards',easing:'cubic-bezier(.2,.7,.37,1)'});
  }
 }
 customElements.define(tag,RecordingArmer);
})();
