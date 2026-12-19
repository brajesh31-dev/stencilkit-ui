# 🛠️ Contributing to StencilKit UI

## Contents

- [Development loop](#development-loop)
- [Component changes](#component-changes)
- [Pull request checklist](#pull-request-checklist)

## Development loop

```mermaid
flowchart LR
    A[Reproduce on a standalone demo] --> B[Edit the implementation or component spec]
    B --> C[Regenerate bundles, guides and registry]
    C --> D[Check build and interaction tests]
    D --> E[Open a focused pull request]
```

Follow the [build commands in the README](README.md#build-and-verify). Run `node tools/check.mjs` on the generated bundles and `node tools/test.mjs` with the local gallery server and Chromium available. Explain any unrun check in the pull request rather than assuming it passed.

## Component changes

- Read the [architecture guide](docs/ARCHITECTURE.md) before editing generated files. A permanent fix should live in the source or generator, not only in the output.
- Check the individual demo as well as the full gallery, at a narrow viewport and on desktop. For keyboard, reduced motion, and sound, use the [accessibility checklist](docs/ACCESSIBILITY.md).
- Document the value and event contract. Avoid changing an existing tag, event shape, or behavior silently.
- List the origin and redistribution terms of every new picture, font, and sound before including it in generated files or package archives.

## Pull request checklist

- [ ] Explains the user-visible change and links any related issue.
- [ ] Includes steps or screenshots for motion, layout, or interaction changes.
- [ ] Verifies the keyboard path and permission-denied state where relevant.
- [ ] Includes regenerated files and an update to the component guide when its API changes.
- [ ] Records the checks that actually ran and any results still missing.

Please follow the [code of conduct](CODE_OF_CONDUCT.md). Report security and privacy issues through [the private route](SECURITY.md), not as ordinary pull requests.
