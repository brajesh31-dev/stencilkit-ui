(() => {
  const tag = 'stencilkit-ui-patch-bay';
  if (customElements.get(tag)) return;
  const routes = ['booth', 'desk', 'return'];
  const labels = ['Booth', 'Desk', 'Return'];
  const points = [120, 320, 520];
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  class PatchBay extends HTMLElement {
    static observedAttributes = ['value', 'disabled'];
    #scene;
    #radios;
    #status;
    #plug;
    #line;
    #edge;
    #ink;
    #frame = 0;
    #pose = { x: points[0], y: 144, tilt: 0, slack: 0 };
    #onMotion = () => this.#paintRoute(false);
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          :host{display:block;width:min(100%,42rem);color:#231c1b;font:600 1rem/1.35 system-ui,sans-serif}
          fieldset{min-width:0;margin:0;padding:0;border:0}
          legend{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
          .view{display:block;width:100%;height:auto;overflow:visible}
          .choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.55rem;margin:0 1.5%}
          label{position:relative;display:flex;gap:.33rem;align-items:center;justify-content:center;min-height:44px;border:1.5px solid #251d1b;background:#fff9e8;color:#231c1b;cursor:pointer;font-size:clamp(.72rem,2.9vw,1rem);box-shadow:2px 3px #232020}
          label:focus-within{outline:3px solid #ab281a;outline-offset:3px}
          label:has(:checked){background:#251d1b;color:#fff9e8}
          label:has(:disabled){cursor:default;opacity:.65}
          input{width:.81rem;height:.81rem;margin:0;accent-color:#bd3020}
          [role=status]{display:block;min-height:1.7em;margin:.75em 1.5% 0;text-transform:uppercase;letter-spacing:.13em;font:800 .73rem/1.4 system-ui,sans-serif}
        </style>
        <fieldset>
          <legend>Studio patch route</legend>
          <svg class="view" viewBox="0 0 640 295" aria-hidden="true" focusable="false">
            <defs>
              <pattern id="grain" width="7" height="9" patternUnits="userSpaceOnUse">
                <path d="M0 1h3m2 3h1M1 8h1" stroke="#2b2018" opacity=".3" stroke-width=".6"/>
              </pattern>
              <pattern id="slats" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1h7" stroke="#171416" opacity=".38"/></pattern>
              <linearGradient id="metal" x2="0" y2="1">
                <stop stop-color="#d6c6a7"/><stop offset=".25" stop-color="#f0deba"/><stop offset=".62" stop-color="#93806a"/><stop offset="1" stop-color="#c8b18c"/>
              </linearGradient>
              <linearGradient id="handle" x2="1" y2="0">
                <stop stop-color="#1a1516"/><stop offset=".41" stop-color="#57504c"/><stop offset=".58" stop-color="#36302f"/><stop offset="1" stop-color="#161214"/>
              </linearGradient>
            </defs>
            <path d="M42 25L605 17l19 144-14 26L30 194 14 162 21 36Z" fill="#aa2d21" opacity=".68"/>
            <path d="M33 14h572l19 20v123l-18 20H33l-17-18V34Z" fill="#201a1b" stroke="#2b211b" stroke-width="3"/>
            <path d="M32 17h572l15 18v115l-15 15H32l-12-14V34Z" fill="url(#metal)" stroke="#141010" stroke-width="3"/>
            <path d="M32 17h572l15 18v115l-15 15H32l-12-14V34Z" fill="url(#grain)"/>
            <path d="M87 54h466l17 16v71l-13 10H83l-13-11V69Z" fill="#9a8066" stroke="#271d1d" stroke-width="3"/>
            <path d="M89 66h462l9 10v58l-9 9H90l-10-9V76Z" fill="#b6a183"/>
            <path d="M90 68h460l8 10v54l-9 9H91l-9-9V78Z" fill="url(#slats)"/>
            <path d="M50 30h172v25H49Z" fill="#211a1b"/><path d="m440 27 132 3-1 22-133-1Z" fill="#e7d7b5" stroke="#211a1b" stroke-width="1"/>
            <text x="58" y="48" fill="#fff0d4" font-size="17" font-weight="900" letter-spacing="2">PATCH BOARD</text>
            <text x="448" y="45" fill="#a32118" font-family="monospace" font-size="11" font-weight="900" letter-spacing="1">DEAD AIR / 07</text>
            ${[36,604].flatMap(x => [37,140].map(y => `<g transform="translate(${x} ${y})"><circle r="7" fill="#50433c" stroke="#1b1415"/><circle r="4.5" fill="#b4a185"/><path d="m-3 3 6-6" stroke="#4a3936" stroke-width="1.5"/></g>`)).join('')}
            ${points.map((x,i) => `<g transform="translate(${x} 0)"><text y="85" text-anchor="middle" fill="#211818" font-size="11" font-weight="900" letter-spacing="1.5">0${i+1} • ${labels[i].toUpperCase()}</text><circle cy="111" r="24" fill="#271c1b" stroke="#735f48" stroke-width="2"/><circle cy="110" r="18" fill="url(#metal)" stroke="#151015" stroke-width="2"/><circle cy="110" r="9.5" fill="#181318" stroke="#574839" stroke-width="2"/><path d="M-12 98q12-8 24 0" fill="none" stroke="#f5e8ce" opacity=".68"/><circle class="indicator" cy="153" r="5" fill="#3a302e" stroke="#271d1d" stroke-width="1.5"/></g>`).join('')}
            <path d="M560 258h60v24h-60z" fill="#211919"/><path d="M566 262h51v16h-51z" fill="url(#metal)"/>
            <path class="cable-shadow" stroke="#59453e" opacity=".38" fill="none" stroke-width="17" stroke-linecap="round"/>
            <path class="cable" stroke="#4b1718" fill="none" stroke-width="12" stroke-linecap="round"/>
            <path class="cable-ink" stroke="#c53824" fill="none" stroke-width="6" stroke-linecap="round"/>
            <g class="plug">
              <path d="M-5-40h10l3 19H-8Z" fill="url(#metal)" stroke="#251e1a" stroke-width="2"/>
              <path d="M-5-32h10M-5-27h10" stroke="#261f1b" stroke-width="2"/>
              <path d="M-12-24h24l6 9-4 35-9 7H-5l-9-7-4-35Z" fill="url(#handle)" stroke="#171416" stroke-width="2"/>
              <path d="M-12-16h24M-12-11h24M-11 10h22" stroke="#766357" stroke-width="2"/>
              <path d="m-7 14 14-1-1 7-12 1z" fill="#d6452a"/>
            </g>
          </svg>
          <div class="choices">
            ${routes.map((route, i) => `<label><input type="radio" name="route" value="${route}">${labels[i]}</label>`).join('')}
          </div>
        </fieldset>
        <span role="status"></span>`;
      this.#scene = root.querySelector('.view');
      this.#radios = [...root.querySelectorAll('input')];
      this.#status = root.querySelector('[role=status]');
      this.#plug = root.querySelector('.plug');
      this.#line = root.querySelector('.cable');
      this.#edge = root.querySelector('.cable-shadow');
      this.#ink = root.querySelector('.cable-ink');
      root.addEventListener('change', event => {
        if (!this.#radios.includes(event.target)) return;
        event.stopPropagation();
        if (event.target.checked) this.#select(event.target.value);
      });
      this.#scene.addEventListener('click', event => {
        if (!this.#scene.getScreenCTM() || this.disabled) return;
        const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(this.#scene.getScreenCTM().inverse());
        if (y < 83 || y > 143) return;
        const index = points.findIndex(point => Math.abs(x - point) < 31);
        if (index !== -1) this.#select(routes[index]);
      });
    }
    get value() { return routes.includes(this.getAttribute('value')) ? this.getAttribute('value') : routes[0]; }
    set value(next) { if (routes.includes(next)) this.setAttribute('value', next); }
    get disabled() { return this.hasAttribute('disabled'); }
    set disabled(next) { this.toggleAttribute('disabled', Boolean(next)); }
    connectedCallback() {
      media.addEventListener('change', this.#onMotion);
      this.#paintRoute(false);
    }
    disconnectedCallback() {
      media.removeEventListener('change', this.#onMotion);
      cancelAnimationFrame(this.#frame);
    }
    attributeChangedCallback(name, old, next) {
      if (this.isConnected && old !== next) this.#paintRoute(name === 'value');
    }
    #select(next) {
      if (this.disabled || this.value === next) return;
      this.setAttribute('value', next);
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, composed: true, detail: { value: this.value } }));
    }
    #draw(p) {
      this.#pose = p;
      this.#plug.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${p.tilt})`);
      const endX = p.x - Math.sin(p.tilt * Math.PI / 180) * 25;
      const endY = p.y + Math.cos(p.tilt * Math.PI / 180) * 25;
      const path = `M615 268 C472 ${292 + p.slack}, ${endX + 43} ${271 + p.slack}, ${endX} ${endY}`;
      for (const elt of [this.#line, this.#edge, this.#ink]) elt.setAttribute('d', path);
    }
    #paintRoute(animate) {
      const selected = routes.indexOf(this.value);
      this.#radios.forEach((input, idx) => {
        input.checked = idx === selected;
        input.disabled = this.disabled;
        this.#scene.querySelectorAll('.indicator')[idx].setAttribute('fill', idx === selected ? '#a81c14' : '#3a302e');
      });
      const status = 'Routed to ' + labels[selected];
      if (this.#status.textContent !== status) this.#status.textContent = status;
      cancelAnimationFrame(this.#frame);
      this.#frame = 0;
      const target = { x: points[selected], y: 144, tilt: 0, slack: 0 };
      if (!animate || media.matches || target.x === this.#pose.x && target.y === this.#pose.y) {
        this.#draw(target);
        return;
      }
      const from = this.#pose;
      const dir = Math.sign(target.x - from.x);
      const keys = [
        [0, from], [.24, { x: from.x + dir * 4, y: 181, tilt: -dir * 9, slack: -7 }],
        [.65, { x: target.x, y: 178, tilt: dir * 8, slack: 11 }],
        [.84, { x: target.x, y: 139, tilt: 0, slack: 3 }], [1, target]
      ];
      const start = performance.now();
      const tick = now => {
        const t = Math.min(1, Math.max(0, (now - start) / 468));
        const i = keys.findIndex(([time], idx) => idx > 0 && t <= time);
        const [a,p] = keys[i - 1], [b,q] = keys[i];
        const z = (t - a) / (b - a), ease = z * z * (3 - 2 * z);
        this.#draw(Object.fromEntries(Object.keys(p).map(key => [key, p[key] + (q[key] - p[key]) * ease])));
        this.#frame = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      this.#frame = requestAnimationFrame(tick);
    }
  }
  customElements.define(tag, PatchBay);
})();

