# Channel Strip

Choose the Voice, Music, or Caller preview channel. Each choice moves a separately printed typography slip through the same cue-rack slot. The slot walls occlude old and new strips throughout a handoff.

```html
<script defer src="./channel-strip.js"></script>
<stencilkit-ui-channel-strip value="music"></stencilkit-ui-channel-strip>
```

| API | Meaning |
|---|---|
| `value` attribute/property | `voice`, `music` or `caller`. Default: `voice`. |
| `disabled` attribute/property | Locks the native radio inputs. |
| `change` | One bubbling, composed user event with `detail.value`. Programmatic assignments are silent. |

Tab into the radio group, use arrow keys to change channels, or touch/click a label. The current channel and route remain readable independent of the art. The old slip exits in 262 ms; the incoming slip travels and seats over 356 ms, with contact and two short settling motions. Interruptions reuse the strips' actual positions and clean up temporary exits; reduced motion draws a single seated strip. The standalone control emits a selection only; no audio routing, external art or network access.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/channel-strip/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
