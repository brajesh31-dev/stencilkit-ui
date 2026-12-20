(() => {
 const tag='stencilkit-ui-channel-strip';
 if(customElements.get(tag))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const channels=[
  {id:'voice',name:'Voice',index:'01',cue:'MIC / PREAMP',mark:'▲'},
  {id:'music',name:'Music',index:'02',cue:'DECK / RETURN',mark:'◆'},
  {id:'caller',name:'Caller',index:'03',cue:'PHONE / AUX',mark:'●'}
 ];
 const select=value=>channels.find(channel=>channel.id===value)||channels[0];
 const shift=x=>'translateX('+x+'px)';
 class ChannelStrip extends HTMLElement{
  static observedAttributes=['value','disabled'];
  #inputs;#status;#tray;#active;#motion=new Map();
  #preference=()=>{if(reduce.matches)this.#draw(false)};
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
   <style>
    :host{display:block;width:min(100%,40rem);color:#271d19;font-family:system-ui,sans-serif;container-type:inline-size}
    fieldset{border:0;padding:0;margin:0;min-width:0}
    legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .tray{margin:.4rem 2% .85rem;padding:3% 4% 5%;position:relative;isolation:isolate;background:#ead8ac;box-shadow:3px 4px #3b2921;clip-path:polygon(0 4%,99% 0,100% 96%,1.2% 100%);min-width:0}
    .tray::before{content:'';position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(2deg,#6d493110 0 1px,transparent 1px 4px),repeating-linear-gradient(89deg,transparent 0 9px,#a63c2315 9px 10px);pointer-events:none}
    .legend{display:flex;align-items:center;gap:2%;margin:0 0 2.2%;font-size:clamp(.59rem,3cqw,.9rem);font-weight:900;letter-spacing:.13em;text-transform:uppercase}
    .legend span:first-child{background:#2b201b;color:#ffedc6;padding:.18em .48em;transform:rotate(-2deg);white-space:nowrap}
    .legend span:last-child{flex:1;text-align:right;color:#8d2920;letter-spacing:.08em;white-space:nowrap}
    .locator{position:relative;display:grid;grid-template-columns:12% minmax(0,1fr) 12%;align-items:stretch;margin:0 0 .15rem;height:clamp(48px,16cqw,108px);min-width:0}
    .slot{position:relative;isolation:isolate;overflow:hidden;background:#352720;box-shadow:0 -4px #211814,0 3px #644737;color:#281b16;min-width:0}
    .slot::after{content:'';position:absolute;inset:0;z-index:3;box-shadow:0 4px 4px #39271f94 inset,0 -3px 5px #33211673 inset;pointer-events:none}
    .jamb{display:grid;place-items:center;background:repeating-linear-gradient(0deg,#a4855e 0 2px,#d0b48a 2px 4px);border-block:2px solid #3e2a20;border-inline:2px solid #604331;z-index:4;color:#342620;font-weight:900}
    .jamb span{font-size:clamp(.58rem,3cqw,1rem);padding:0 .16em;background:#e5cf9d;box-shadow:1px 1px #513522;line-height:1.05}
    .strip{position:absolute;inset:7% 0;display:grid;grid-template-columns:15% minmax(0,1fr) 10%;align-items:center;padding:0 3%;box-sizing:border-box;background:#f1d7a0;box-shadow:0 2px #8d573f;will-change:auto}
    .strip::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 11px,#69473514 11px 12px);pointer-events:none}
    .strip[data-channel=music]{background:#eadab4}
    .strip[data-channel=caller]{background:#dec393}
    .strip-code{color:#8d291b;font:900 clamp(.60rem,3.2cqw,1rem)/1 ui-monospace,monospace}
    .strip-title{white-space:nowrap;font-size:clamp(1.2rem,7cqw,3.3rem);line-height:1;font-weight:950;letter-spacing:-.085em;text-transform:uppercase;text-shadow:1.3px 1px #b136225c}
    .strip-route{display:block;padding-left:.09em;color:#513426;font:900 clamp(.43rem,1.9cqw,.82rem)/1.2 ui-monospace,monospace;letter-spacing:.16em}
    .strip-mark{text-align:right;color:#a93223;font-size:clamp(.58rem,3.7cqw,1.45rem)}
    .measure{display:flex;justify-content:space-between;margin:.45rem 0 0;font:900 clamp(.54rem,2.2cqw,.78rem)/1 ui-monospace,monospace;letter-spacing:.07em;color:#4b3224}
    .measure i{height:6px;width:30%;background:repeating-linear-gradient(90deg,#624434 0 1px,transparent 1px 8px)}
    .choices{margin:0 3% .34rem;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.3rem,2cqw,.62rem)}
    label{display:flex;align-items:center;justify-content:center;gap:clamp(.2rem,1.6cqw,.5rem);border:1.5px solid #302018;background:#fff1d5;min-height:44px;color:#2c2019;font:900 clamp(.65rem,3cqw,1rem)/1.1 system-ui,sans-serif;cursor:pointer}
    label:has(:checked){background:#2e2019;color:#fff0cc;box-shadow:2px 2px #b03628}
    label:focus-within{outline:2px solid #98281e;outline-offset:2px}
    label:has(:disabled){opacity:.62;cursor:default}
    input{accent-color:#9c2d23;width:.78rem;height:.78rem;margin:0}
    output{display:block;margin:.6rem 3% 0;color:#7e271e;font:900 .69rem/1.1 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   </style>
   <fieldset>
    <legend>Preview channel</legend>
    <div class="tray" aria-hidden="true">
     <div class="legend"><span>Dead Air FM</span><span>Channel Strip / cue rack</span></div>
     <div class="locator"><div class="jamb"><span>＋</span></div><div class="slot"></div><div class="jamb"><span>＋</span></div></div>
     <div class="measure"><span>PRINT / 03</span><i></i><span>ALIGN →</span></div>
    </div>
    <div class="choices">${channels.map(c=>`<label><input type="radio" name="preview" value="${c.id}">${c.name}</label>`).join('')}</div>
   </fieldset>
   <output aria-live="polite"></output>`;
   this.#inputs=[...root.querySelectorAll('input')];this.#tray=root.querySelector('.slot');this.#status=root.querySelector('output');
   root.addEventListener('change',event=>{
    if(!this.#inputs.includes(event.target))return;
    event.stopPropagation();
    if(!this.disabled&&event.target.checked&&event.target.value!==this.value){
     this.value=event.target.value;
     this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));
    }
   });
  }
  get value(){return select(this.getAttribute('value')).id}
  set value(v){if(channels.some(c=>c.id===v))this.setAttribute('value',v)}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  connectedCallback(){reduce.addEventListener('change',this.#preference);this.#draw(false)}
  disconnectedCallback(){reduce.removeEventListener('change',this.#preference);this.#clear()}
  attributeChangedCallback(name,old,next){if(this.isConnected&&old!==next)this.#draw(name==='value')}
  #clear(){for(const a of this.#motion.values())a.cancel();this.#motion.clear()}
  #ticket(channel){
   const el=document.createElement('div');
   el.className='strip';el.dataset.channel=channel.id;
   el.innerHTML=`<span class="strip-code">${channel.index}</span><strong class="strip-title">${channel.name}<small class="strip-route">${channel.cue}</small></strong><b class="strip-mark">${channel.mark}</b>`;
   return el;
  }
  #draw(animate){
   const next=select(this.value);
   for(const input of this.#inputs){input.disabled=this.disabled;input.checked=input.value===next.id}
   const status='Preview: '+next.name+' · '+next.cue;
   if(this.#status.value!==status)this.#status.value=status;
   const id=this.#active?.dataset.channel;
   if(!animate||!id||this.disabled||reduce.matches){
    this.#clear();this.#active=this.#ticket(next);this.#tray.replaceChildren(this.#active);return;
   }
   if(id===next.id)return;
   const direction=Math.sign(Number(next.index)-Number(select(id).index));
   const width=this.#tray.clientWidth+7;
   const old=[...this.#tray.children].map(node=>[node,getComputedStyle(node).transform]);
   this.#clear();
   for(const [node,from] of old){
    const matrix=new DOMMatrixReadOnly(from==='none'?undefined:from);
    if(Math.abs(matrix.m41)>=width-5){node.remove();continue}
    const moving=node.animate([{transform:from},{transform:shift(-direction*width)}],{duration:262,easing:'cubic-bezier(.46,.12,.76,.48)'});
    this.#motion.set(node,moving);
    moving.onfinish=()=>{if(this.#motion.get(node)===moving){this.#motion.delete(node);node.remove()}};
   }
   const incoming=this.#ticket(next);this.#active=incoming;this.#tray.append(incoming);
   const motion=incoming.animate([
    {transform:shift(direction*width)},{transform:shift(direction*10),offset:.64,easing:'cubic-bezier(.27,.72,.44,1)'},
    {transform:shift(-direction*3),offset:.8},{transform:shift(direction*1.2),offset:.9},{transform:shift(0)}
   ],{duration:356,easing:'cubic-bezier(.2,.61,.4,1)'});
   this.#motion.set(incoming,motion);
   motion.onfinish=()=>{if(this.#motion.get(incoming)===motion)this.#motion.delete(incoming)};
  }
 }
 customElements.define(tag,ChannelStrip);
})();
