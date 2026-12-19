/* StencilKit UI · On Air. Copyright (c) 2026 Brajesh Kumar. MIT. */
(() => {
  const tag = 'stencilkit-ui-on-air';
  if (customElements.get(tag)) return;

  const template = document.createElement('template');
  template.innerHTML = `
    <style>
      :host { display: block; inline-size: min(100%, 32rem); color: #211811; }
      :host([hidden]) { display: none; }
      * { box-sizing: border-box; }
      button {
        display: grid; gap: .75rem; inline-size: 100%; text-align: start; cursor: pointer;
        padding: clamp(.8rem, 4%, 1.4rem); color: inherit;
        border: 2px solid #211811; border-radius: .8rem;
        box-shadow: .28rem .34rem 0 #211811; background: #f3e5cb;
        touch-action: manipulation;
      }
      button:focus-visible { outline: 3px solid #007661; outline-offset: 5px; }
      button:active:not(:disabled) { box-shadow: .12rem .15rem 0 #211811; transform: translate(.1rem, .12rem); }
      button:disabled { cursor: not-allowed; }
      .caption, .foot { display: flex; align-items: center; justify-content: space-between; gap: .5rem; flex-wrap: wrap; }
      .caption, .foot, .state { font: 800 .71rem/1.3 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing: .1em; }
      .badge { border: 1px solid currentColor; border-radius: 99px; padding: .2rem .44rem; }
      .glass {
        display: grid; position: relative; place-items: center; min-block-size: 5.8rem;
        padding: .7rem .45rem; border: .35rem solid #483127; border-radius: .5rem;
        color: #ffe9d6; background:
          repeating-linear-gradient(120deg, transparent 0 4px, #ffe1be10 5px 6px), #542b26;
        box-shadow: inset 0 .15rem .45rem #120a08aa;
        transition: background-color 180ms linear, box-shadow 180ms linear;
      }
      .glass b { font: 950 clamp(1.65rem, 10vw, 3.35rem)/1 system-ui, sans-serif; letter-spacing: .055em; }
      .glass::before, .glass::after {
        content: ''; position: absolute; inset-block-start: .42rem; inline-size: .23rem;
        block-size: .23rem; border-radius: 50%; background: #f1c97b;
      }
      .glass::before { inset-inline-start: .45rem; }
      .glass::after { inset-inline-end: .45rem; }
      button[aria-pressed=true] .glass { background-color: #a92a20; box-shadow: inset 0 .05rem .45rem #490e08, 0 0 .7rem #d0582e66; }
      .state { display: inline-flex; align-items: center; gap: .4rem; }
      .state::before { content: ''; inline-size: .5rem; block-size: .5rem; border-radius: 50%; border: 1px solid currentColor; }
      button[aria-pressed=true] .state::before { background: #a92a20; border-color: #77241a; }
      @media (prefers-reduced-motion: reduce) { .glass { transition: none; } button:active:not(:disabled) { transform: none; } }
      @media (forced-colors: active) { button[aria-pressed=true] .glass { border-color: Highlight; } }
    </style>
    <button type="button" aria-label="On air" aria-pressed="false">
      <span class="caption" aria-hidden="true"><span>Broadcast booth</span><span class="badge">STK / 01</span></span>
      <span class="glass" aria-hidden="true"><b>ON AIR</b></span>
      <span class="foot" aria-hidden="true"><span class="state">Off air</span><span>Broadcast lamp</span></span>
    </button>`;

  class StencilKitOnAir extends HTMLElement {
    static observedAttributes = ['checked', 'disabled'];

    constructor() {
      super();
      const shadow = this.attachShadow({ mode: 'open' });
      shadow.append(template.content.cloneNode(true));
      this._button = shadow.querySelector('button');
      this._status = shadow.querySelector('.state');
      this._button.addEventListener('click', () => {
        if (this.disabled) return;
        this.checked = !this.checked;
        this.dispatchEvent(new CustomEvent('change', {
          bubbles: true, composed: true, detail: { value: this.value },
        }));
      });
    }

    connectedCallback() {
      for (const key of ['checked', 'disabled', 'value']) {
        if (Object.prototype.hasOwnProperty.call(this, key)) {
          const value = this[key];
          delete this[key];
          this[key] = value;
        }
      }
      this._render();
    }

    attributeChangedCallback() { this._render(); }

    get checked() { return this.hasAttribute('checked'); }
    set checked(value) { this.toggleAttribute('checked', Boolean(value)); }

    get value() { return this.checked; }
    set value(value) { this.checked = value; }

    get disabled() { return this.hasAttribute('disabled'); }
    set disabled(value) { this.toggleAttribute('disabled', Boolean(value)); }

    _render() {
      this._button.disabled = this.disabled;
      this._button.setAttribute('aria-pressed', String(this.checked));
      this._status.textContent = this.checked ? 'Live now' : 'Off air';
    }
  }

  customElements.define(tag, StencilKitOnAir);
})();
