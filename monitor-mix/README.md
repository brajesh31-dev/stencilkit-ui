# Monitor Mix

A worn studio fader with a moving cap, a 20-segment line-return meter, and a printed position marker. Drag or tap the cap’s rail to set the level. Arrow keys make small changes; Home and End jump to the limits. The demo changes a number only and does not access audio hardware.

```html
<script defer src="./monitor-mix.js"></script>
<stencilkit-ui-monitor-mix value="65"></stencilkit-ui-monitor-mix>
```

| API | Meaning |
|---|---|
| `value` attribute or property | Integer 0–100, default 65. Out-of-range numbers clamp. Assigning it is silent. |
| `disabled` attribute or property | Disables the native range control. |
| `input` | Preview event carrying numeric `detail.value`. |
| `change` | Commit event carrying numeric `detail.value`. Clicking or releasing the drag commits once; keyboard changes commit per changed step. |

Both events bubble and cross the shadow root. During pointer travel, the native thumb and numeric display follow immediately. The pressed cap takes **135 ms** to settle back, the printed mark settles in **240 ms**, and the meter segments and status lamp react in **115 ms**. The lamp turns red at 85%, independently of motion. Reduced motion makes the position changes immediate. The labeled native range remains usable without the drawing, and the SVG does not duplicate accessibility controls.

Original inline artwork and CSS; no network, audio, or external media dependencies.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/monitor-mix/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
