# StencilKit UI

**A pirate radio station, built one web control at a time.** Ink, paper, portraits, and sound turn ordinary actions into something you can see and hear. The original collection has twelve standalone vanilla JavaScript custom elements, each with a live demo and a guide.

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

**Try a control:** Open the [gallery](https://brajesh31-dev.github.io/stencilkit-ui/) and interact with it directly. Each card opens an individual demo. Add `?embed=1` to an individual demo URL to hide its page controls.

**Integrate a control:** See its linked guide for the classic script path, shadcn registry command, keyboard controls, and event values. For example, serve the released Save script from your own `public/stencilkit-ui/` directory:

```html
<script src="/stencilkit-ui/save.js" defer></script>
<stencilkit-ui-save></stencilkit-ui-save>
<p id="save-status" role="status"></p>

<script>
  const save = document.querySelector('stencilkit-ui-save');
  const status = document.querySelector('#save-status');

  save.addEventListener('change', ({ detail }) => {
    status.textContent = detail.value ? 'Saved for later.' : 'Removed from saved items.';
  });
</script>
```

All fourteen controls expose their current in-page state through `.value` and a bubbling `change` event with `detail.value`. They do not automatically submit forms or persist settings to your application. For media and permissions, check the component guide before embedding or redistributing a bundle.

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
