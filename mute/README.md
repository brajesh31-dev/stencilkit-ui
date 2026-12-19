# Sound Check

Slide the switch to ring the bell. Tap or press Space to turn alerts on and off.

## Run it

From the repository root, run `python3 -m http.server 8000` and open [the demo](http://localhost:8000/mute/). Add `?embed=1` to hide the page controls.

## Use it

```sh
npx shadcn add brajesh31-dev/stencilkit-ui/mute
```

Or copy [mute.js](mute.js) (1950 KiB) into `public/stencilkit-ui/`. Credit [SFX by elevenlabs.io](https://elevenlabs.io/). Keep the [license](../LICENSE) and both [font notices](../fonts/) with your distribution.

```html
<script src="./stencilkit-ui/mute.js"></script>
<stencilkit-ui-mute></stencilkit-ui-mute>
<script>
  document.querySelector('stencilkit-ui-mute').addEventListener('change', event => {
    console.log(event.detail.value)
  })
</script>
```

| Attribute or property | Meaning |
| --- | --- |
| `hidden` | Standard HTML visibility attribute |
| `.value` | Current selection, initially `false`. Read it after the element connects. |

The host emits a bubbling `change` event. It has no custom configuration attributes or automatic form submission.

## What happens

The singer leans into a note as the bell rings.

## Limits

True means alerts are on. This switch only plays a test sound.
