# Choreography reference and acceptance guide

Three collections, three visual worlds. Use this guide to reproduce the level of interaction and material detail, not to copy art, audio, or identical scenes between kits. Timings below are from source at the cited commits. The expansion table distinguishes source-defined timing from browser measurements.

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

## StencilKit: 15 shipped additions after the 14-control baseline

The [live gallery](https://brajesh31-dev.github.io/stencilkit-ui/) has 29 controls. The 15 additions use the same station materials: paper labels, worn hardware, offset ink and small red signals. Durations and keyframe percentages below are **read from the pinned implementation**, not frame-by-frame browser measurements. When a sequence has parallel layers, their durations do not add up to the interaction's length.

| Control source | Output | Implemented timing | Contact, follow-through, or interruption |
|---|---|---|---|
| [Patch Bay](../patch-bay/patch-bay.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/patch-bay/patch-bay.js)) | Selected output | 468 ms | The plug lifts, crosses to the next socket, dips into contact at 84%, and settles. A new choice uses the current pose. |
| [Take Slate](../take-slate/take-slate.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/take-slate/take-slate.js)) | Selected take | 530 ms | The hinged marker meets the slate at 68%; the ticket lands on the same beat and recoils separately. |
| [Signal Sweep](../signal-sweep/signal-sweep.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/signal-sweep/signal-sweep.js)) | Frequency | 135 ms | The needle eases on discrete changes. Drag and reduced motion remove the transition; pointer cancellation ends the drag. |
| [Splice Mark](../splice-mark/splice-mark.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/splice-mark/splice-mark.js)) | Cue position | 180 ms slide; 315 ms commitment accent | The marker and imprint move without smoothing during drag; cancellation or lost capture ends the gesture. |
| [Monitor Mix](../monitor-mix/monitor-mix.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/monitor-mix/monitor-mix.js)) | Monitor level | 135 ms thumb; 240 ms follower; 115 ms lamps | The follower and lamps ease independently of the range value; pointer cancellation redraws from the current value. |
| [Needle Gauge](../needle-gauge/needle-gauge.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/needle-gauge/needle-gauge.js)) | Peak hold | 380 ms | The working needle passes the target at 61%, counters at 82%, and rests. The peak marker is distinct from the moving needle. |
| [Booth Latch](../booth-latch/booth-latch.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/booth-latch/booth-latch.js)) | Lock state | 412 ms | The metal tongue crosses the target at 68% and counters at 85%; the flag waits until after the initial travel. |
| [Recording Armer](../recording-armer/recording-armer.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/recording-armer/recording-armer.js)) | Armed state | 440 ms guard; 200 ms lever; 370 ms flag after 90 ms | Separate the guard and arm inputs; stagger the lever and flag so the indicator follows the deliberate action. |
| [Channel Strip](../channel-strip/channel-strip.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/channel-strip/channel-strip.js)) | Selected channel | 262 ms outgoing; 356 ms incoming | The departing strip and incoming strip have distinct travel curves; preserve the visible starting pose when interrupted. |
| [Tape Speed](../tape-speed/tape-speed.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/tape-speed/tape-speed.js)) | Speed preset | 840 ms ramp | Ease from the current speed to the selected preset rather than restarting rotation at zero. |
| [Cartridge Cradle](../cartridge-cradle/cartridge-cradle.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/cartridge-cradle/cartridge-cradle.js)) | Active cartridge | 510 ms insert; 290 ms eject; 165 ms latch after 300 ms | The cartridge crosses the guide rails before the latch flicks; the shadow has its own layer. |
| [Dubbing Pair](../dubbing-pair/dubbing-pair.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/dubbing-pair/dubbing-pair.js)) | Link state | 432 ms | The hinge approaches the target at 59%, overtravels at 75%, counters at 88%, and rests. |
| [Line Check](../line-check/line-check.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/line-check/line-check.js)) | Checked lines | 328 ms | The punch passes contact at roughly 61%; the mark appears after contact, not at input time. |
| [Dead Air Timer](../dead-air-timer/dead-air-timer.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/dead-air-timer/dead-air-timer.js)) | Remaining time and elapsed event | Deadline-driven, not a fixed decorative tween | Pause freezes the countdown. Reduced motion advances the printed readout in whole seconds; expiry dispatches once. |
| [Broadcast Slate](../broadcast-slate/broadcast-slate.js) ([pinned](https://github.com/brajesh31-dev/stencilkit-ui/blob/28d89e31fb9c0e735a1e037e6529ab8eb3d79f18/broadcast-slate/broadcast-slate.js)) | Preview/air/cut mode | 385 ms outgoing; 420 ms incoming after 78 ms; 285 ms plate after 233 ms | Outgoing ink, incoming sheet, and late plate animate separately; a separate 490 ms handle cue is independent. |

For companion kits, borrow the interaction patterns rather than the timings verbatim: keep contact and follow-through distinct, start reversal from the current pose, and let status follow the interaction without depending on a decorative animation. Keep the art, sound, and material language native to each kit.

## Acceptance before counting any component

1. Document the user action and output separately from artwork; the output is testable without canvas, sound or an animation event.
2. Record measured trigger/contact/recoil/settle timing, frame layer order, easing and cancellation. Compare start, midpoint, end, and reverse with the kit's existing choreography. Use layered original materials, not a generic gradient skin or an interchangeable fade.
3. Test pointer and keyboard, touch/narrow layout, intervening input, cancel/blur, reduced motion and reconnect. Audio follows a user gesture and can be muted. Pause loops off screen. Autoplay showcase uses a contained demo state and does not override active input.
4. Provide a single full-width, directly interactive light showcase and a standalone full preview. Verify standalone install, gallery, package contents, and the short umbrella install command. No unchecked media in a release archive.
