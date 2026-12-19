# 🧩 StencilKit UI architecture

## Contents

- [Runtime and build paths](#runtime-and-build-paths)
- [Source map](#source-map)
- [Public component contract](#public-component-contract)
- [Build and compatibility boundaries](#build-and-compatibility-boundaries)

## Runtime and build paths

```mermaid
flowchart TD
    A[Source modules in src] --> P[Station player build]
    B[Artwork, fonts and audio] --> P
    A --> C[Standalone builder]
    B --> C
    S[Component specifications] --> C
    C --> D[Root-level component bundles]
    S --> E[Docs generator]
    D --> E
    E --> F[Live gallery and individual demos]
    E --> G[Registry metadata and AI index]
```

## Source map

| Path | Role |
| --- | --- |
| [`src/`](../src/) | Shared source modules for the player and original controls. |
| [`build.mjs`](../build.mjs) | Builds the station player into local `dist/`. |
| [`tools/spec.mjs`](../tools/spec.mjs) | Source for component IDs, tags, labels, initial states and usage notes. |
| [`tools/build.mjs`](../tools/build.mjs) | Builds standalone control scripts and embeds relevant assets. |
| [`tools/docs.mjs`](../tools/docs.mjs) | Emits demo pages, component guides, registry data, and the AI index. |
| [`core.js`](../core.js) | Shared font registration and host change-event helper. |
| [`gallery/`](../gallery/) | The live collection surface. Shared styling and page behavior sit here. |
| [`tools/check.mjs`](../tools/check.mjs), [`tools/test.mjs`](../tools/test.mjs) | Build validation and Chromium interaction checks. |

## Public component contract

Load the standalone script as a classic browser script to register its corresponding custom element. The original controls encapsulate their visual implementation in shadow DOM and share font registration, not application state. Observe the host’s `.value` and the bubbling `change` event’s `detail.value`. The value can be a boolean, string, number, array, or media value depending on the control; use the component guide rather than assuming a common wire type.

## Build and compatibility boundaries

- Some build inputs are recovered from existing generated bundles. Do not delete the bundled scripts before rebuilding.
- Regenerate the individual demo, guide, and registry after editing a component spec. A one-off patch to a generated file will otherwise disappear.
- Keep microphone, clipboard, and audio work behind deliberate user actions and handle unsupported browser or denied-permission states.
- Measure transferred and uncompressed asset sizes separately. Embed only the media an individual control needs; consult [third-party notices](../THIRD_PARTY_NOTICES.md) before widening distribution.
