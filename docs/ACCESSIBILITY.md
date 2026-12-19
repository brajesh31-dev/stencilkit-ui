# ♿ Accessibility handbook

## Contents

- [Release checks](#release-checks)
- [Controls that need extra attention](#controls-that-need-extra-attention)
- [Verification limits](#verification-limits)

## Release checks

| Check | How to verify |
| --- | --- |
| Keyboard and focus | Start before a card. Tab through it, visibly identify focus, and finish the action without a pointer. Check focus after selection, cancellation, and undo. |
| Names and state | With a screen reader, confirm the control name, state, and result are useful without reading decorative letters or images individually. |
| Motion | Enable reduced motion. The action and state must remain clear, even when the animation is removed or shortened. |
| Sound | Mute the device. Every required state change should still have a visible or programmatic signal. |
| Contrast and size | Check day and night themes, keyboard focus rings, narrow layouts, and zoom. Make sure controls work without horizontal scrolling. |
| Permissions | Deny microphone or clipboard access and test recovery. Failure should not take keyboard focus away or falsely indicate success. |

## Controls that need extra attention

- **Queue and Scratch:** Test non-pointer interaction wherever the component exposes it. Don’t make drag or scrubbing the only path to a required outcome.
- **Password and Theme:** Verify that toggles announce the new state. Use dummy password text only.
- **Avatar and Voice:** Check keyboard access to selection, playback, and stop controls. Announce actionable errors without relying on audio.
- **Assignee:** Test opening, moving through choices, selecting, and cancelling. Confirm where focus returns.
- **Rating:** Verify every choice is reachable and distinguished by more than color.

## Verification limits

The [Chromium interaction suite](../tools/test.mjs) covers selected keyboard, mobile-viewport, state, and contrast checks. It is not a screen-reader audit or an assertion of conformance. Record browser, device, and assistive-technology coverage separately in any release report. File a reproducible accessibility issue through [Support](../SUPPORT.md).
