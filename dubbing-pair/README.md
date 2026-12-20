# Dubbing Pair

A studio switch that links the source and copy heads. Two illustrated deck plates stay separate, while two brass bridge halves fold into a shared contact. The native button can be clicked, tapped, or toggled with Space or Enter.

```html
<script defer src="./dubbing-pair.js"></script>
<stencilkit-ui-dubbing-pair checked></stencilkit-ui-dubbing-pair>
```

- `checked` and `value` are aliases for the Boolean link state. The reflected `checked` attribute defaults to absent (independent).
- `disabled` turns off interaction.
- `change` bubbles and crosses the shadow root with Boolean `detail.value`. Only user toggles emit it.
- The 432 ms bridge sequence starts at the present hinge pose. It passes contact at 75%, rebounds, then rests. The indicator line and LED state follow the selection; reduced motion applies the end pose immediately.

Original inline artwork. The demo never accesses sound files or devices, makes network requests, or performs actual dubbing.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/dubbing-pair/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
