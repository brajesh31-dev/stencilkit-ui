# Take Slate

A production stepper built around a hinged studio slate. Choose the previous or next take with the buttons or arrow keys. Home and End move to the first and last take.

```html
<script defer src="./take-slate.js"></script>
<stencilkit-ui-take-slate value="7"></stencilkit-ui-take-slate>
```

- **`value`**: integer from 1 to 99; out-of-range numbers clamp. Defaults to 1.
- **`disabled`**: locks the controls.
- **`change`**: one bubbling, composed event per changed user selection with numeric `detail.value`. Setting the property does not emit an event.

A 530 ms motion starts at the current hinge pose, lifts through 35% of the timeline, makes contact at 68%, then rebounds and lands. The ink strip travels in a clipped rail, separately from the hinge. The number and live status update immediately. Reduced motion shows the stable end pose. The original board artwork is embedded SVG; no audio or external asset requests.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/take-slate/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
