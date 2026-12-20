# StencilKit package delivery

## What's in the media-free candidate

The umbrella `@brajesh31-dev/stencilkit-ui` includes 17 standalone controls. On Air and Cue Light are the two earlier companions; the 15 studio additions are separately installable too. See the [package allowlist](../tools/package-scope.mjs) for the exact slugs; each individual name is `@brajesh31-dev/stencilkit-<slug>`.

These are release-candidate names, not a claim of npm or GitHub Packages availability. All 29 demos can stay in the existing gallery. The original twelve bundles are not in these 18 archives because redistribution of their embedded artwork has not been confirmed. See the [asset notices](../THIRD_PARTY_NOTICES.md).

## Build → inspect → install

```sh
npm ci --ignore-scripts
npm run pack:verify
node tools/check-packed.mjs
node tools/test-packed-browser.mjs  # with Playwright Chromium installed
```

The pack step checks the package identity, contents, license inclusion and declared entry points. The install step uses all eighteen local tarballs in a new directory with networking and lifecycle scripts disabled, then verifies fingerprints and resolves the umbrella and component entry points. The browser check loads the installed umbrella and tests each individual package in isolation to ensure it never registers unrelated controls. No npm login is needed for either check. GitHub Actions retains the tested archives and a manifest containing their package integrity strings.

An installed module registers custom elements when executed in a browser. Import it in browser application code, not server-rendering code.

```js
import '@brajesh31-dev/stencilkit-on-air';
```

## Media-free source download candidate

`node tools/package-source.mjs` creates a deterministic ZIP with inline previews and 37 allowlisted files (including the 17 individual guides and MIT license). Extract it and run a static local server to use the components without npm. This ZIP is a separate artifact, not a change to GitHub’s automatically attached source archive.

## Browser scripts without a package manager

For a plain HTML page, [jsDelivr’s GitHub delivery](https://www.jsdelivr.com/documentation) lets you load only the selected browser script without an npm account. These two URLs pin the tested source commit and contain no embedded third-party media:

```html
<script defer src="https://cdn.jsdelivr.net/gh/brajesh31-dev/stencilkit-ui@34b6d387de7bd81b8271a289528449c999308c83/on-air/on-air.js"></script>
<script defer src="https://cdn.jsdelivr.net/gh/brajesh31-dev/stencilkit-ui@34b6d387de7bd81b8271a289528449c999308c83/cue-light/cue-light.js"></script>
<stencilkit-ui-on-air></stencilkit-ui-on-air>
<stencilkit-ui-cue-light></stencilkit-ui-cue-light>
```

Use only the script and element you need. Load each script once. To self-host, copy the same JavaScript file and the [MIT license](../LICENSE). These are pinned source files, not npm registry URLs or a GitHub release tag.

## Before a public registry release

- Confirm the intended scope and version. Approve npm stages only through the account owner's normal authentication.
- Confirm the release package and source commit match the checked artifacts. Do not turn a draft into a claim that every demo is distributed.
- Verify fresh installation and registry metadata after release. Never replace an existing version or tag to ship different contents.
