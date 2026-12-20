# StencilKit UI

**A pirate radio station, built one web control at a time.** Ink, paper, portraits, and sound turn ordinary actions into something you can see and hear. The gallery contains 29 standalone vanilla JavaScript custom elements. Each has a directly playable card, a standalone demo, and its own guide.

[🎛️ Live gallery](https://brajesh31-dev.github.io/stencilkit-ui/) · [📦 Registry](registry.json) · [🎨 Making of](making-of/) · [🧰 Authoring guide](skills/stencilkit-ui/SKILL.md)

![StencilKit UI controls arranged as a collection of Dead Air FM broadcast cards](gallery/title.jpg)

## Contents

- [Quick start](#quick-start)
- [Component directory](#component-directory)
- [Build and verify](#build-and-verify)
- [How it fits together](#how-it-fits-together)
- [Project guides](#project-guides)
- [Credits and licensing](#credits-and-licensing)

## Quick start

[Full download edition v1.1.0](https://github.com/brajesh31-dev/stencilkit-ui/releases/tag/v1.1.0) contains all 29 controls, the umbrella package, and an offline starter gallery. It keeps the original visuals and uses CC0 replacement cues; the [live gallery](https://brajesh31-dev.github.io/stencilkit-ui/) keeps its existing audio. See [install options](docs/PACKAGING.md) for current package channels. The [media-free v1.0.0 archive](https://github.com/brajesh31-dev/stencilkit-ui/releases/tag/media-free-v1.0.0) remains available.

**Try a control:** Open the [gallery](https://brajesh31-dev.github.io/stencilkit-ui/) and interact with it directly. Each card opens an individual demo. Add `?embed=1` to an individual demo URL to hide its page controls.

**Integrate a control:** See its linked guide for the classic script path, shadcn registry command, keyboard controls, and event values. For example, serve the original On Air script from your own `public/stencilkit-ui/` directory:

```html
<script src="/stencilkit-ui/on-air.js" defer></script>
<stencilkit-ui-on-air></stencilkit-ui-on-air>
<p id="air-status" role="status"></p>

<script>
  const air = document.querySelector('stencilkit-ui-on-air');
  const status = document.querySelector('#air-status');

  air.addEventListener('change', ({ detail }) => {
    status.textContent = detail.value ? 'Studio is on air.' : 'Studio is off air.';
  });
</script>
```

Controls expose their in-page state through `.value` and report user changes with `change.detail.value`. Component guides document which controls also emit preview, elapsed, or other events. They do not automatically submit forms or persist settings to your application. For media and permissions, check the component guide before embedding or redistributing a bundle.

### Studio expansion

Fifteen new controls follow the original station’s paper, mechanical, and ink-register motion. A committed state remains readable without animation. See [choreography and timings](docs/CHOREOGRAPHY.md) and the [packaging guide](docs/PACKAGING.md) for both release editions.

![Live screenshots of Patch Bay, Take Slate, Needle Gauge, and Broadcast Slate](docs/studio-expansion.jpg)

## Component directory

| Control | Station name | Interaction |
| --- | --- | --- |
| [Assignee](assignee/) | Cast Call | Pick a crew member from a roster. |
| [Password](password/) | No Peeking | Reveal or hide sample text with a printed wipe. |
| [Save](save/) | Save for Later | Toggle a bookmark with an animated station ticket. |
| [Scratch](scratch/) | Night Circuit | Play, scrub, and mix a vinyl loop. |
| [Mute](mute/) | Sound Check | Switch notification sound on or off. |
| [Undo](undo/) | Paper Jam | Shred a ticket and roll it back into view. |
| [Copy](copy/) | Carbon Copy | Copy demo text to the clipboard. |
| [Voice](voice/) | Hot Mic | Record and replay a local microphone preview. |
| [Queue](queue/) | Cut in Line | Reorder a demo track queue. |
| [Avatar](avatar/) | Close Up | Choose a portrait and prepare an image crop. |
| [Rating](rating/) | Star Power | Set a star rating. |
| [Theme](theme/) | Night Shift | Flip a day/night switch and read its state. |
| [On Air](on-air/) | On Air | Switch a studio indicator between off air and live. |
| [Cue Light](cue-light/) | Cue Light | Pick Standby, Ready, or Go. |
| [Patch Bay](patch-bay/) | Patch Bay | Route Booth, Desk, or Return with a keyed plug. |
| [Take Slate](take-slate/) | Take Slate | Advance the take with a clapper hinge and paper number. |
| [Signal Sweep](signal-sweep/) | Signal Sweep | Turn the dial and commit an FM value. |
| [Splice Mark](splice-mark/) | Splice Mark | Drag a tape cue and commit it on release. |
| [Monitor Mix](monitor-mix/) | Monitor Mix | Adjust a fader and watch the return meter. |
| [Needle Gauge](needle-gauge/) | Needle Gauge | Track a signal and retain its peak. |
| [Booth Latch](booth-latch/) | Booth Latch | Seat or retract a mechanical lock. |
| [Recording Armer](recording-armer/) | Recording Armer | Open the guard, then arm or disarm. |
| [Channel Strip](channel-strip/) | Channel Strip | Choose which printed source to preview. |
| [Tape Speed](tape-speed/) | Tape Speed | Switch three speeds with reel acceleration and braking. |
| [Dubbing Pair](dubbing-pair/) | Dubbing Pair | Join or separate two deck heads. |
| [Cartridge Cradle](cartridge-cradle/) | Cartridge Cradle | Insert or remove a labeled cartridge. |
| [Line Check](line-check/) | Line Check | Punch or restore three independent signal rows. |
| [Dead Air Timer](dead-air-timer/) | Dead Air Timer | Start, pause, or reset a tape countdown. |
| [Broadcast Slate](broadcast-slate/) | Broadcast Slate | Print the selected Preview, Air, or Cut slate. |

| ☀️ Day | 🌙 Night |
| --- | --- |
| ![StencilKit UI gallery in its light theme](docs/day.png) | ![StencilKit UI gallery in its dark theme](docs/night.png) |

## Build and verify

Run these commands at the repository root with Node.js and Python 3:

```sh
npm ci --ignore-scripts
npm run build
npm run check
python3 -m http.server 8000
```

Open the [local gallery](http://localhost:8000/gallery/) or the [two-sided player](http://localhost:8000/dist/). The current standalone bundles are also inputs for the asset extraction step: preserve them before rebuilding.

To run the existing Chromium interaction suite, make compatible `playwright-core` and Chromium installations available and set `CHROME` to the browser executable if it is not at `/usr/bin/chromium`. With the local server still running:

```sh
npm run test:browser
```

The suite uses simulated microphone input. Running these commands is separate from verifying behavior in Safari, Firefox, or with assistive technology. See [Contributing](CONTRIBUTING.md) for what to test before changing a control.

## How it fits together

```mermaid
flowchart LR
    A[Shared source, artwork, fonts and sounds] --> B[Build scripts]
    C[Component specifications] --> B
    B --> D[Standalone scripts and station player]
    C --> E[Demo and registry generator]
    D --> F[Interactive gallery]
    E --> F
    E --> G[Component registry]
    F --> H[GitHub Pages]
```

The [GitHub Pages workflow](.github/workflows/pages.yml) builds the player and deploys the site from GitHub Actions. The gallery and standalone component guides are the current public integration paths; this README does not claim that npm packages are published.

## Project guides

| Need | Start here |
| --- | --- |
| Learn module boundaries and generated files | [Architecture](docs/ARCHITECTURE.md) |
| Review keyboard, motion, and audio behavior | [Accessibility](docs/ACCESSIBILITY.md) |
| Build, test, and propose a change | [Contributing](CONTRIBUTING.md) |
| Ask for help | [Support](SUPPORT.md) |
| Report a security or privacy problem | [Security](SECURITY.md) |
| Check asset licensing and credits | [Third-party notices](THIRD_PARTY_NOTICES.md) |
| Review community expectations | [Code of conduct](CODE_OF_CONDUCT.md) |

## Credits and licensing

Maintained by **Brajesh Kumar** ([@brajesh31-dev](https://github.com/brajesh31-dev)). See the [MIT license](LICENSE) for project software, the separate [font and media notices](THIRD_PARTY_NOTICES.md), and the [making-of notes](making-of/) for the artwork and audio production history.
