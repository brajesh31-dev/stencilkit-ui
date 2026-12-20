# Patch Bay

Route a studio signal to Booth, Desk, or Return. Click a jack or select its radio control. A native radio group supports arrow keys; status follows the selected route immediately.

```html
<script defer src="./patch-bay.js"></script>
<stencilkit-ui-patch-bay value="desk"></stencilkit-ui-patch-bay>
```

| API | Meaning |
|---|---|
| `value` property and attribute | `booth`, `desk`, or `return`; defaults to `booth`. |
| `disabled` attribute/property | Locks the routing controls. |
| `change` | A single bubbling, composed user event with `detail.value`; programmatic assignments are silent. |

The **468 ms** sequence is plug withdrawal, lateral travel, contact overshoot, and cable settle. The figure uses original inline SVG and CSS, with no shared artwork, network requests, or audio permission. Rapid reroutes move from the actual current pose. Reduced motion uses the seated pose; the selected route does not wait for animation. This control reports the selection; it does not route browser audio.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/patch-bay/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
