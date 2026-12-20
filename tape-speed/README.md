# Tape Speed

A tape transport with two winding reels, a linked tape strip, and a separate tension wheel. Choose **3.75**, **7.5**, or **15** inches per second. The component only reports the selection; it does not play sound or control hardware.

```html
<script defer src="./tape-speed.js"></script>
<stencilkit-ui-tape-speed value="7.5"></stencilkit-ui-tape-speed>
```

| API | Meaning |
|---|---|
| `value` attribute or property | Numeric preset, 3.75, 7.5, or 15; default 7.5. Invalid property assignments are ignored. Invalid attributes display the default. |
| `disabled` attribute or property | Disables the native radio group and stops its motion. |
| `change` | One bubbling, composed event per changed user selection, with numeric `detail.value`. Programmatic assignments are silent. |

The real radio group takes pointer, touch, and arrow keys. The number updates immediately. The spools accelerate or decelerate toward the new ratio through the first **72% of an 840 ms burst**, then the visible winding brakes from **66%** to its fixed finishing pose. The tape's repeating dashes follow the reel's accumulated phase. The center wheel oscillates with decreasing amplitude and returns to the mount. Mid-transition input starts at the current speed and phase; there is no idle loop. Reduced motion skips the burst, and disconnection cancels it.

Everything in the figure is original inline SVG and CSS. There are no remote artwork, font, audio, or runtime requests.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/tape-speed/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
