# Line Check

Tap a row or use a keyboard to verify the booth microphone, deck return, or phone patch. Each row is an independent native checkbox. A die descends to punch that row's paper; unchecking rewinds the same punch.

```html
<script defer src="./line-check.js"></script>
<stencilkit-ui-line-check value="mic phone"></stencilkit-ui-line-check>
```

| API | Meaning |
|---|---|
| `value` property | A fresh array of IDs from `mic`, `deck`, and `phone`, always in display order. Assignment filters invalid or duplicate entries and is silent. |
| `value` attribute | A whitespace-separated list of the selected IDs. |
| `disabled` property or attribute | Disables all three inputs. |
| `change` | A single bubbling, composed event after a user change, with a fresh array in `detail.value`. |

The 328 ms contact and rewind sequences have their own mark timing. A reversal starts at the current die pose; reduced motion switches the mark immediately. The independent controls and visible count never wait for an animation. The widget records selections only and does not test equipment or connect to audio or network services.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/line-check/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
