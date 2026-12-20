# Broadcast Slate

A printed three-state studio selector. Switch between **Preview**, **Air**, and **Cut** and watch the previous paper card ride out from in front of the replacement print. The control reports a mode only; it does not transmit, record, cut a real feed, or make network requests.

```html
<script defer src="./broadcast-slate.js"></script>
<stencilkit-ui-broadcast-slate value="preview"></stencilkit-ui-broadcast-slate>
```

| API | Meaning |
|---|---|
| `value` attribute/property | String enum `preview`, `air`, or `cut`; defaults to `preview`. Unsupported property assignments are ignored. |
| `disabled` attribute/property | Disables all radios and brings active motion to rest. |
| `change` | One bubbling, composed event per changed user selection. `detail.value` is the selected enum. Programmatic assignments are silent. |

The named native radio group supports arrow navigation and pointer selection. Output text and the mechanical lamp announce the new scene independently of motion. The old card anticipates and feeds out in **385 ms**, initially occluding the replacement. The new paper settles over **420 ms** after **78 ms**; its separate ink layer registers after **233 ms** and takes **285 ms**. The exposed roller recoils through its own **490 ms** motion. A quick second choice picks up the covering card or the visible print from its sampled pose and removes obsolete layers. Reduced motion swaps immediately and removal stops animations. All illustrations are original inline SVG/CSS, no external assets.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/broadcast-slate/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
