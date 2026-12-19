# Choreography reference and acceptance guide

Three collections, three visual worlds. Use this guide to reproduce the level of interaction and material detail, not to copy art, audio, or identical scenes between kits. Timings below are from source at the cited commits. Proposed timing in the expansion slate is a design starting point, not a measurement.

| Collection | Material and framing | Where the motion lives |
|---|---|---|
| StencilKit | Cut paper, offset ink, stickers, radio props and a light studio surface. | Move ink or the physical prop, not the hit area. Put ribbons on separate depth planes so they can pass under foreground objects. Make drag direction and undo visible in the drawing. |
| RelicKit | Patinated metal, oak, cloth and stone with side-lit, painted objects. | A real native control sits over the art. A contact, ritual or threshold changes the object; glow reveals existing contours rather than covering the scene. |
| ColossusKit | Miniature sets on warm paper, with sharp red accents and softer foreground masks. | Hold a foreground stage or frame fixed, then give actor, backdrop and near props different speeds. Keep completion legible without motion or audio. |

## Source-verified sequences

### StencilKit: ink exchange and rewind

- In [src/motion.js](https://github.com/brajesh31-dev/stencilkit-ui/blob/34b6d387de7bd81b8271a289528449c999308c83/src/motion.js), the outgoing and incoming wipes run at **238 ms and 245 ms**. A **380 ms** punch has compression, overtravel at 24%, counter-motion at 52%, then rest. The old art is copied only for the short overlap, not its live controls. The ribbon splits front/back and removes itself at completion. Reduced motion skips the animated exchange.
- In [src/undo.js](https://github.com/brajesh31-dev/stencilkit-ui/blob/34b6d387de7bd81b8271a289528449c999308c83/src/undo.js), roller, paper seams and slit positions follow a single normalized position. Rewind starts from the actual current pose and travel distance controls the duration. The same paper should emerge in reverse, not reset offscreen.
- In [src/more.js](https://github.com/brajesh31-dev/stencilkit-ui/blob/34b6d387de7bd81b8271a289528449c999308c83/src/more.js), the scratch platter follows signed drag speed. It settles to zero after **90 ms** with no drag movement. Release, cancellation and lost capture share cleanup. The art still responds if audio is unavailable.

### RelicKit: Moon Gate

- [src/doors/gate.js](https://github.com/brajesh31-dev/relickit-ui/blob/41f7b70809344019347d0fd3e64cf963d40c12a9/src/doors/gate.js) charges a **1.14 s** hold, lights seven rune steps with rising notes, then moves two separate leaves to reveal the valley. Early release runs the charge backwards without opening; pointer cancel, lost capture and blur release the hold. Commit uses the value, not the last glitter frame. Existing artwork includes an occlusion mask on the inlay and spring-driven leaves.

### ColossusKit: model-scale foreground and scene

- [src/duel/flight.js](https://github.com/brajesh31-dev/colossuskit-ui/blob/47f1dacb22573d8b202fec503e9067e6c4019f36/src/duel/flight.js) has a **1.65 s** hold with nine progress pips. The worn foreground panel stays fixed as perspective changes behind it; a cloud mask covers the scene reset. The duration belongs to hold semantics. A reduced-motion path should keep the status and threshold without the camera movement.
- [src/closeup/accordion.js](https://github.com/brajesh31-dev/colossuskit-ui/blob/47f1dacb22573d8b202fec503e9067e6c4019f36/src/closeup/accordion.js) eases the row's reveal over **0.39 s** and uses transparent layers for the torn edge and actor. In still mode the opening reaches its end state immediately. Paper edges and text remain the visual frame.

## StencilKit: 15 additions after the 14-control baseline

These are proposed controls. Use one station-themed art direction for every row: ink registration marks, paper labels, worn props, dark type and sparing signal red. Give each one an actual value, a native input, and a reason to use it outside the gallery.

| Control | Output | Trigger → material action → settled proof |
|---|---|---|
| Patch Bay | Selected output | Choose jack; plug pushes into a fixed socket; cable settles on the new route. |
| Take Slate | Selected take | Set number; hinged clap marker catches; new take strip locks under the slate. |
| Signal Sweep | Frequency | Turn dial; pointer sweeps the paper scale; fine ink tick aligns with the active station. |
| Splice Mark | Cue position | Drag splice marker; tape threads under the blade; new splice line remains printed. |
| Monitor Mix | Monitor level | Move fader; wiper travels along a printed bed; level number and lamps follow. |
| Needle Gauge | Peak hold on/off | Toggle latch; needle holds its last mark; release returns it to the current meter. |
| Booth Latch | Booth lock state | Press the latch; metal tongue slides into the keeper; lock flag appears. |
| Recording Armer | Armed state | Lift the guard, then arm; contact releases a red flag; cancel leaves it safe. |
| Channel Strip | Preview channel | Select tab; strip pulls away from ink; active label slides under the window. |
| Tape Speed | Speed preset | Switch gear; reel accelerates to the new setting; ratio stays readable when still. |
| Cartridge Cradle | Active cartridge | Insert or remove a cart; guide rails catch its corners; only seated cart is active. |
| Dubbing Pair | Left/right link | Toggle link; paper hinge joins two heads; unlink reverses without jumping the slider. |
| Line Check | Verified lines | Check each source; paper punch marks the card; undo restores the same row. |
| Dead Air Timer | Countdown and elapsed | Start, pause or reset; printed sweep follows the remaining time; one expiry signal. |
| Broadcast Slate | Preview/air/cut scene | Select mode; three ink layers exchange at their edges; mode label settles last. |

## Acceptance before counting any component

1. Document the user action and output separately from artwork; the output is testable without canvas, sound or an animation event.
2. Record measured trigger/contact/recoil/settle timing, frame layer order, easing and cancellation. Compare start, midpoint, end, and reverse with the kit's existing choreography. Use layered original materials, not a generic gradient skin or an interchangeable fade.
3. Test pointer and keyboard, touch/narrow layout, intervening input, cancel/blur, reduced motion and reconnect. Audio follows a user gesture and can be muted. Pause loops off screen. Autoplay showcase uses a contained demo state and does not override active input.
4. Provide a single full-width, directly interactive light showcase and a standalone full preview. Verify standalone install, gallery, package contents, and the short umbrella install command. No unchecked media in a release archive.
