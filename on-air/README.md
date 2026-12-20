# On Air

A two-state broadcast lamp. The face lights up and the status changes from **Off air** to **Live now** when you press it. No microphone, browser permission, or network connection is used.

[Demo](./index.html) · [Standalone script](./on-air.js) · [MIT license](../LICENSE)

## Use it

```html
<script src="./on-air.js" defer></script>
<stencilkit-ui-on-air></stencilkit-ui-on-air>
<script>
  document.querySelector('stencilkit-ui-on-air').addEventListener('change', ({ detail }) => {
    console.log(detail.value); // true while on air
  });
</script>
```

| API | Meaning |
| --- | --- |
| `checked` / `.checked` | Boolean state; the absence of the attribute means off air. |
| `.value` | Writable boolean alias for `.checked`. |
| `disabled` / `.disabled` | Disables the native button. |

User interaction emits one bubbling, composed `change` event with `{ value: boolean }`. Programmatic updates do not emit an event. Use Tab to focus and Enter or Space to toggle. The pressed state is exposed through the native button’s `aria-pressed` attribute and the transition is removed under reduced motion.

This is a visual control, not a connection to a live broadcast. Set `?embed=1` on the demo URL for the compact stage.
