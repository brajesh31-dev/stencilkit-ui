/* StencilKit UI · Cue Light. Copyright (c) 2026 Brajesh Kumar. MIT. */
(() => {
  const tag = 'stencilkit-ui-cue-light';
  if (customElements.get(tag)) return;

  const cues = ['standby', 'ready', 'go'];
  const template = document.createElement('template');
  template.innerHTML = `
    <style>
      :host { display: block; inline-size: min(100%, 34rem); color: #f1e7d0; }
      :host([hidden]) { display: none; }
      * { box-sizing: border-box; }
      fieldset {
        min-inline-size: 0; inline-size: 100%; margin: 0; padding: clamp(.7rem, 3.5%, 1.25rem);
        border: 2px solid #231b16; border-radius: .85rem;
        box-shadow: .28rem .34rem 0 #231b16; background: #29231f;
      }
      .panel-title, .foot, .slot-id, .dial-title { font: 800 .71rem/1.3 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing: .09em; }
      .panel-title, .foot { display: flex; align-items: center; justify-content: space-between; gap: .5rem; flex-wrap: wrap; }
      .panel-title { color: #f3d69a; }
      .foot { margin-block-start: .75rem; color: #f3d69a; }
      .screen { margin-block: .66rem .8rem; padding: .65rem .7rem; border: 1px solid #8c7961; border-radius: .35rem; background: #181512; }
      .screen b { display: block; font: 900 clamp(1.1rem, 6vw, 1.8rem)/1.1 system-ui, sans-serif; }
      .copy { margin: .25rem 0 0; font: 500 .79rem/1.4 system-ui, sans-serif; }
      .choices { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .35rem; }
      .option { display: block; position: relative; min-inline-size: 0; }
      .option:nth-child(1) { --lamp: #da8e77; }
      .option:nth-child(2) { --lamp: #f7c35f; }
      .option:nth-child(3) { --lamp: #a6d9a4; }
      .dial {
        display: grid; justify-items: center; gap: .35rem; inline-size: 100%; min-block-size: 3.5rem;
        width: 100%; min-width: 0; padding: .45rem .1rem;
        border: 1px solid #97816a; border-radius: .3rem; color: #f1e7d0; background: #362e28;
        text-align: center; cursor: pointer; transition: background-color 150ms ease;
      }
      .dial-title { font-size: clamp(.57rem, 2.75vw, .71rem); letter-spacing: .04em; }
      .slot-id { display: inline-grid; place-items: center; inline-size: 1.35rem; block-size: 1.35rem; border: 1px solid #cdb393; border-radius: 50%; }
      input, legend { position: absolute; clip-path: inset(50%); inline-size: 1px; block-size: 1px; overflow: hidden; white-space: nowrap; }
      input:focus-visible + .dial { outline: 2px solid #fff; outline-offset: 3px; z-index: 1; position: relative; }
      input:checked + .dial { color: #1e1712; border-color: var(--lamp); background: var(--lamp); }
      input:checked + .dial .slot-id { border-color: currentColor; }
      input:disabled + .dial { cursor: not-allowed; }
      @media (prefers-reduced-motion: reduce) { .dial { transition: none; } }
      @media (forced-colors: active) { input:checked + .dial { outline: 2px solid Highlight; } }
    </style>
    <fieldset>
      <legend>Studio cue</legend>
      <div class="panel-title" aria-hidden="true"><span>Cue light / talkback</span><span>STK / 02</span></div>
      <div class="screen" aria-hidden="true"><b>Standby</b><p class="copy">Hold in the booth. The channel is closed.</p></div>
      <div class="choices">
        <label class="option"><input type="radio" name="cue" value="standby">
          <span class="dial"><span class="slot-id" aria-hidden="true">1</span><span class="dial-title">Standby</span></span></label>
        <label class="option"><input type="radio" name="cue" value="ready">
          <span class="dial"><span class="slot-id" aria-hidden="true">2</span><span class="dial-title">Ready</span></span></label>
        <label class="option"><input type="radio" name="cue" value="go">
          <span class="dial"><span class="slot-id" aria-hidden="true">3</span><span class="dial-title">Go</span></span></label>
      </div>
      <div class="foot" aria-hidden="true"><span>Stage manager</span><span>Monitor only</span></div>
    </fieldset>`;

  const signals = {
    standby: ['Standby', 'Hold in the booth. The channel is closed.'],
    ready: ['Ready', 'Get into position. Wait for the cue.'],
    go: ['Go', 'Start your cue. You have the floor.'],
  };

  class StencilKitCueLight extends HTMLElement {
    static observedAttributes = ['value', 'disabled'];

    constructor() {
      super();
      const shadow = this.attachShadow({ mode: 'open' });
      shadow.append(template.content.cloneNode(true));
      this._choices = [...shadow.querySelectorAll('input')];
      this._title = shadow.querySelector('.screen b');
      this._copy = shadow.querySelector('.copy');
      this._field = shadow.querySelector('fieldset');
      for (const input of this._choices) {
        input.addEventListener('change', () => {
          if (!input.checked || this.disabled || input.value === this.value) return;
          this.value = input.value;
          this.dispatchEvent(new CustomEvent('change', {
            bubbles: true, composed: true, detail: { value: this.value },
          }));
        });
      }
    }

    connectedCallback() {
      for (const key of ['value', 'disabled']) {
        if (Object.prototype.hasOwnProperty.call(this, key)) {
          const value = this[key];
          delete this[key];
          this[key] = value;
        }
      }
      this._render();
    }

    attributeChangedCallback() { this._render(); }

    get value() {
      const value = this.getAttribute('value');
      return cues.includes(value) ? value : 'standby';
    }
    set value(value) {
      if (cues.includes(value)) this.setAttribute('value', value);
      else this.removeAttribute('value');
    }

    get disabled() { return this.hasAttribute('disabled'); }
    set disabled(value) { this.toggleAttribute('disabled', Boolean(value)); }

    _render() {
      const value = this.value;
      for (const input of this._choices) input.checked = input.value === value;
      this._field.disabled = this.disabled;
      [this._title.textContent, this._copy.textContent] = signals[value];
    }
  }

  customElements.define(tag, StencilKitCueLight);
})();
