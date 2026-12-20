# Cue Light

A three-position studio cue panel. Choose **Standby**, **Ready**, or **Go** to update the signal. It gives the operator feedback locally and does not send a broadcast or play audio.

[Demo](./index.html) · [Standalone script](./cue-light.js) · [MIT license](../LICENSE)

## Use it

```html
<script src="./cue-light.js" defer></script>
<stencilkit-ui-cue-light value="ready"></stencilkit-ui-cue-light>
<script>
  document.querySelector('stencilkit-ui-cue-light').addEventListener('change', ({ detail }) => {
    console.log(detail.value); // "standby", "ready", or "go"
  });
</script>
```

| API | Meaning |
| --- | --- |
| `value` / `.value` | `standby`, `ready`, or `go`. Missing or invalid values display `standby`. |
| `disabled` / `.disabled` | Disables the radio group. |

User interaction emits one bubbling, composed `change` event with `{ value: string }` when the selected cue changes. Programmatic updates do not emit an event. The radios use standard Tab, arrow-key, and Space behavior. Each option is text-labelled independently of color. The transition is removed under reduced motion.

Set `?embed=1` on the demo URL for the compact stage.
