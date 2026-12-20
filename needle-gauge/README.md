# Needle Gauge

An analog return meter with a black current needle and thin red peak witness behind a glass dial. The host feeds it actual measurements through `level`; the component does not open audio devices or generate samples. A native **Peak hold** pushbutton captures the highest level received while latched.

```html
<script defer src="./needle-gauge.js"></script>
<stencilkit-ui-needle-gauge level="38"></stencilkit-ui-needle-gauge>
```

| API | Meaning |
|---|---|
| `level` attribute/property | Integer 0–100, default 0. Nonfinite values become 0 and finite out-of-range values clamp. |
| `hold` attribute/property | Boolean peak latch. The `value` property aliases `hold`. Engaging captures the current level; disengaging clears the held peak. |
| `peak` property | Current held peak when latched; otherwise the live level. Read-only. |
| `disabled` attribute/property | Disables the user latch; incoming measurements still update the meter. |
| `change` | One bubbling, composed event per user latch action, with `detail.value` (boolean) and `detail.peak` (number). Programmatic setters are silent. |

Press Space or Enter while the button has focus; the button also accepts a pointer or touch. The current needle follows incoming targets through a **380 ms** damped swing: first overshoot at 61%, a smaller return at 82%, then rest. Interrupting a swing starts the next one at the sampled visual position. The red witness, latch, and text update immediately, so a missed frame never changes a recorded peak. Reduced motion skips the swing and removal cancels in-flight motion. The visible percentage readout is not a streaming live region.

On the gallery and standalone preview, the optional `demo` attribute shows a sample level slider. Omit it when your app supplies `level`.

The dial and casing are original inline artwork, with no media or network dependencies.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/needle-gauge/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
