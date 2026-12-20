# Splice Mark

A tape-edit cue selector for 0–30 seconds in 0.1-second increments. Drag the cutter on the tape or use the labeled slider. The preview cutter and committed ink mark use separate layers. Drag cancellation restores the last cue.

```html
<script defer src="./splice-mark.js"></script>
<stencilkit-ui-splice-mark value="12.5"></stencilkit-ui-splice-mark>
```

The numeric `value` attribute and property are clamped. Programmatic assignment does not emit an event. The `disabled` property or attribute locks both inputs. A user commit emits one bubbling, composed `change` with numeric `detail.value`.

The blade travels through a **315 ms** lift, contact, rebound and settle, with discrete horizontal tracking over **180 ms**. Reduced motion skips interpolation. Original embedded art; the control does not edit audio or need media assets.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/splice-mark/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
