# Recording Armer

A studio record-arming switch beneath a hinged safety guard. Open the guard to reach the arm button. Opening it does not arm the channel, and closing it does not disarm the channel. The component reports a UI state only; it does not access a microphone, record audio, or change any hardware.

```html
<script defer src="./recording-armer.js"></script>
<stencilkit-ui-recording-armer></stencilkit-ui-recording-armer>
```

| API | Meaning |
|---|---|
| `value` property / `armed` attribute | Boolean armed state; off by default. |
| `guardOpen` property / `guard-open` attribute | Boolean guard position; closed by default. |
| `disabled` attribute or property | Locks both buttons; programmatic setters remain available. |
| `change` | One bubbling, composed event per user arm/disarm action. `detail.value` is boolean. Guard changes and programmatic writes do not emit it. |

Both controls are native buttons. The guard reports expanded state and the arm control reports pressed state. Tab finds enabled controls; Space and Enter operate the focused button. A visible live status distinguishes the guard position from the armed state.

The guard compresses briefly before rotating over its hinge, passes edge-on, then rebounds over **440 ms**. The **200 ms** lever makes contact as the flag starts, **90 ms** after activation. The flag crosses behind the window, overshoots, and settles over **370 ms** of travel. Selection and labels update immediately; reduced-motion users see the end positions without animation. New animations sample the current visual position before traveling. Artwork is original inline SVG/CSS with no external files or sound.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/recording-armer/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
