# Cartridge Cradle

Select a sample from a vertical studio cart bay. A folded label peeks above the sketched rails while the lower flange locks under a metal lip. Pick **Empty** to eject the installed card. This is a selection control; it does not play, record, contact a server, or control actual equipment.

```html
<script defer src="./cartridge-cradle.js"></script>
<stencilkit-ui-cartridge-cradle value="ident"></stencilkit-ui-cartridge-cradle>
```

| API | Meaning |
|---|---|
| `value` property or attribute | `empty`, `ident` (Station Ident), `bulletin` (News Bulletin), or `signoff` (Night Sign-off). Defaults to `empty`; invalid property assignments are ignored. |
| `disabled` property or attribute | Disables the select and settles ongoing motion. |
| `change` | A single bubbling, composed selection event with string `detail.value`. Programmatic writes are silent. |

The native select is labeled **Cartridge**. A polite status reports the selected card independently of the drawing. On insertion a card travels **510 ms**, canting to meet the rail, slipping through the channel and briefly overshooting its seat. The notch reacts after **300 ms** with a **165 ms** spring motion. A **290 ms** angled ejection clears the window before the next card enters. Rapid input takes over at the current pose and prevents old handoffs from running. Reduced motion and detach leave no active animation. Original inline SVG/CSS, with no external media dependencies.

[Standalone demo](https://brajesh31-dev.github.io/stencilkit-ui/cartridge-cradle/) · [Choreography guide](../docs/CHOREOGRAPHY.md)
