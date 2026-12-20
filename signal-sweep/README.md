# Signal Sweep

An FM dial with a worn metal face, printed scale, and a red pointer that follows the hand. Drag the dial or use the labeled native slider. Keyboard: arrows step 0.1 MHz, Home and End seek to the limits.

```html
<script defer src="./signal-sweep.js"></script>
<stencilkit-ui-signal-sweep value="97.5"></stencilkit-ui-signal-sweep>
```

- **Value:** 88.0–108.0 MHz, in 0.1 MHz increments. The property returns the committed number.
- **Disabled:** the attribute or property disables both inputs and clears an active drag.
- **Events:** `input` previews the tuning and `change` commits it; both expose numeric `detail.value`. Pointer cancellation restores the committed value. Programmatic assignments are silent.
- **Motion:** 135 ms needle settle for discrete changes, direct needle tracking when grabbed, and no interpolation under reduced motion. The meter uses original embedded SVG. This demo selects a frequency value, not a real station or transmission.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/signal-sweep/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
