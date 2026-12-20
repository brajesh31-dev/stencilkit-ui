# Dead Air Timer

A station countdown with four segmented timecode digits and a separate red strip that retreats under a fixed tape slot. Choose a 1–120 second duration and use the native Start, Pause, and Reset buttons. The demo never starts automatically.

```html
<script defer src="./dead-air-timer.js"></script>
<stencilkit-ui-dead-air-timer duration="15"></stencilkit-ui-dead-air-timer>
```

- `duration` attribute/property and `value` alias: configured seconds; default 10. Programmatic updates reset silently. A user duration edit emits one composed, bubbling `change`, with numeric `detail.value`.
- `remaining` is read-only whole seconds rounded up, and `state` is `ready`, `running`, `paused`, or `elapsed`.
- `start()`, `pause()`, and `reset()` mirror the buttons. Disconnecting or disabling suspends the timer; reconnection does not restart it.
- `elapsed` emits once per completed run with `detail.duration`. Resetting, pausing or disconnecting never emits it.
- The countdown uses a monotonic deadline rather than counting frames. The red strip follows remaining time directly; under reduced motion it steps only at the displayed second. Status changes are announced separately from the clock. Original vector art; no sound, external media, or network access.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/dead-air-timer/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
