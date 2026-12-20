# Booth Latch

A physical-looking toggle for a sound booth. Click the graphic or use Space or Enter when its button is focused. The recessed brass tongue seats in a keeper; a clipped striped flag confirms the new position independently of the ARIA state.

```html
<script defer src="./booth-latch.js"></script>
<stencilkit-ui-booth-latch checked></stencilkit-ui-booth-latch>
```

- **`checked` / `value`** are equivalent Boolean properties. The `checked` attribute reflects them. Initial state is open.
- **`disabled`** locks user interaction.
- **`change`** is one bubbling, composed event per click/keyboard action with Boolean `detail.value`. Programmatic assignment is silent.
- **Motion:** a 412 ms tongue travel with overtravel/contact at 68%, a brief counter-rebound at 85%, and rest. The flag has its own clipped reveal. Reversal starts from the physical tongue pose on the current frame. Reduced motion snaps both to the selected state.
- Original embedded vector illustration, with no external media or audio permission. This control reports state only; it does not lock any physical or network resource.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/booth-latch/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
